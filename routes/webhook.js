
const express = require('express');
const crypto = require('crypto');
const router = express.Router();


router.post('/razorpay', express.json({ verify: (req, res, buf) => {
  req.rawBody = buf;
}}), (req, res) => {
  const expectedSignature = req.headers['x-razorpay-signature'];
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  const generatedSignature = crypto.createHmac('sha256', secret)
    .update(req.rawBody)
    .digest('hex');

  if (generatedSignature === expectedSignature) {
    const event = req.body;
    console.log('✅ Webhook verified:', event.event);

   
    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity;
      console.log('💰 Payment captured:', payment);

    }

    res.json({ status: 'ok' });
  } else {
    console.warn('❌ Webhook signature mismatch!');
    res.status(400).json({ error: 'Invalid signature' });
  }
});

module.exports = router;