const express = require('express');
const db = require('../utils/db');
const { hashPassword, checkPassword, sign } = require('../utils/security');
const requireAuth = require('../middleware/auth');
const router = express.Router();

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });

// POST /api/auth/register
router.post('/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (name.length < 2) return res.status(400).json({ error: 'Enter your full name.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (password.length < 6) return res.status(400).json({ error: 'Password needs at least 6 characters.' });

  const data = db.read();
  if (data.users.some((u) => u.email === email)) return res.status(409).json({ error: 'That email is already registered. Log in instead.' });
  const user = { id: 'u' + Date.now(), name, email, password: hashPassword(password) };
  data.users.push(user);
  db.write(data);
  res.status(201).json({ token: sign(publicUser(user)), user: publicUser(user) });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const user = db.read().users.find((u) => u.email === email);
  if (!user || !checkPassword(password, user.password)) return res.status(401).json({ error: 'Email or password is incorrect. Check both and try again.' });
  res.json({ token: sign(publicUser(user)), user: publicUser(user) });
});

// GET /api/auth/me (protected)
router.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));

module.exports = router;
