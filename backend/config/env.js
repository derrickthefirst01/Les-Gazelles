const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const isProduction = process.env.NODE_ENV === 'production';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set.');
}
if (!process.env.ADMIN_PASSWORD) {
  throw new Error('ADMIN_PASSWORD must be set.');
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction,
  port: Number(process.env.PORT) || 5100,
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/les_gazelles',
  adminEmail: (process.env.ADMIN_EMAIL || 'admin@lesgazelles.rw').toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD,
  jwtSecret: process.env.JWT_SECRET,
  googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5180',
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB) || 15,
  uploadsDir: path.join(__dirname, '..', 'uploads'),
  applicationsDir: path.join(__dirname, '..', 'private', 'applications'),
  maxApplicationDocMb: Number(process.env.MAX_APPLICATION_DOC_MB) || 5,
  maxApplicationDocs: 5,
};
