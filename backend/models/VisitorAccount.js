const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true },
  passwordHash: { type: String, default: null },
  salt: { type: String, default: null },
  googleSub: { type: String, default: null, index: true },
  role: { type: String, enum: ['visitor'], default: 'visitor', immutable: true },
}, { timestamps: true });
module.exports = mongoose.model('VisitorAccount', schema);
