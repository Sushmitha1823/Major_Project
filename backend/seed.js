const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'sams_db'
});

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');
    
    // Check if demo user exists
    db.query('SELECT * FROM users WHERE email = ?', ['test@sams.com'], async (err, results) => {
      if (err) {
        console.error('❌ Error checking demo user:', err);
        return;
      }
      
      if (results.length === 0) {
        // Create demo user
        const hashedPassword = await bcrypt.hash('test123', 10);
        db.query(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          ['Test Farmer', 'test@sams.com', hashedPassword],
          (err, result) => {
            if (err) {
              console.error('❌ Error creating demo user:', err);
              return;
            }
            console.log('✅ Demo user created: test@sams.com / test123');
            db.end();
          }
        );
      } else {
        console.log('✅ Demo user already exists');
        db.end();
      }
    });
  } catch (error) {
    console.error('❌ Seeding error:', error);
    db.end();
  }
}

seedDatabase();
