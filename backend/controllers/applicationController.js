const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const {
  Application,
  CLASS_OPTIONS,
  GENDERS,
  STATUSES,
  STATUS_LABELS,
} = require('../models/Application');
const env = require('../config/env');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+0-9()\s-]{7,30}$/;
const ACADEMIC_YEAR_PATTERN = /^(\d{4})[-/](\d{4})$/;
const REFERENCE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseDateOnly(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function normaliseAcademicYear(value) {
  const cleaned = cleanText(value, 20);
  const match = cleaned.match(ACADEMIC_YEAR_PATTERN);
  if (!match) return '';
  const start = Number(match[1]);
  const end = Number(match[2]);
  if (end !== start + 1) return '';
  const current = new Date().getFullYear();
  if (start < current - 1 || start > current + 2) return '';
  return `${start}-${end}`;
}

function referenceYear(academicYear) {
  const start = Number.parseInt(academicYear.slice(0, 4), 10);
  return Number.isFinite(start) ? start : new Date().getFullYear();
}

function makeReference(academicYear) {
  let block = '';
  for (let index = 0; index < 5; index += 1) {
    block += REFERENCE_CHARS[crypto.randomInt(REFERENCE_CHARS.length)];
  }
  return `LG-${referenceYear(academicYear)}-${block}`;
}

function buildDedupeKey(body, normalisedYear) {
  const phoneDigits = body.phone.replace(/\D/g, '');
  const payload = [
    body.studentFullName.toLowerCase(),
    body.dateOfBirth,
    body.classApplyingFor,
    normalisedYear,
    phoneDigits,
  ].join('|');
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function validateApplication(body) {
  const errors = {};
  const studentFullName = cleanText(body.studentFullName, 120);
  const dateOfBirth = parseDateOnly(body.dateOfBirth);
  const gender = GENDERS.includes(body.gender) ? body.gender : '';
  const nationality = cleanText(body.nationality, 80);
  const classApplyingFor = CLASS_OPTIONS.includes(body.classApplyingFor)
    ? body.classApplyingFor
    : '';
  const previousSchool = cleanText(body.previousSchool, 160);
  const academicYear = normaliseAcademicYear(body.academicYear);

  const guardianFullName = cleanText(body.guardianFullName, 120);
  const relationship = cleanText(body.relationship, 60);
  const phone = cleanText(body.phone, 30);
  const alternatePhone = cleanText(body.alternatePhone, 30);
  const email = cleanText(body.email, 160).toLowerCase();
  const address = cleanText(body.address, 300);
  const specialInformation = cleanText(body.specialInformation, 2000);
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';

  if (studentFullName.length < 2) errors.studentFullName = 'Please enter the student’s full name.';
  if (!dateOfBirth) {
    errors.dateOfBirth = 'Please provide a valid date of birth.';
  } else {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const earliest = new Date('1990-01-01T00:00:00.000Z');
    if (dateOfBirth > today) errors.dateOfBirth = 'The date of birth cannot be in the future.';
    else if (dateOfBirth < earliest) errors.dateOfBirth = 'Please check the date of birth.';
  }
  if (!gender) errors.gender = 'Please select the student’s gender.';
  if (nationality.length < 2) errors.nationality = 'Please enter the student’s nationality.';
  if (!classApplyingFor) errors.classApplyingFor = 'Please choose the class you are applying for.';
  if (!academicYear) errors.academicYear = 'Please choose a valid academic year.';

  if (guardianFullName.length < 2) errors.guardianFullName = 'Please enter the parent or guardian’s full name.';
  if (relationship.length < 2) errors.relationship = 'Please describe your relationship to the student.';
  if (!PHONE_PATTERN.test(phone)) errors.phone = 'Please enter a valid telephone number.';
  if (alternatePhone && !PHONE_PATTERN.test(alternatePhone)) {
    errors.alternatePhone = 'Please enter a valid alternative telephone number.';
  }
  if (email && !EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';
  if (address.length < 5) errors.address = 'Please enter the residential address.';
  if (!consent) errors.consent = 'Please confirm that the information may be used to review this application.';

  return {
    errors,
    values: {
      studentFullName,
      dateOfBirth,
      gender,
      nationality,
      classApplyingFor,
      previousSchool,
      academicYear,
      guardianFullName,
      relationship,
      phone,
      alternatePhone,
      email,
      address,
      specialInformation,
      consent,
    },
  };
}

const EXTENSIONS = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

async function persistDocuments(applicationId, files) {
  if (!files || files.length === 0) return [];

  const directory = path.join(env.applicationsDir, applicationId);
  await fs.mkdir(directory, { recursive: true });

  const saved = [];
  for (const file of files) {
    const extension = EXTENSIONS[file.mimetype];
    if (!extension) continue;
    const storedName = `${crypto.randomUUID()}${extension}`;
    await fs.writeFile(path.join(directory, storedName), file.buffer, { flag: 'wx' });
    saved.push({
      originalName: path.basename(file.originalname || 'document').slice(0, 255),
      storedName,
      mimeType: file.mimetype,
      size: file.size,
      uploadedAt: new Date(),
    });
  }
  return saved;
}

async function createApplication(req, res) {
  const { errors, values } = validateApplication(req.body);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: 'Please correct the highlighted fields and try again.',
      errors,
    });
  }

  const dedupeKey = buildDedupeKey(
    {
      studentFullName: values.studentFullName,
      dateOfBirth: req.body.dateOfBirth,
      classApplyingFor: values.classApplyingFor,
      phone: values.phone,
    },
    values.academicYear
  );

  const existing = await Application.findOne({ dedupeKey }).select('_id').lean();
  if (existing) {
    return res.status(409).json({
      message:
        'An application for this student in this academic year has already been received. Please contact the school if you need to make a change.',
    });
  }

  let application = null;
  for (let attempt = 0; attempt < 6 && !application; attempt += 1) {
    try {
      application = await Application.create({
        reference: makeReference(values.academicYear),
        student: {
          fullName: values.studentFullName,
          dateOfBirth: values.dateOfBirth,
          gender: values.gender,
          nationality: values.nationality,
          classApplyingFor: values.classApplyingFor,
          previousSchool: values.previousSchool,
          academicYear: values.academicYear,
        },
        guardian: {
          fullName: values.guardianFullName,
          relationship: values.relationship,
          phone: values.phone,
          alternatePhone: values.alternatePhone,
          email: values.email,
          address: values.address,
        },
        specialInformation: values.specialInformation,
        consentAt: new Date(),
        dedupeKey,
      });
    } catch (error) {
      if (error?.code === 11000 && error?.keyPattern?.reference) continue;
      if (error?.code === 11000 && error?.keyPattern?.dedupeKey) {
        return res.status(409).json({
          message:
            'An application for this student in this academic year has already been received. Please contact the school if you need to make a change.',
        });
      }
      throw error;
    }
  }

  if (!application) {
    return res.status(503).json({
      message: 'The application could not be saved. Please try again or contact the school.',
    });
  }

  try {
    const documents = await persistDocuments(application._id.toString(), req.files);
    if (documents.length > 0) {
      application.documents = documents;
      await application.save();
    }
  } catch (error) {
    await fs.rm(path.join(env.applicationsDir, application._id.toString()), {
      recursive: true,
      force: true,
    });
    await application.deleteOne();
    throw error;
  }

  res.set('Cache-Control', 'no-store');
  return res.status(201).json({
    message: 'Your application has been received by the school.',
    application: {
      reference: application.reference,
      studentName: application.student.fullName,
      classApplyingFor: application.student.classApplyingFor,
      academicYear: application.student.academicYear,
      submittedAt: application.createdAt,
      documentCount: application.documents.length,
    },
  });
}

