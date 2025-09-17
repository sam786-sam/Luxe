const express = require('express');
const passport = require('passport');
const router = express.Router();

// Add this debug middleware
router.use((req, res, next) => {
  console.log('Auth route hit:', req.path);
  next();
});

router.get('/google',
  passport.authenticate('google', { 
    scope: ['profile', 'email'],
    prompt: 'select_account'
  })
);

router.get('/google/callback', 
  passport.authenticate('google', { 
    failureRedirect: '/login',
    failureFlash: true 
  }),
  (req, res) => {
    console.log('Successful Google authentication');
    res.redirect('/');
  }
);

router.get('/check', (req, res) => {
  res.json({
    authenticated: req.isAuthenticated(),
    user: req.user || null
  });
});

router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ success: false });
    }
    req.session.destroy(() => {
      res.redirect('/');
    });
  });
});

module.exports = router;