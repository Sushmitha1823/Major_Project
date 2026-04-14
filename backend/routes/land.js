const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Add land
router.post('/add', authMiddleware, (req, res) => {
  const { land_name, location, area, soil_type, current_crop } = req.body;
  if (!land_name || !location || !area || !soil_type || !current_crop)
    return res.status(400).json({ error: 'All fields required' });

  db.query(
    'INSERT INTO lands (user_id, land_name, location, area, soil_type, current_crop) VALUES (?, ?, ?, ?, ?, ?)',
    [req.user.id, land_name, location, area, soil_type, current_crop],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'Failed to add land' });
      res.json({ message: 'Land added successfully', id: result.insertId });
    }
  );
});

// Get all lands for user
router.get('/all', authMiddleware, (req, res) => {
  db.query('SELECT * FROM lands WHERE user_id = ? ORDER BY created_at DESC', [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch lands' });
    res.json(results);
  });
});

// Delete land
router.delete('/:id', authMiddleware, (req, res) => {
  db.query('DELETE FROM lands WHERE id = ? AND user_id = ?', [req.params.id, req.user.id], (err) => {
    if (err) return res.status(500).json({ error: 'Failed to delete land' });
    res.json({ message: 'Deleted successfully' });
  });
});

module.exports = router;
