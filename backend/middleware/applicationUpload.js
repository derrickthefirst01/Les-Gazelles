const multer = require('multer');
const { maxApplicationDocMb, maxApplicationDocs } = require('../config/env');

const ALLOWED_DOCUMENTS = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const MB = 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: maxApplicationDocMb * MB,
    files: maxApplicationDocs,
    fields: 40,
  },
  fileFilter(req, file, cb) {
    if (!ALLOWED_DOCUMENTS.has(file.mimetype)) {
      const error = new Error('Supporting documents must be PDF, JPG, PNG or WebP files.');
      error.status = 400;
      return cb(error);
    }
    cb(null, true);
  },
});

function applicationDocuments(req, res, next) {
  upload.array('documents', maxApplicationDocs)(req, res, (error) => {
    if (!error) return next();

    if (error instanceof multer.MulterError) {
      const message =
        error.code === 'LIMIT_FILE_SIZE'
          ? `Each document must be smaller than ${maxApplicationDocMb}MB.`
          : error.code === 'LIMIT_FILE_COUNT' || error.code === 'LIMIT_UNEXPECTED_FILE'
            ? `You can upload up to ${maxApplicationDocs} supporting documents.`
            : 'The documents could not be uploaded. Please try again.';
      const friendly = new Error(message);
      friendly.status = 400;
      return next(friendly);
    }

    return next(error);
  });
}

module.exports = { applicationDocuments, ALLOWED_DOCUMENTS };
