const mongoose = require('mongoose');

const ENQUIRY_TYPES = ['admission', 'contact'];
const LEVELS = ['Pre-Primary', 'Primary'];
const STATUSES = ['new', 'read', 'closed'];

const enquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ENQUIRY_TYPES, default: 'admission', index: true },
    parentName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, default: '', trim: true, lowercase: true, maxlength: 160 },
    studentName: { type: String, default: '', trim: true, maxlength: 120 },
    level: { type: String, enum: [...LEVELS, ''], default: '' },
    message: { type: String, default: '', trim: true, maxlength: 2000 },
    status: { type: String, enum: STATUSES, default: 'new', index: true },
  },
  { timestamps: true }
);

enquirySchema.index({ type: 1, createdAt: -1 });

enquirySchema.methods.toAdmin = function toAdmin() {
  return {
    id: this._id.toString(),
    type: this.type,
    parentName: this.parentName,
    phone: this.phone,
    email: this.email,
    studentName: this.studentName,
    level: this.level,
    message: this.message,
    status: this.status,
    createdAt: this.createdAt,
  };
};

const Enquiry = mongoose.model('Enquiry', enquirySchema);

module.exports = { Enquiry, ENQUIRY_TYPES, LEVELS, STATUSES };