async function listApplications(req, res) {
  const filter = {};
  if (STATUSES.includes(req.query.status)) filter.status = req.query.status;
  if (CLASS_OPTIONS.includes(req.query.classApplyingFor)) {
    filter['student.classApplyingFor'] = req.query.classApplyingFor;
  }
  if (req.query.academicYear) {
    const year = normaliseAcademicYear(req.query.academicYear);
    if (year) filter['student.academicYear'] = year;
  }

  const search = cleanText(req.query.q, 80);
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [
      { reference: pattern },
      { 'student.fullName': pattern },
      { 'guardian.fullName': pattern },
      { 'guardian.phone': pattern },
      { 'guardian.email': pattern },
    ];
  }

  const applications = await Application.find(filter).sort({ createdAt: -1 }).limit(250);
  res.set('Cache-Control', 'no-store');
  res.json({ applications: applications.map((application) => application.toAdmin()), count: applications.length });
}

async function applicationStats(req, res) {
  const [total, pending, underReview, accepted, rejected] = await Promise.all([
    Application.countDocuments({}),
    Application.countDocuments({ status: 'pending' }),
    Application.countDocuments({ status: 'under-review' }),
    Application.countDocuments({ status: 'accepted' }),
    Application.countDocuments({ status: 'rejected' }),
  ]);

  res.set('Cache-Control', 'no-store');
  res.json({ stats: { total, pending, underReview, accepted, rejected } });
}

