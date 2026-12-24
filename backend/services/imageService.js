const path = require('path');
const fs = require('fs/promises');
const crypto = require('crypto');
const sharp = require('sharp');
const { uploadsDir } = require('../config/env');

const PHOTO_DIR = path.join(uploadsDir, 'photos');
const WIDTHS = [400, 800, 1600];
const PUBLIC_PREFIX = '/uploads/photos';

async function ensureUploadDirs() {
  await fs.mkdir(PHOTO_DIR, { recursive: true });
}

function publicUrl(fileName) {
  return `${PUBLIC_PREFIX}/${fileName}`;
}

async function processImage(buffer) {
  let metadata;
  try {
    metadata = await sharp(buffer).metadata();
  } catch {
    const error = new Error('That file could not be read as an image. Please try another photo.');
    error.status = 400;
    throw error;
  }

  if (!metadata.width || !metadata.height) {
    const error = new Error('That file could not be read as an image. Please try another photo.');
    error.status = 400;
    throw error;
  }

  await ensureUploadDirs();

  const baseName = `photo-${Date.now()}-${crypto.randomBytes(6).toString('hex')}`;
  const urls = {};
  let mainInfo = null;

  for (const width of WIDTHS) {
    const fileName = `${baseName}-w${width}.webp`;
    const info = await sharp(buffer)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(path.join(PHOTO_DIR, fileName));
    urls[`w${width}`] = publicUrl(fileName);
    if (width === 1600) mainInfo = info;
  }

  const blurBuffer = await sharp(buffer)
    .rotate()
    .resize({ width: 24 })
    .webp({ quality: 40 })
    .toBuffer();

  return {
    baseName,
    url: urls.w1600,
    w400: urls.w400,
    w800: urls.w800,
    w1600: urls.w1600,
    width: mainInfo.width,
    height: mainInfo.height,
    blurDataURL: `data:image/webp;base64,${blurBuffer.toString('base64')}`,
  };
}

async function removeImageFiles(image) {
  if (!image || !image.baseName) return;
  const baseName = path.basename(image.baseName);
  await Promise.all(
    WIDTHS.map(async (width) => {
      const filePath = path.join(PHOTO_DIR, `${baseName}-w${width}.webp`);
      try {
        await fs.unlink(filePath);
      } catch {
        // The variant may already be gone; deleting the record is still safe.
      }
    })
  );
}

module.exports = { processImage, removeImageFiles, ensureUploadDirs, PHOTO_DIR };
