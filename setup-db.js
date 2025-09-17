const mysql = require('mysql2/promise');
const fs = require('fs');

async function setupDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'pass123',
    });

    console.log('Connected to MySQL server');

    const schema = fs.readFileSync('./sql/schema.sql', 'utf8');
    
    const statements = schema.split(';').filter(stmt => stmt.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        await connection.execute(statement);
        console.log('Executed:', statement.substring(0, 50) + '...');
      }
    }
    
    console.log('Database setup complete!');
    await connection.end();
    
  } catch (error) {
    console.error('Database setup failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\nPlease make sure MySQL is running on localhost:3306');
      console.log('And that the credentials in .env are correct');
    }
  }
}

require('dotenv').config();
setupDatabase();