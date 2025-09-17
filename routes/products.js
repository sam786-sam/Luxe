// routes/products.js (DEFINITIVE VERSION with DETAILED LOGGING)

const express = require('express');
const router = express.Router();
const db = require('../models/db');

// This API endpoint's only job is to get all products from the database.
router.get('/', async (req, res) => {
  // This log appears in your TERMINAL when the frontend makes a request.
  console.log(`[SERVER LOG] Received a request at /api/products.`);
  try {
    const [products] = await db.query('SELECT * FROM products');
    // This log confirms the database query was successful.
    console.log(`[SERVER LOG] Database query successful. Found ${products.length} products.`);
    res.status(200).json(products);
  } catch (error) {
    // This log will show any critical server or database errors.
    console.error(`[SERVER ERROR] Failed to fetch products:`, error);
    res.status(500).json({ message: 'A server error occurred while fetching products.' });
  }
});

// This route for single products is used by the checkout page.
router.get('/:id', async (req, res) => {
    const productId = req.params.id;
    try {
        const [product] = await db.query('SELECT * FROM products WHERE id = ?', [productId]);
        if (product.length > 0) {
            res.status(200).json(product[0]);
        } else {
            res.status(404).json({ message: 'Product not found.' });
        }
    } catch (error) {
        console.error(`[SERVER ERROR] Failed to fetch product ${productId}:`, error);
        res.status(500).json({ message: 'A server error occurred.' });
    }
});

module.exports = router;