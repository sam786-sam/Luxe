// D:\e commerce\routes\admin.js (DEFINITIVE UNIFIED API)

const express = require('express');
const router = express.Router();
const db = require('../config/database');

// --- Middleware to protect all admin routes ---
// This function checks if the admin session is active.
const isAdmin = (req, res, next) => {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  // If not an admin, send a "Forbidden" error.
  res.status(403).json({ error: 'Forbidden: Admin access required.' });
};

// =======================================================
//                    LOGIN & LOGOUT ROUTES
// =======================================================
// This route handles the admin login form submission.
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    // In a real application, you would hash and compare the password.
    if (username === 'admin' && password === 'admin123') {
        req.session.isAdmin = true; // Set the admin flag in the session
        return res.json({ success: true });
    }
    res.status(401).json({ error: 'Invalid credentials' });
});

// This route handles admin logout.
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ error: 'Could not log out.' });
        }
        res.json({ success: true, message: 'Logged out successfully.' });
    });
});


// =======================================================
//           UNIFIED DATA-FETCHING ROUTE
// =======================================================
// This single endpoint provides all necessary data for the dashboard.
router.get('/dashboard-data', isAdmin, async (req, res) => {
    try {
        // Fetch all data points in parallel for maximum efficiency.
        const [orders, products, users] = await Promise.all([
            db.query(`
                SELECT 
                    o.id AS order_id, 
                    o.status, 
                    o.created_at, 
                    p.name AS product_name, 
                    p.price AS product_price, 
                    p.image AS product_image, 
                    u.name AS user_name, 
                    u.email AS user_email, 
                    ua.street_address, 
                    ua.city, 
                    ua.state, 
                    ua.postal_code, 
                    ua.country
                FROM orders AS o
                JOIN users AS u ON o.user_id = u.id
                JOIN products AS p ON o.product_id = p.id
                LEFT JOIN user_addresses AS ua ON o.user_id = ua.user_id
                ORDER BY o.created_at DESC
            `),
            db.query('SELECT * FROM products ORDER BY id DESC'),
            db.query('SELECT id, name, email, created_at FROM users ORDER BY created_at DESC')
        ]);

        // Send all data back in one structured JSON object.
        res.json({
            orders: orders[0],
            products: products[0],
            users: users[0]
        });

    } catch (err) {
        console.error("Admin dashboard data fetching error:", err);
        res.status(500).json({ error: 'Database error fetching dashboard data.' });
    }
});


// =======================================================
//           ORDER MANAGEMENT ROUTE (NEW)
// =======================================================
// This route updates the status of a specific order.
router.put('/orders/:id', isAdmin, async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status field is required.' });
  }

  try {
    const [result] = await db.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    res.json({ success: true, message: `Order ${id} status has been updated to ${status}.` });
  } catch (err) {
    console.error(`Error updating order #${id}:`, err);
    res.status(500).json({ error: 'Database error while updating order status.' });
  }
});


// =======================================================
//          PRODUCT MANAGEMENT (CRUD) ROUTES
// =======================================================

// ADD a new product
router.post('/products', isAdmin, async (req, res) => {
  const { name, description, price, image } = req.body;
  try {
    await db.query('INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)', [name, description, price, image]);
    res.status(201).json({ success: true, message: 'Product added successfully.' });
  } catch (err) { 
    console.error("Error adding product:", err);
    res.status(500).json({ error: 'Failed to add product.' }); 
  }
});

// UPDATE an existing product
router.put('/products/:id', isAdmin, async (req, res) => {
  const { id } = req.params;
  const { name, description, price, image } = req.body;
  try {
    await db.query('UPDATE products SET name = ?, description = ?, price = ?, image = ? WHERE id = ?', [name, description, price, image, id]);
    res.json({ success: true, message: 'Product updated successfully.' });
  } catch (err) { 
    console.error(`Error updating product #${id}:`, err);
    res.status(500).json({ error: 'Failed to update product.' }); 
  }
});

// DELETE a product
router.delete('/products/:id', isAdmin, async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (err) { 
    console.error(`Error deleting product #${id}:`, err);
    res.status(500).json({ error: 'Failed to delete product.' }); 
  }
});

module.exports = router;