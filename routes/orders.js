const express = require('express');
const router = express.Router();
const db = require('../models/db');

router.post('/', async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  
  try {
    await db.query(
      'INSERT INTO orders (user_id, product_id) VALUES (?, ?)',
      [req.user.id, req.body.productId]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

module.exports = router;