require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const mysql = require('mysql2/promise');

console.log('=== DEBUG SERVER START ===');


console.log('Environment variables:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? 'SET' : 'NOT SET');
console.log('GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? 'SET' : 'NOT SET');

async function testDatabase() {
  try {
    const pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'pass123',
      database: process.env.DB_NAME || 'ecommerce',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    console.log('\n=== DATABASE TEST ===');
    const [rows] = await pool.execute('SELECT 1 as test');
    console.log('Database connection: SUCCESS');
    
    try {
      const [products] = await pool.execute('SELECT * FROM products LIMIT 5');
      console.log('Products table: SUCCESS');
      console.log('Products count:', products.length);
      if (products.length > 0) {
        console.log('Sample product:', products[0]);
      }
    } catch (err) {
      console.log('Products table: ERROR -', err.message);
    }
    
    try {
      const [users] = await pool.execute('SELECT * FROM users LIMIT 1');
      console.log('Users table: SUCCESS');
      console.log('Users count:', users.length);
    } catch (err) {
      console.log('Users table: ERROR -', err.message);
    }
    
    await pool.end();
    
  } catch (err) {
    console.log('Database connection: ERROR -', err.message);
  }
}

testDatabase();