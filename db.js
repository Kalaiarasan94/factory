const { Pool } = require('pg');

// Use the environment variable DATABASE_URL if it exists, otherwise use your local settings
const isProduction = process.env.NODE_ENV === 'production';

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:Post@123@localhost:5432/postgres';

const pool = new Pool({
    connectionString: connectionString,
    ssl: isProduction ? { rejectUnauthorized: false } : false
});

// Test the connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Database connection error:', err.stack);
    } else {
        console.log('✅ Connected to PostgreSQL (' + (isProduction ? 'Cloud' : 'Local') + ')');
        release(); // Release the client back to the pool
    }
});

module.exports = pool;