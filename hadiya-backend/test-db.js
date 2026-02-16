const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'hadiya_transport',
    port: process.env.DB_PORT || 3306
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:');
        console.error('Error:', err.message);
        console.error('\n🔧 Troubleshooting:');
        console.error('1. Is MAMP/MySQL running?');
        console.error('2. Is password correct? (Default MAMP: root)');
        console.error('3. Is port correct? (MAMP Windows: 3306, MAMP Mac: 8889)');
        console.error('4. Does database "hadiya_transport" exist?');
        return;
    }
    
    console.log('✅ Database connected successfully!');
    
    connection.query('SHOW TABLES', (err, results) => {
        if (err) throw err;
        console.log('\n📊 Tables in database:');
        results.forEach(row => {
            console.log(`   - ${Object.values(row)[0]}`);
        });
    });
    
    connection.end();
});