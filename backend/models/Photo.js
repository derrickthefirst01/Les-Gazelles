const mongoose = require('mongoose');

const CATEGORIES = [
  'School Environment',
  'Pre-Primary',
  'Primary',
  'Classrooms',
  'Learning Activities',
  'Events',
];

const imageSchema = new mongoose.Schema(
  {
    baseName: { type: String, required: true },
    url: { type: String, required: true },
    w400: { type: String, required: true },
    w800: { type: String, required: true },
    w1600: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    blurDataURL: { type: String, default: '' },
  },
  { _id: false }
);

const photoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    caption: { type: String, default: '', trim: true, maxlength: 400 },
    category: { type: String, enum: CATEGORIES, default: 'Learning Activities', index: true },
    image: { type: imageSchema, required: true },
    isPublished: { type: Boolean, default: true, index: true },
    isDemo: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

photoSchema.index({ isPublished: 1, publishedAt: -1 });

photoSchema.methods.toPublic = function toPublic() {
  return {
    id: this._id.toString(),
    title: this.title,
    caption: this.caption,
    category: this.category,
    image: this.image,
    isPublished: this.isPublished,
    isDemo: this.isDemo,
    publishedAt: this.publishedAt,
    createdAt: this.createdAt,
  };
};

const Photo = mongoose.model('Photo', photoSchema);

module.exports = { Photo, CATEGORIES };
