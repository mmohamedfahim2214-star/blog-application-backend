const express = require('express');
const db = require('../utils/db');
const requireAuth = require('../middleware/auth');
const router = express.Router();

// GET /api/posts  -> all posts, newest first
router.get('/', (req, res) => {
  res.json({ posts: db.read().posts.slice().reverse() });
});

// POST /api/posts  -> create blog (protected)
router.post('/', requireAuth, (req, res) => {
  const title = String(req.body.title || '').trim();
  const body = String(req.body.body || '').trim();
  const category = String(req.body.category || 'Learning').trim().slice(0, 30);
  if (title.length < 3 || title.length > 90) return res.status(400).json({ error: 'Title must be 3 to 90 characters.' });
  if (body.length < 30) return res.status(400).json({ error: 'Write at least 30 characters in the post.' });

  const data = db.read();
  const post = { id: 'p' + Date.now(), title, category, body, author: req.user.name, authorId: req.user.id, date: new Date().toISOString().slice(0, 10) };
  data.posts.push(post);
  db.write(data);
  res.status(201).json({ post });
});

// DELETE /api/posts/:id  -> only the author can delete (protected)
router.delete('/:id', requireAuth, (req, res) => {
  const data = db.read();
  const post = data.posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  if (post.authorId !== req.user.id) return res.status(403).json({ error: 'You can only delete your own posts.' });
  data.posts = data.posts.filter((p) => p.id !== post.id);
  db.write(data);
  res.json({ ok: true });
});

module.exports = router;
