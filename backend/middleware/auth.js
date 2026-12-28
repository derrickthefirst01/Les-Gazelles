const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

function readToken(req) {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
}

function requireAdmin(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: 'Administrator sign-in is required.' });
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload.role !== 'admin') return res.status(403).json({ message: 'Administrator access only.' });
    req.admin = { email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please sign in again.' });
  }
}

function requireUser(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: 'Please sign in to your visitor account.' });
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload.role !== 'user' || !payload.sub) return res.status(403).json({ message: 'A visitor account is required.' });
    req.user = { id: payload.sub, email: payload.email, name: payload.name };
    return next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please sign in again.' });
  }
}

module.exports = { requireAdmin, requireUser };
