const express = require('express');
const rateLimit = require('express-rate-limit');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/auth');
const controller = require('../controllers/enquiryController');

const router = express.Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many enquiries from this connection. Please try again later or call the school.' },
});

router.post('/', enquiryLimiter, asyncHandler(controller.createEnquiry));
router.get('/', requireAdmin, asyncHandler(controller.listEnquiries));
router.patch('/:id', requireAdmin, asyncHandler(controller.updateEnquiry));
router.delete('/:id', requireAdmin, asyncHandler(controller.deleteEnquiry));

module.exports = router;
