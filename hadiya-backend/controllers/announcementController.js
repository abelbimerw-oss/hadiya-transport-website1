const db = require('../config/mysql');

// ================== GET ALL ANNOUNCEMENTS ==================
const getAnnouncements = async (req, res) => {
  try {
    console.log('Fetching all announcements...');
    
    const [announcements] = await db.query(`
      SELECT 
        a.id,
        a.title_en,
        a.title_am,
        a.content_en,
        a.content_am,
        a.priority,
        a.created_at,
        a.updated_at,
        u.name as created_by_name
      FROM announcements a 
      LEFT JOIN users u ON a.created_by = u.id 
      ORDER BY 
        CASE a.priority
          WHEN 'high' THEN 1
          WHEN 'medium' THEN 2
          WHEN 'low' THEN 3
        END,
        a.created_at DESC
    `);

    // Transform for frontend
    const transformedAnnouncements = announcements.map(item => ({
      id: item.id,
      title_en: item.title_en || '',
      title_am: item.title_am || '',
      message_en: item.content_en || '',
      message_am: item.content_am || '',
      priority: item.priority || 'medium',
      created_at: item.created_at,
      created_by_name: item.created_by_name || 'Admin'
    }));

    console.log(`Found ${transformedAnnouncements.length} announcements`);
    res.json(transformedAnnouncements);
  } catch (error) {
    console.error('GET ANNOUNCEMENTS ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== GET ANNOUNCEMENT BY ID ==================
const getAnnouncementById = async (req, res) => {
  try {
    const [announcements] = await db.query(`
      SELECT 
        a.id,
        a.title_en,
        a.title_am,
        a.content_en,
        a.content_am,
        a.priority,
        a.created_at,
        a.updated_at,
        u.name as created_by_name
      FROM announcements a 
      LEFT JOIN users u ON a.created_by = u.id 
      WHERE a.id = ?
    `, [req.params.id]);

    if (announcements.length === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    const item = announcements[0];
    const transformedAnnouncement = {
      id: item.id,
      title_en: item.title_en || '',
      title_am: item.title_am || '',
      message_en: item.content_en || '',
      message_am: item.content_am || '',
      priority: item.priority || 'medium',
      created_at: item.created_at,
      created_by_name: item.created_by_name || 'Admin'
    };

    res.json(transformedAnnouncement);
  } catch (error) {
    console.error('GET ANNOUNCEMENT BY ID ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== CREATE ANNOUNCEMENT ==================
const createAnnouncement = async (req, res) => {
  try {
    console.log('Creating announcement with data:', req.body);
    
    const { title_en, title_am, message_en, message_am, priority } = req.body;

    // Validate required fields
    if (!title_en || !message_en) {
      return res.status(400).json({ 
        message: 'English title and message are required' 
      });
    }

    const [result] = await db.query(
      `INSERT INTO announcements 
       (title_en, title_am, content_en, content_am, priority, created_by, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        title_en,
        title_am || '',
        message_en,
        message_am || '',
        priority || 'medium',
        req.user.id
      ]
    );

    // Fetch the created announcement
    const [newAnnouncement] = await db.query(`
      SELECT 
        a.id,
        a.title_en,
        a.title_am,
        a.content_en,
        a.content_am,
        a.priority,
        a.created_at,
        u.name as created_by_name
      FROM announcements a 
      LEFT JOIN users u ON a.created_by = u.id 
      WHERE a.id = ?
    `, [result.insertId]);

    const item = newAnnouncement[0];
    const transformedAnnouncement = {
      id: item.id,
      title_en: item.title_en || '',
      title_am: item.title_am || '',
      message_en: item.content_en || '',
      message_am: item.content_am || '',
      priority: item.priority || 'medium',
      created_at: item.created_at,
      created_by_name: item.created_by_name || 'Admin'
    };

    res.status(201).json(transformedAnnouncement);
  } catch (error) {
    console.error('CREATE ANNOUNCEMENT ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== UPDATE ANNOUNCEMENT ==================
const updateAnnouncement = async (req, res) => {
  try {
    console.log('Updating announcement ID:', req.params.id);
    console.log('Update data:', req.body);
    
    const { title_en, title_am, message_en, message_am, priority } = req.body;

    // Check if announcement exists
    const [existing] = await db.query('SELECT id FROM announcements WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    await db.query(
      `UPDATE announcements 
       SET title_en = ?, title_am = ?, content_en = ?, content_am = ?, priority = ?, updated_at = NOW()
       WHERE id = ?`,
      [
        title_en,
        title_am || '',
        message_en,
        message_am || '',
        priority || 'medium',
        req.params.id
      ]
    );

    // Fetch updated announcement
    const [updated] = await db.query(`
      SELECT 
        a.id,
        a.title_en,
        a.title_am,
        a.content_en,
        a.content_am,
        a.priority,
        a.created_at,
        u.name as created_by_name
      FROM announcements a 
      LEFT JOIN users u ON a.created_by = u.id 
      WHERE a.id = ?
    `, [req.params.id]);

    const item = updated[0];
    const transformedAnnouncement = {
      id: item.id,
      title_en: item.title_en || '',
      title_am: item.title_am || '',
      message_en: item.content_en || '',
      message_am: item.content_am || '',
      priority: item.priority || 'medium',
      created_at: item.created_at,
      created_by_name: item.created_by_name || 'Admin'
    };

    res.json(transformedAnnouncement);
  } catch (error) {
    console.error('UPDATE ANNOUNCEMENT ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== DELETE ANNOUNCEMENT ==================
const deleteAnnouncement = async (req, res) => {
  try {
    console.log('Deleting announcement ID:', req.params.id);
    
    const [result] = await db.query('DELETE FROM announcements WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    console.error('DELETE ANNOUNCEMENT ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { 
  getAnnouncements, 
  getAnnouncementById,
  createAnnouncement, 
  updateAnnouncement, 
  deleteAnnouncement 
};