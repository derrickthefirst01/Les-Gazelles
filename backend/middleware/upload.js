const multer = require('multer');
const { maxUploadMb } = require('../config/env');

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxUploadMb * 1024 * 1024, files: 1 },
  fileFilter(req, file, cb) {
    if (!ALLOWED.has(file.mimetype)) {
      return cb(new Error('Please upload a JPG, PNG, WebP or AVIF photo.'));
    }
    cb(null, true);
  },
});

module.exports = { photoUpload: upload.single('photo') };
