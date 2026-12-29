const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const Visitor = require('../models/VisitorAccount');
const { jwtSecret, googleClientId } = require('../config/env');
const hash = (password, salt = crypto.randomBytes(16).toString('hex')) => ({ salt, passwordHash: crypto.scryptSync(password, salt, 64).toString('hex') });
const equal = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(String(a)).digest(), crypto.createHash('sha256').update(String(b)).digest());
function session(account) {
  const token = jwt.sign({ role: 'visitor', sub: String(account._id) }, jwtSecret, { expiresIn: '7d' });
  return { token, visitor: { id: String(account._id), name: account.name, email: account.email, role: 'visitor' } };
}
async function register(req, res) {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (name.length < 2 || name.length > 80) return res.status(400).json({ message: 'Enter your name (2–80 characters).' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
  if (password.length < 8 || password.length > 128) return res.status(400).json({ message: 'Password must be at least 8 characters.' });
  if (await Visitor.findOne({ email })) return res.status(409).json({ message: 'An account with this email already exists.' });
  const account = await Visitor.create({ name, email, ...hash(password) });
  return res.status(201).json(session(account));
}
async function login(req, res) {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const account = await Visitor.findOne({ email });
  if (!account || !account.passwordHash || !equal(crypto.scryptSync(password, account.salt, 64).toString('hex'), account.passwordHash)) {
    return res.status(401).json({ message: 'Incorrect email or password.' });
  }
  return res.json(session(account));
}
async function googleLogin(req, res) {
  if (!googleClientId) return res.status(503).json({ message: 'Google sign-in is not configured yet.' });
  const credential = String(req.body.credential || '');
  if (!credential) return res.status(400).json({ message: 'Google credential is missing.' });
  const verify = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
  if (!verify.ok) return res.status(401).json({ message: 'Google sign-in could not be verified.' });
  const claims = await verify.json();
  if (claims.aud !== googleClientId || claims.email_verified !== 'true' || !claims.sub || !claims.email) {
    return res.status(401).json({ message: 'Google account verification failed.' });
  }
  const email = String(claims.email).toLowerCase();
  let account = await Visitor.findOne({ $or: [{ googleSub: claims.sub }, { email }] });
  if (account) {
    if (account.googleSub && account.googleSub !== claims.sub) return res.status(409).json({ message: 'This email is already linked to another Google account.' });
    account.googleSub = claims.sub;
    if (!account.name) account.name = claims.name || email.split('@')[0];
    await account.save();
  } else {
    account = await Visitor.create({ name: claims.name || email.split('@')[0], email, googleSub: claims.sub });
  }
  return res.json(session(account));
}
async function me(req, res) {
  const account = await Visitor.findById(req.visitor.sub).select('name email');
  if (!account) return res.status(404).json({ message: 'Visitor account not found.' });
  return res.json({ visitor: { id: String(account._id), name: account.name, email: account.email, role: 'visitor' } });
}
async function updateProfile(req, res) {
  const name = String(req.body.name || '').trim();
  if (name.length < 2 || name.length > 80) return res.status(400).json({ message: 'Enter a valid name.' });
  const account = await Visitor.findByIdAndUpdate(req.visitor.sub, { name }, { new: true }).select('name email');
  return res.json({ visitor: { id: String(account._id), name: account.name, email: account.email, role: 'visitor' } });
}
module.exports = { register, login, googleLogin, me, updateProfile };
