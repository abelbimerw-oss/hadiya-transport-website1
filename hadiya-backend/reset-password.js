const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

async function resetPassword() {
    const password = 'admin123';
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    
    console.log('New hash for admin123:', hash);
    
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'abi1994abi',
        database: 'hadiya_transport'
    });
    
    // Update both admin accounts
    await connection.execute(
        'UPDATE users SET password = ? WHERE email = ?',
        [hash, 'admin@hadiya.com']
    );
    
    await connection.execute(
        'UPDATE users SET password = ? WHERE email = ?',
        [hash, 'admin@hadiya.gov.et']
    );
    
    console.log('Passwords updated successfully!');
    
    // Verify
    const [users] = await connection.execute(
        'SELECT email, role FROM users WHERE email IN (?, ?)',
        ['admin@hadiya.com', 'admin@hadiya.gov.et']
    );
    
    console.log('Updated users:');
    users.forEach(u => console.log(`- ${u.email} (${u.role})`));
    
    await connection.end();
}

resetPassword();