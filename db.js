require('dotenv').config();
const { Pool } = require('pg');

// Use environment variable DATABASE_URL if available, otherwise fallback to hardcoded string
const connectionString = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_2pNQOc8hjoZI@ep-red-sea-aeljzdo4-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require';

const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false, // Important for NeonDB and some cloud providers
  },
  connectionTimeoutMillis: 10000, 
});

// Test connection on startup
pool.connect((err, client, release) => {
  if (err) {
    return console.error('❌ Error connecting to database:', err.message);
  }
  console.log('✅ Successfully connected to database!');
  release();
});

module.exports = pool;