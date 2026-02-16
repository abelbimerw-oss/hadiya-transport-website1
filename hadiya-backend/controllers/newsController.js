const db = require('../config/mysql');
const fs = require('fs');
const path = require('path');

// ================== GET ALL NEWS ==================
// ================== GET ALL NEWS ==================
const getNews = async (req, res) => {
  try {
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
    `);

    console.log('Raw news from DB:', news.map(n => ({ 
      id: n.id, 
      title: n.title_en, 
      image: n.image 
    })));

    // Transform for frontend - ENSURE FULL URL
    const transformedNews = news.map(item => ({
      id: item.id,
      title_en: item.title_en,
      title_am: item.title_am,
      content_en: item.content_en,
      content_am: item.content_am,
      // Create full URL for the image
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      // Also keep the original image path for debugging
      imagePath: item.image,
      created_at: item.created_at,
      author_name: item.author_name
    }));

    console.log('Transformed news:', transformedNews.map(n => ({ 
      id: n.id, 
      title: n.title_en, 
      imageUrl: n.imageUrl 
    })));

    res.json(transformedNews);
  } catch (error) {
    console.error("GET NEWS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
// ================== GET NEWS BY ID ==================
const getNewsById = async (req, res) => {
  try {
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
      WHERE n.id = ?
    `, [req.params.id]);

    if (news.length === 0) {
      return res.status(404).json({ message: 'News not found' });
    }

    const item = news[0];
    const transformedNews = {
      id: item.id,
      title_en: item.title_en,
      title_am: item.title_am,
      content_en: item.content_en,
      content_am: item.content_am,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at,
      author_name: item.author_name
    };

    res.json(transformedNews);
  } catch (error) {
    console.error("GET NEWS BY ID ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================== CREATE NEWS ==================
const createNews = async (req, res) => {
  try {
    console.log('Creating news with data:', req.body);
    console.log('File:', req.file);

    const { title_en, title_am, content_en, content_am } = req.body;
    
    // Validate required fields
    if (!title_en || !content_en) {
      return res.status(400).json({ 
        message: 'English title and content are required' 
      });
    }

    // Handle image upload
    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const [result] = await db.query(
      `INSERT INTO news (title_en, title_am, content_en, content_am, image, author_id, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [title_en, title_am || '', content_en, content_am || '', imagePath, req.user.id]
    );

    // Fetch the created news
    const [newNews] = await db.query(`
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
      WHERE n.id = ?
    `, [result.insertId]);

    const item = newNews[0];
    const transformedNews = {
      id: item.id,
      title_en: item.title_en,
      title_am: item.title_am,
      content_en: item.content_en,
      content_am: item.content_am,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at,
      author_name: item.author_name
    };

    res.status(201).json(transformedNews);
  } catch (error) {
    console.error("CREATE NEWS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================== UPDATE NEWS ==================
const updateNews = async (req, res) => {
  try {
    console.log('Updating news ID:', req.params.id);
    console.log('Update data:', req.body);
    console.log('File:', req.file);

    const { title_en, title_am, content_en, content_am } = req.body;
    
    // Check if news exists
    const [existing] = await db.query('SELECT id, image FROM news WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'News not found' });
    }

    // Handle image upload
    let imagePath = existing[0].image; // Keep old image by default
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
      
      // Delete old image if it exists
      if (existing[0].image) {
        const oldImagePath = path.join(__dirname, '..', existing[0].image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
          console.log('Deleted old image:', oldImagePath);
        }
      }
    }

    await db.query(
      `UPDATE news 
       SET title_en = ?, title_am = ?, content_en = ?, content_am = ?, image = ?
       WHERE id = ?`,
      [title_en, title_am || '', content_en, content_am || '', imagePath, req.params.id]
    );

    // Fetch updated news
    const [updated] = await db.query(`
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
      WHERE n.id = ?
    `, [req.params.id]);

    const item = updated[0];
    const transformedNews = {
      id: item.id,
      title_en: item.title_en,
      title_am: item.title_am,
      content_en: item.content_en,
      content_am: item.content_am,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at,
      author_name: item.author_name
    };

    res.json(transformedNews);
  } catch (error) {
    console.error("UPDATE NEWS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================== DELETE NEWS ==================
const deleteNews = async (req, res) => {
  try {
    // Get image path before deleting
    const [news] = await db.query('SELECT image FROM news WHERE id = ?', [req.params.id]);
    
    if (news.length > 0 && news[0].image) {
      // Delete image file
      const imagePath = path.join(__dirname, '..', news[0].image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
        console.log('Deleted image:', imagePath);
      }
    }

    const [result] = await db.query('DELETE FROM news WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'News not found' });
    }

    res.json({ message: "News deleted successfully" });
  } catch (error) {
    console.error("DELETE NEWS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews
};