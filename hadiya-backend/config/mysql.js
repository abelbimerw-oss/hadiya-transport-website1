const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Log only in development, not production
if (process.env.NODE_ENV !== 'production') {
    console.log('Database config:', {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT
    });
}

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'abi1994abi',
    database: process.env.DB_NAME || 'hadiya_transport',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10, // Lower this to 5 for free tier
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

// Test the connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        // Don't exit in production, let the app try to reconnect
        if (process.env.NODE_ENV !== 'production') {
            process.exit(1);
        }
    } else {
        console.log('✅ Database connected successfully to:', process.env.DB_NAME);
        connection.release();
    }
});

const promisePool = pool.promise();

// Handle pool errors
pool.on('error', (err) => {
    console.error('❌ Database pool error:', err.message);
});

module.exports = promisePool;