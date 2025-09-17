// D:\e commerce\routes\address.js (DEFINITIVE PATH CORRECTION)

const express = require('express');
const router = express.Router();
const db = require('../config/database');
// --- THIS IS THE FIX: The path is in the current directory ---
const isAuthenticated = require('./middleware/isAuthenticated');

// API endpoint to save or update a user's address
router.post('/save', isAuthenticated, async (req, res) => {
  const userId = req.user.id;
  const { street, city, state, postalCode, country } = req.body;

  if (!street || !city || !state || !postalCode || !country) {
    return res.status(400).json({ success: false, message: 'All address fields are required.' });
  }

  try {
    const [existing] = await db.query('SELECT id FROM user_addresses WHERE user_id = ?', [userId]);

    if (existing.length > 0) {
      // User already has an address, so we update it
      await db.query(
        'UPDATE user_addresses SET street_address = ?, city = ?, state = ?, postal_code = ?, country = ? WHERE user_id = ?',
        [street, city, state, postalCode, country, userId]
      );
    } else {
      // It's a new address, so we insert it
      await db.query(
        'INSERT INTO user_addresses (user_id, street_address, city, state, postal_code, country) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, street, city, state, postalCode, country]
      );
    }

    res.json({ success: true, message: 'Address saved successfully!' });
  } catch (err) {
    console.error('DATABASE ERROR while saving address:', err);
    res.status(500).json({ success: false, message: 'A server error occurred while saving your address.' });
  }
});

module.exports = router;