async function getApplication(req, res) {
  const application = await Application.findById(req.params.id);
  if (!application) {
    return res.status(404).json({ message: 'That application no longer exists.' });
  }
  res.set('Cache-Control', 'no-store');
  return res.json({ application: application.toAdmin() });
}

async function updateApplicationStatus(req, res) {
  if (!STATUSES.includes(req.body.status)) {
    return res.status(400).json({ message: 'Choose a valid application status.' });
  }

  const application = await Application.findById(req.params.id);
  if (!application) {
    return res.status(404).json({ message: 'That application no longer exists.' });
  }

  application.status = req.body.status;
  application.reviewedAt = new Date();
  application.reviewedBy = req.admin?.email || 'School office';
  await application.save();

  return res.json({ application: application.toAdmin() });
}

async function addApplicationNote(req, res) {
  const text = cleanText(req.body.text, 2000);
  if (text.length < 2) {
    return res.status(400).json({ message: 'Please write a short note.' });
  }

  const application = await Application.findById(req.params.id);
  if (!application) {
    return res.status(404).json({ message: 'That application no longer exists.' });
  }

  application.notes.push({
    text,
    author: req.admin?.email || 'School office',
    createdAt: new Date(),
  });
  await application.save();

  return res.json({ application: application.toAdmin() });
}

async function downloadDocument(req, res) {
  const application = await Application.findById(req.params.id);
  if (!application) {
    return res.status(404).json({ message: 'That application no longer exists.' });
  }

  const document = application.documents.id(req.params.docId);
  if (!document) {
    return res.status(404).json({ message: 'That document no longer exists.' });
  }

  const root = path.resolve(env.applicationsDir);
  const filePath = path.resolve(root, application._id.toString(), document.storedName);
  if (!filePath.startsWith(`${root}${path.sep}`)) {
    return res.status(400).json({ message: 'Invalid document path.' });
  }

  res.set('Cache-Control', 'no-store');
  return res.download(filePath, document.originalName, (error) => {
    if (error && !res.headersSent) {
      res.status(404).json({ message: 'That document file could not be found.' });
    }
  });
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

async function exportApplications(req, res) {
  const applications = await Application.find({}).sort({ createdAt: -1 }).lean();

  const header = [
    'Reference',
    'Submitted',
    'Status',
    'Student name',
    'Date of birth',
    'Gender',
    'Nationality',
    'Class applying for',
    'Academic year',
    'Previous school',
    'Parent / guardian',
    'Relationship',
    'Phone',
    'Alternative phone',
    'Email',
    'Residential address',
    'Special information',
    'Documents',
    'Reviewed by',
    'Reviewed at',
  ];

  const rows = applications.map((application) => [
    application.reference,
    formatDate(application.createdAt),
    STATUS_LABELS[application.status] || application.status,
    application.student.fullName,
    formatDate(application.student.dateOfBirth),
    application.student.gender,
    application.student.nationality,
    application.student.classApplyingFor,
    application.student.academicYear,
    application.student.previousSchool,
    application.guardian.fullName,
    application.guardian.relationship,
    application.guardian.phone,
    application.guardian.alternatePhone,
    application.guardian.email,
    application.guardian.address,
    application.specialInformation,
    (application.documents || []).length,
    application.reviewedBy,
    application.reviewedAt ? new Date(application.reviewedAt).toISOString() : '',
  ]);

  const csv = [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
  const filename = `les-gazelles-applications-${new Date().toISOString().slice(0, 10)}.csv`;

  res.set('Cache-Control', 'no-store');
  res.set('Content-Type', 'text/csv; charset=utf-8');
  res.set('Content-Disposition', `attachment; filename="${filename}"`);
  return res.send(`\uFEFF${csv}`);
}

async function deleteApplication(req, res) {
  const application = await Application.findById(req.params.id);
  if (!application) {
    return res.status(404).json({ message: 'That application no longer exists.' });
  }

  await fs.rm(path.join(env.applicationsDir, application._id.toString()), {
    recursive: true,
    force: true,
  });
  await application.deleteOne();

  return res.json({ message: 'Application deleted.' });
}

module.exports = {
  createApplication,
  listApplications,
  applicationStats,
  getApplication,
  updateApplicationStatus,
  addApplicationNote,
  downloadDocument,
  exportApplications,
  deleteApplication,
};
