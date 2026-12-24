const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { requireAdmin } = require('../middleware/auth');
const { photoUpload } = require('../middleware/upload');
const controller = require('../controllers/photoController');

const router = express.Router();

router.get('/', asyncHandler(controller.listPublished));
router.get('/admin', requireAdmin, asyncHandler(controller.listAll));

router.post('/', requireAdmin, photoUpload, asyncHandler(controller.createPhoto));
router.patch('/:id', requireAdmin, asyncHandler(controller.updatePhoto));
router.put('/:id/image', requireAdmin, photoUpload, asyncHandler(controller.replacePhotoImage));
router.delete('/:id', requireAdmin, asyncHandler(controller.deletePhoto));

module.exports = router;
