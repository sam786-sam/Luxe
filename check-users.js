require('dotenv').config();
const db = require('./models/db');

async function checkUsers() {
  try {
    const [users] = await db.execute('SELECT * FROM users');
    console.log('Users in database:');
    users.forEach(user => {
      console.log(`ID: ${user.id}, Email: ${user.email}, Name: ${user.name}`);
    });
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkUsers();