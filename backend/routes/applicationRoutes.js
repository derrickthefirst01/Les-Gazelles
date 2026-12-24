const express = require('express');
const rateLimit = require('express-rate-limit');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/auth');
const { applicationDocuments } = require('../middleware/applicationUpload');
const controller = require('../controllers/applicationController');

const router = express.Router();

const applicationLimiter = rateLimit({
  windowMs: 30 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    message:
      'Too many application attempts from this connection. Please try again later or contact the school office.',
  },
});

router.post(
  '/',
  applicationLimiter,
  applicationDocuments,
  asyncHandler(controller.createApplication)
);

router.get('/stats', requireAdmin, asyncHandler(controller.applicationStats));
router.get('/export.csv', requireAdmin, asyncHandler(controller.exportApplications));
router.get('/', requireAdmin, asyncHandler(controller.listApplications));
router.get('/:id/documents/:docId', requireAdmin, asyncHandler(controller.downloadDocument));
router.get('/:id', requireAdmin, asyncHandler(controller.getApplication));
router.patch('/:id/status', requireAdmin, asyncHandler(controller.updateApplicationStatus));
router.post('/:id/notes', requireAdmin, asyncHandler(controller.addApplicationNote));
router.delete('/:id', requireAdmin, asyncHandler(controller.deleteApplication));

module.exports = router;
