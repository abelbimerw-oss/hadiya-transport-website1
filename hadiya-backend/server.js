const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const newsRoutes = require('./routes/newsRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const userRoutes = require('./routes/userRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const leadershipRoutes = require('./routes/leadershipRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
const db = require('./config/mysql');

// Test database connection endpoint
app.get('/api/test', async (req, res) => {
    try {
        const [result] = await db.query('SELECT 1 + 1 as solution');
        res.json({ 
            message: 'API is working!',
            database: 'Connected successfully',
            test: result[0].solution === 2 ? 'Database query working' : 'Database query issue',
            timestamp: new Date().toISOString(),
            env: process.env.NODE_ENV
        });
    } catch (error) {
        console.error('Test endpoint error:', error);
        res.status(500).json({ 
            message: 'API is working but database connection failed',
            error: error.message,
            code: error.code
        });
    }
});

// Test news endpoint with better error handling
app.get('/api/test-news', async (req, res) => {
    try {
        // First check if we can connect to database
        const [dbCheck] = await db.query('SELECT DATABASE() as db_name');
        const currentDb = dbCheck[0].db_name;
        
        // Check if news table exists
        const [tables] = await db.query("SHOW TABLES LIKE 'news'");
        
        if (tables.length === 0) {
            return res.status(404).json({ 
                error: 'News table does not exist',
                database: currentDb,
                tables: 'news table not found'
            });
        }
        
        // Get count of news
        const [count] = await db.query('SELECT COUNT(*) as total FROM news');
        
        // Get sample news - UPDATED to use bilingual columns
        const [news] = await db.query(`
            SELECT 
                n.id,
                n.title_en,
                n.title_am,
                n.content_en,
                n.content_am,
                n.image,
                n.created_at,
                IFNULL(u.name, 'Admin') AS author_name
            FROM news n
            LEFT JOIN users u ON n.author_id = u.id
            ORDER BY n.created_at DESC
            LIMIT 5
        `);
        
        // Transform the data for response
        const transformedNews = news.map(item => ({
            id: item.id,
            title_en: item.title_en,
            title_am: item.title_am,
            content_en: item.content_en,
            content_am: item.content_am,
            imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
            created_at: item.created_at,
            author_name: item.author_name
        }));
        
        res.json({
            success: true,
            database: currentDb,
            total_news: count[0].total,
            sample_news: transformedNews,
            message: 'News table is accessible'
        });
        
    } catch (error) {
        console.error('Test news endpoint error:', error);
        res.status(500).json({ 
            error: 'Database query failed',
            message: error.message,
            code: error.code
        });
    }
});
// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/users', userRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/leadership', leadershipRoutes);
app.use('/api/contact', contactRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ 
        message: 'Route not found',
        path: req.originalUrl,
        method: req.method
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Test endpoints:`);
    console.log(`- http://localhost:${PORT}/api/test`);
    console.log(`- http://localhost:${PORT}/api/test-news`);
    console.log(`- http://localhost:${PORT}/api/news`);
});