const path = require('path');
const fs = require('fs');
const http = require('http');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Server } = require('socket.io');
const mongoose = require('mongoose');

const env = require('./config/env');
const { connectDatabase } = require('./config/db');
const { ensureUploadDirs } = require('./services/imageService');
const { setIO } = require('./utils/realtime');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const photoRoutes = require('./routes/photoRoutes');
const authRoutes = require('./routes/authRoutes');
const visitorRoutes = require('./routes/visitorRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const developerRoutes = require('./routes/developerRoutes');
const adminSettingsRoutes = require('./routes/adminSettingsRoutes');

async function start() {
  const app = express();
  const server = http.createServer(app);

  const io = new Server(server, {
    cors: { origin: env.clientOrigin, methods: ['GET', 'POST'] },
  });
  setIO(io);

  io.on('connection', (socket) => {
    socket.emit('photos:ready', { at: new Date().toISOString() });
  });

  app.disable('x-powered-by');
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: false,
    })
  );
  app.use(cors({ origin: env.clientOrigin, methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'] }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  await ensureUploadDirs();
  fs.mkdirSync(env.applicationsDir, { recursive: true });
  app.use('/uploads', express.static(env.uploadsDir, { maxAge: '365d', immutable: true }));

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
      time: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/visitors', visitorRoutes);
  app.use('/api/photos', photoRoutes);
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/applications', applicationRoutes);
  app.use('/api/developers', developerRoutes);
  app.use('/api/admin-settings', adminSettingsRoutes);

  app.use('/api', notFound);

  const clientDist = path.resolve(__dirname, '..', 'frontend', 'dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist, { extensions: ['html'] }));
    app.use((req, res, next) => {
      if (req.method !== 'GET' || path.extname(req.path)) return next();
      return res.status(404).sendFile(path.join(clientDist, '404.html'));
    });
  }
  app.use(errorHandler);

  await connectDatabase();

  server.listen(env.port, () => {
    console.log(`[api] Les Gazelles API listening on http://localhost:${env.port}`);
    if (!env.isProduction) {
      console.log(`[api] administrator email: ${env.adminEmail}`);
    }
    console.log(`[api] accepting browser requests from ${env.clientOrigin}`);
  });

  const shutdown = async () => {
    console.log('[api] shutting down');
    io.close();
    await mongoose.connection.close();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 5000).unref();
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('[api] failed to start', error);
  process.exit(1);
});
