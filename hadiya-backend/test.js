const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();

// DB connection setup
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'hadiya_transport',
    port: process.env.DB_PORT
});

connection.connect(err => {
    if (err) throw err;
    console.log('✅ Database connected in Express app!');
});

// Test route
app.get('/test-db', (req, res) => {
    connection.query('SHOW TABLES', (err, results) => {
        if (err) return res.status(500).send('DB query failed: ' + err.message);
        const tables = results.map(row => Object.values(row)[0]);
        res.send({ tables });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
