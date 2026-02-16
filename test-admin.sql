-- Complete setup script
USE hadiya_transport;

-- Show existing users
SELECT 'Current Users:' as '';
SELECT id, name, email, role FROM users;

-- Delete any existing test user (if needed)
DELETE FROM users WHERE email = 'admin@hadiya.com';

-- Create fresh admin user
INSERT INTO users (name, email, password, role) VALUES 
('System Administrator', 'admin@hadiya.com', '$2a$10$XkqV5ZQ9QH.K.5J5Y5Y5Y.Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5', 'admin');

-- Verify
SELECT 'New Admin Created:' as '';
SELECT id, name, email, role FROM users WHERE email = 'admin@hadiya.com';

-- Show counts
SELECT 'Summary:' as '';
SELECT role, COUNT(*) as count FROM users GROUP BY role;