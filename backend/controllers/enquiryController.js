const { Enquiry, ENQUIRY_TYPES, LEVELS, STATUSES } = require('../models/Enquiry');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+0-9()\s-]{7,30}$/;

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

async function createEnquiry(req, res) {
  const type = ENQUIRY_TYPES.includes(req.body.type) ? req.body.type : 'admission';
  const parentName = cleanText(req.body.parentName, 120);
  const phone = cleanText(req.body.phone, 30);
  const email = cleanText(req.body.email, 160).toLowerCase();
  const studentName = cleanText(req.body.studentName, 120);
  const level = LEVELS.includes(req.body.level) ? req.body.level : '';
  const message = cleanText(req.body.message, 2000);

  if (parentName.length < 2) {
    return res.status(400).json({ message: 'Please enter your full name.' });
  }

  if (!PHONE_PATTERN.test(phone)) {
    return res.status(400).json({ message: 'Please enter a valid telephone number.' });
  }

  if (email && !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address, or leave it empty.' });
  }

  if (type === 'admission') {
    if (studentName.length < 2) {
      return res.status(400).json({ message: 'Please enter the child’s name.' });
    }
    if (!level) {
      return res.status(400).json({ message: 'Please choose Pre-Primary or Primary.' });
    }
  }

  if (type === 'contact' && !message) {
    return res.status(400).json({ message: 'Please add a short message.' });
  }

  const enquiry = await Enquiry.create({
    type,
    parentName,
    phone,
    email,
    studentName,
    level,
    message,
  });

  res.set('Cache-Control', 'no-store');
  return res.status(201).json({
    message:
      type === 'admission'
        ? 'Your admission enquiry has been received. The school will contact you. This does not confirm admission.'
        : 'Your message has been received. The school will get back to you.',
    enquiry: { id: enquiry._id.toString(), createdAt: enquiry.createdAt },
  });
}

async function listEnquiries(req, res) {
  const filter = {};
  if (ENQUIRY_TYPES.includes(req.query.type)) filter.type = req.query.type;
  if (STATUSES.includes(req.query.status)) filter.status = req.query.status;

  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(300);
  res.set('Cache-Control', 'no-store');
  res.json({ enquiries: enquiries.map((enquiry) => enquiry.toAdmin()), count: enquiries.length });
}

async function updateEnquiry(req, res) {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    return res.status(404).json({ message: 'That enquiry no longer exists.' });
  }

  if (!STATUSES.includes(req.body.status)) {
    return res.status(400).json({ message: 'Choose a valid enquiry status.' });
  }

  enquiry.status = req.body.status;
  await enquiry.save();
  return res.json({ enquiry: enquiry.toAdmin() });
}

async function deleteEnquiry(req, res) {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    return res.status(404).json({ message: 'That enquiry no longer exists.' });
  }

  await enquiry.deleteOne();
  return res.json({ message: 'Enquiry deleted.' });
}

module.exports = { createEnquiry, listEnquiries, updateEnquiry, deleteEnquiry };
