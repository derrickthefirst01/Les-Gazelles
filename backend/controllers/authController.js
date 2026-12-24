const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { adminEmail, adminPassword, jwtSecret, isProduction } = require('../config/env');

function safeEqual(a, b) {
  const digestA = crypto.createHash('sha256').update(String(a)).digest();
  const digestB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

async function login(req, res) {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).json({ message: 'Please enter your email and password.' });
  }

  const emailMatches = safeEqual(email, adminEmail);
  const passwordMatches = safeEqual(password, adminPassword);

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ message: 'Incorrect email or password.' });
  }

  const token = jwt.sign({ role: 'admin', email: adminEmail }, jwtSecret, { expiresIn: '12h' });

  if (!isProduction) {
    console.log(`[auth] administrator signed in: ${adminEmail}`);
  }

  return res.json({ token, admin: { email: adminEmail, name: 'School Administrator' } });
}

async function me(req, res) {
  return res.json({ admin: { email: req.admin.email, name: 'School Administrator' } });
}

module.exports = { login, me };
