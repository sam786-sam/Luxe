// routes/products.js (Complete Version)
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all products
router.get('/', async (req, res) => {
  console.log(`[${new Date().toLocaleTimeString()}] Fetching all products`);
  
  try {
    const [products] = await db.query('SELECT * FROM products');
    console.log(`[${new Date().toLocaleTimeString()}] Found ${products.length} products`);
    res.status(200).json(products);
  } catch (error) {
    console.error(`[${new Date().toLocaleTimeString()}] Error fetching products:`, error);
    res.status(500).json({ message: 'Server error while fetching products.' });
  }
});

// GET single product by ID (This is the missing route you need)
router.get('/:id', async (req, res) => {
  const productId = req.params.id;
  console.log(`[${new Date().toLocaleTimeString()}] Fetching product ID: ${productId}`);

  try {
    const [product] = await db.query('SELECT * FROM products WHERE id = ?', [productId]);
    
    if (product.length === 0) {
      console.log(`[${new Date().toLocaleTimeString()}] Product ${productId} not found`);
      return res.status(404).json({ message: 'Product not found' });
    }
    
    console.log(`[${new Date().toLocaleTimeString()}] Found product:`, product[0].name);
    res.status(200).json(product[0]);
  } catch (error) {
    console.error(`[${new Date().toLocaleTimeString()}] Error fetching product ${productId}:`, error);
    res.status(500).json({ message: 'Server error while fetching product.' });
  }
});

module.exports = router;