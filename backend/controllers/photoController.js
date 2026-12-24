const { Photo, CATEGORIES } = require('../models/Photo');
const { processImage, removeImageFiles } = require('../services/imageService');
const { broadcastPhotos } = require('../utils/realtime');

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return undefined;
  const cleaned = value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
  return cleaned;
}

function parseBoolean(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'boolean') return value;
  if (value === 'true' || value === '1' || value === 'on') return true;
  if (value === 'false' || value === '0' || value === 'off') return false;
  return fallback;
}

function normaliseCategory(value, fallback = 'Learning Activities') {
  return CATEGORIES.includes(value) ? value : fallback;
}

async function listPublished(req, res) {
  const requestedLimit = Number.parseInt(req.query.limit, 10);
  const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 100) : 60;
  const filter = { isPublished: true };

  if (req.query.category && CATEGORIES.includes(req.query.category)) {
    filter.category = req.query.category;
  }

  const photos = await Photo.find(filter)
    .sort({ order: 1, publishedAt: -1, createdAt: -1 })
    .limit(limit);

  res.set('Cache-Control', 'no-store');
  res.json({ photos: photos.map((photo) => photo.toPublic()), count: photos.length });
}

async function listAll(req, res) {
  const photos = await Photo.find({}).sort({ createdAt: -1 });
  res.set('Cache-Control', 'no-store');
  res.json({ photos: photos.map((photo) => photo.toPublic()), count: photos.length });
}

async function createPhoto(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: 'Please choose a photo to upload.' });
  }

  const title = cleanText(req.body.title, 120);
  if (!title) {
    return res.status(400).json({ message: 'Please add a short title for this photo.' });
  }

  const caption = cleanText(req.body.caption, 400) || '';
  const category = normaliseCategory(req.body.category);
  const isPublished = parseBoolean(req.body.isPublished, true);
  const image = await processImage(req.file.buffer);

  const photo = await Photo.create({
    title,
    caption,
    category,
    image,
    isPublished,
    isDemo: false,
    publishedAt: new Date(),
    order: Number(req.body.order) || 0,
  });

  broadcastPhotos('created', photo._id);
  return res.status(201).json({ photo: photo.toPublic() });
}

async function updatePhoto(req, res) {
  const photo = await Photo.findById(req.params.id);
  if (!photo) {
    return res.status(404).json({ message: 'That photo no longer exists.' });
  }

  if (req.body.title !== undefined) {
    const title = cleanText(req.body.title, 120);
    if (!title) {
      return res.status(400).json({ message: 'The photo title cannot be empty.' });
    }
    photo.title = title;
  }

  if (req.body.caption !== undefined) {
    photo.caption = cleanText(req.body.caption, 400) || '';
  }

  if (req.body.category !== undefined) {
    photo.category = normaliseCategory(req.body.category, photo.category);
  }

  if (req.body.isPublished !== undefined) {
    const nextPublished = parseBoolean(req.body.isPublished, photo.isPublished);
    if (nextPublished && !photo.isPublished) {
      photo.publishedAt = new Date();
    }
    photo.isPublished = nextPublished;
  }

  if (req.body.isDemo !== undefined) {
    photo.isDemo = parseBoolean(req.body.isDemo, photo.isDemo);
  }

  if (req.body.order !== undefined && Number.isFinite(Number(req.body.order))) {
    photo.order = Number(req.body.order);
  }

  await photo.save();
  broadcastPhotos('updated', photo._id);
  return res.json({ photo: photo.toPublic() });
}

async function replacePhotoImage(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: 'Please choose a replacement photo.' });
  }

  const photo = await Photo.findById(req.params.id);
  if (!photo) {
    return res.status(404).json({ message: 'That photo no longer exists.' });
  }

  const previousImage = photo.image;
  const image = await processImage(req.file.buffer);

  photo.image = image;
  photo.isDemo = false;
  photo.publishedAt = new Date();
  await photo.save();

  await removeImageFiles(previousImage);
  broadcastPhotos('updated', photo._id);
  return res.json({ photo: photo.toPublic() });
}

async function deletePhoto(req, res) {
  const photo = await Photo.findById(req.params.id);
  if (!photo) {
    return res.status(404).json({ message: 'That photo no longer exists.' });
  }

  const image = photo.image;
  await photo.deleteOne();
  await removeImageFiles(image);
  broadcastPhotos('deleted', photo._id);

  return res.json({ message: 'Photo deleted.' });
}

module.exports = {
  listPublished,
  listAll,
  createPhoto,
  updatePhoto,
  replacePhotoImage,
  deletePhoto,
};
