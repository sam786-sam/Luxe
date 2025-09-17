// D:\e commerce\routes\payment.js

const express = require('express');
const Razorpay = require('razorpay');
const router = express.Router();
require('dotenv').config();

// Initialize Razorpay client with your keys from .env
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

router.post('/create-order', async (req, res) => {
  const { amount, productId } = req.body;

  if (!amount || !productId) {
    return res.status(400).json({ success: false, message: 'Amount and Product ID are required.' });
  }

  const options = {
    amount: amount, // amount in the smallest currency unit (paise for INR)
    currency: "INR",
    receipt: `receipt_order_${new Date().getTime()}`,
    payment_capture: 1
  };

  try {
    const order = await razorpay.orders.create(options);
    // Send back the full order details, including the ID
    res.json(order);
  } catch (error) {
    // This logging is crucial for debugging
    console.error("RAZORPAY ORDER CREATION FAILED:", error);
    res.status(500).json({ success: false, message: 'Failed to create Razorpay order.' });
  }
});

module.exports = router;