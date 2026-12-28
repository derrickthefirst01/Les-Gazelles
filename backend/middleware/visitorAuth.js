const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');
module.exports = function visitorAuth(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '');
  if (!token) return res.status(401).json({ message: 'Please sign in to your visitor account.' });
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload.role !== 'visitor' || !payload.sub) return res.status(403).json({ message: 'Visitor access only.' });
    req.visitor = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please sign in again.' });
  }
};
