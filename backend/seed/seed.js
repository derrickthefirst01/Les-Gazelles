/*
 * Seeds the photo library with clearly-labelled demonstration images so the
 * homepage can be previewed before authentic school photographs are supplied.
 * Uploading real photographs through the admin replaces these entries.
 *
 *   npm run seed            (only runs when the photo library is empty)
 *   npm run seed -- --force (removes existing photos and re-seeds)
 */
const path = require('path');
const fs = require('fs/promises');
const mongoose = require('mongoose');
const { connectDatabase } = require('../config/db');
const { Photo } = require('../models/Photo');
const { processImage, removeImageFiles } = require('../services/imageService');

const SEED_DIR = path.join(__dirname, '..', 'seed-assets');

const SEED_PHOTOS = [
  {
    prefix: 'lg-demo-classroom',
    title: 'Morning discovery in our nursery classroom',
    caption:
      'Young learners explore picture books and building blocks with their teacher nearby during a calm morning session.',
    category: 'Pre-Primary',
    daysAgo: 2,
  },
  {
    prefix: 'lg-demo-art',
    title: 'Colours, creativity and confident little hands',
    caption:
      'A creative afternoon of painting and making, where children are encouraged to express their own ideas.',
    category: 'Learning Activities',
    daysAgo: 6,
  },
  {
    prefix: 'lg-demo-playground',
    title: 'Playtime in the school courtyard',
    caption:
      'Space to run, laugh and build friendships during break time in the fresh Rwandan air.',
    category: 'School Environment',
    daysAgo: 11,
  },
  {
    prefix: 'lg-demo-reading',
    title: 'A quiet corner for big imaginations',
    caption:
      'Our reading corner gives children a calm place to share stories and grow a lifelong love of books.',
    category: 'Classrooms',
    daysAgo: 17,
  },
  {
    prefix: 'lg-demo-primary-class',
    title: 'Curiosity at work in a primary classroom',
    caption:
      'Primary pupils take part in a lively lesson, asking questions and sharing answers with their teacher.',
    category: 'Primary',
    daysAgo: 24,
  },
  {
    prefix: 'lg-demo-campus',
    title: 'A safe and welcoming school environment',
    caption:
      'Green grounds, calm classrooms and a friendly campus in Musamvu, Karenge, Kibungo.',
    category: 'School Environment',
    daysAgo: 32,
  },
];

async function findSeedFile(prefix) {
  let entries;
  try {
    entries = await fs.readdir(SEED_DIR);
  } catch {
    return null;
  }
  const match = entries.find((name) => name.startsWith(prefix) && /\.(png|jpe?g|webp)$/i.test(name));
  return match ? path.join(SEED_DIR, match) : null;
}

async function run() {
  const force = process.argv.includes('--force');
  await connectDatabase();

  const existing = await Photo.countDocuments();
  if (existing > 0 && !force) {
    console.log(`[seed] photo library already has ${existing} photo(s), nothing to do.`);
    console.log('[seed] run "npm run seed -- --force" to rebuild the demonstration library.');
    await mongoose.connection.close();
    return;
  }

  if (force) {
    const current = await Photo.find({});
    for (const photo of current) {
      await removeImageFiles(photo.image);
    }
    await Photo.deleteMany({});
    console.log(`[seed] removed ${current.length} existing photo(s).`);
  }

  let created = 0;
  for (const item of SEED_PHOTOS) {
    const filePath = await findSeedFile(item.prefix);
    if (!filePath) {
      console.warn(`[seed] missing demonstration image for "${item.prefix}" - skipped.`);
      continue;
    }

    const buffer = await fs.readFile(filePath);
    const image = await processImage(buffer);
    const publishedAt = new Date(Date.now() - item.daysAgo * 24 * 60 * 60 * 1000);

    await Photo.create({
      title: item.title,
      caption: item.caption,
      category: item.category,
      image,
      isPublished: true,
      isDemo: true,
      publishedAt,
      order: created,
    });
    created += 1;
    console.log(`[seed] added "${item.title}"`);
  }

  console.log(`[seed] finished - ${created} demonstration photo(s) in the library.`);
  console.log('[seed] these images are labelled as demonstrations until real school photos are uploaded.');
  await mongoose.connection.close();
}

run().catch(async (error) => {
  console.error('[seed] failed', error);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
