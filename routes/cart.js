// D:\e commerce\routes\cart.js (DEFINITIVE PATH CORRECTION)

const express = require('express');
const router = express.Router();
const db = require('../config/database');
// --- THIS IS THE FIX: The path is in the current directory ---
const isAuthenticated = require('./middleware/isAuthenticated');

// GET all items in the user's cart
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const [cartItems] = await db.query(
      `SELECT 
        p.id, p.name, p.price, p.image, c.quantity, c.id as cartItemId
      FROM cart c 
      JOIN products p ON c.product_id = p.id 
      WHERE c.user_id = ?`,
      [req.user.id]
    );
    res.json(cartItems);
  } catch (err) {
    console.error("Failed to fetch cart items:", err);
    res.status(500).json({ message: "Server error fetching cart." });
  }
});

// ADD an item to the cart
router.post('/add', isAuthenticated, async (req, res) => {
  const { productId } = req.body;
  const userId = req.user.id;
  try {
    await db.query(
      'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE quantity = quantity + 1',
      [userId, productId]
    );
    res.json({ success: true, message: 'Product added to cart!' });
  } catch (err) {
    console.error("Failed to add to cart:", err);
    res.status(500).json({ success: false, message: 'Could not add product to cart.' });
  }
});

// REMOVE an item from the cart
router.delete('/remove/:cartItemId', isAuthenticated, async (req, res) => {
  const { cartItemId } = req.params;
  const userId = req.user.id;
  try {
    const [result] = await db.query(
      'DELETE FROM cart WHERE id = ? AND user_id = ?',
      [cartItemId, userId]
    );

    if (result.affectedRows > 0) {
      res.json({ success: true, message: 'Item removed from cart.' });
    } else {
      res.status(404).json({ success: false, message: 'Item not found in cart or permission denied.' });
    }
  } catch (err) {
    console.error("Failed to remove from cart:", err);
    res.status(500).json({ success: false, message: 'Could not remove item from cart.' });
  }
});


module.exports = router;