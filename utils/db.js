// Tiny JSON-file "database" (good enough for learning; swap for MongoDB/SQLite later)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', 'data', 'db.json');

const seedPosts = [
  { id: 'p1', title: 'Why your first project should be small', category: 'Learning', author: 'Anaya R.', authorId: 'seed', date: '2026-11-02', body: 'Pick something you can finish in a weekend. A finished small project teaches more than an abandoned big one, and it gives you something real to show.' },
  { id: 'p2', title: 'CSS Grid in ten minutes', category: 'CSS', author: 'Karthik S.', authorId: 'seed', date: '2026-11-09', body: 'Grid lets you describe a layout in two lines: how many columns you want and how much space sits between them. Start with repeat(auto-fill, minmax()).' },
  { id: 'p3', title: 'Form validation that does not annoy people', category: 'JavaScript', author: 'Meera P.', authorId: 'seed', date: '2026-11-18', body: 'Check fields when the person leaves them or submits, say exactly what is wrong, and never clear what they typed.' }
];

function read() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch (e) { return { users: [], posts: seedPosts.slice() }; }
}
function write(data) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}
module.exports = { read, write };
