const mongoose = require('mongoose');

const CLASS_OPTIONS = ['Pre-Primary (PPR)', 'Primary (PR)'];
const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];
const STATUSES = ['pending', 'under-review', 'accepted', 'rejected'];
const STATUS_LABELS = {
  pending: 'Pending',
  'under-review': 'Under Review',
  accepted: 'Accepted',
  rejected: 'Rejected',
};

const documentSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true, maxlength: 255 },
    storedName: { type: String, required: true, maxlength: 255 },
    mimeType: { type: String, required: true, maxlength: 120 },
    size: { type: Number, required: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, maxlength: 2000 },
    author: { type: String, default: 'School office', maxlength: 160 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const applicationSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true, index: true },

    student: {
      fullName: { type: String, required: true, trim: true, maxlength: 120 },
      dateOfBirth: { type: Date, required: true },
      gender: { type: String, enum: GENDERS, required: true },
      nationality: { type: String, required: true, trim: true, maxlength: 80 },
      classApplyingFor: { type: String, enum: CLASS_OPTIONS, required: true, index: true },
      previousSchool: { type: String, default: '', trim: true, maxlength: 160 },
      academicYear: { type: String, required: true, trim: true, maxlength: 20, index: true },
    },

    guardian: {
      fullName: { type: String, required: true, trim: true, maxlength: 120 },
      relationship: { type: String, required: true, trim: true, maxlength: 60 },
      phone: { type: String, required: true, trim: true, maxlength: 30 },
      alternatePhone: { type: String, default: '', trim: true, maxlength: 30 },
      email: { type: String, default: '', trim: true, lowercase: true, maxlength: 160 },
      address: { type: String, required: true, trim: true, maxlength: 300 },
    },

    specialInformation: { type: String, default: '', trim: true, maxlength: 2000 },
    documents: { type: [documentSchema], default: [] },

    status: { type: String, enum: STATUSES, default: 'pending', index: true },
    notes: { type: [noteSchema], default: [] },
    consentAt: { type: Date, required: true },
    dedupeKey: { type: String, required: true, unique: true, index: true },
    source: { type: String, default: 'website' },
    reviewedAt: { type: Date, default: null },
    reviewedBy: { type: String, default: '' },
  },
  { timestamps: true }
);

applicationSchema.index({ createdAt: -1 });
applicationSchema.index({ 'student.fullName': 'text', 'guardian.fullName': 'text', reference: 'text' });

applicationSchema.methods.toAdmin = function toAdmin() {
  return {
    id: this._id.toString(),
    reference: this.reference,
    student: {
      fullName: this.student.fullName,
      dateOfBirth: this.student.dateOfBirth,
      gender: this.student.gender,
      nationality: this.student.nationality,
      classApplyingFor: this.student.classApplyingFor,
      previousSchool: this.student.previousSchool,
      academicYear: this.student.academicYear,
    },
    guardian: {
      fullName: this.guardian.fullName,
      relationship: this.guardian.relationship,
      phone: this.guardian.phone,
      alternatePhone: this.guardian.alternatePhone,
      email: this.guardian.email,
      address: this.guardian.address,
    },
    specialInformation: this.specialInformation,
    documents: this.documents.map((document) => ({
      id: document._id.toString(),
      originalName: document.originalName,
      mimeType: document.mimeType,
      size: document.size,
      uploadedAt: document.uploadedAt,
    })),
    status: this.status,
    statusLabel: STATUS_LABELS[this.status],
    notes: this.notes.map((note) => ({
      id: note._id.toString(),
      text: note.text,
      author: note.author,
      createdAt: note.createdAt,
    })),
    reviewedAt: this.reviewedAt,
    reviewedBy: this.reviewedBy,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Application = mongoose.model('Application', applicationSchema);

module.exports = {
  Application,
  CLASS_OPTIONS,
  GENDERS,
  STATUSES,
  STATUS_LABELS,
};
