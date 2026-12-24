const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Administrator sign-in is required.' });
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.admin = { email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please sign in again.' });
  }
}

module.exports = { requireAdmin };
