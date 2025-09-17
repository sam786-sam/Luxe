// =================================================================
//                 DEFINITIVE SERVER.JS WITH CORRECT ROUTE ORDER
// =================================================================

require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// --- 1. CORE MIDDLEWARE ---
// This must come first.
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- 2. SESSION & AUTH MIDDLEWARE ---
// Passport depends on the session, so session comes first.
app.use(session({
  secret: process.env.SESSION_SECRET || 'a-very-strong-secret-for-sessions',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
app.use(passport.initialize());
app.use(passport.session());

// --- 3. LOAD PASSPORT STRATEGY ---
// This tells Passport how to handle Google logins.
require('./config/passport');

// --- 4. STATIC FILES ---
// Serve CSS, frontend JS, and images.
app.use(express.static(path.join(__dirname, 'public')));

// --- 5. API ROUTES ---
// CRITICAL: Your API routes must be defined *BEFORE* the catch-all route.
console.log('Registering API routes...');
app.use('/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/address', require('./routes/address'));
app.use('/api/payment', require('./routes/payment'));
app.use('/api/admin', require('./routes/admin'));
console.log('API routes registered successfully.');

// --- 6. FRONTEND CATCH-ALL ROUTE ---
// CRITICAL: This MUST be the last route.
// It sends the main HTML file for any request that didn't match an API route.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- 7. START SERVER ---
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});