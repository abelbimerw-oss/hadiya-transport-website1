const db = require('../config/mysql');
const fs = require('fs');
const path = require('path');

// ================== GET ALL LEADERS ==================
const getLeaders = async (req, res) => {
  try {
    const [leaders] = await db.query(
      'SELECT * FROM leadership WHERE is_active = TRUE ORDER BY order_number ASC'
    );

    const transformedLeaders = leaders.map(item => ({
      id: item.id,
      name_en: item.name_en,
      name_am: item.name_am,
      position_en: item.position_en,
      position_am: item.position_am,
      bio_en: item.bio_en,
      bio_am: item.bio_am,
      email: item.email,
      phone: item.phone,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      order_number: item.order_number
    }));

    res.json(transformedLeaders);
  } catch (error) {
    console.error('GET LEADERS ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== GET LEADER BY ID ==================
const getLeaderById = async (req, res) => {
  try {
    const [leaders] = await db.query('SELECT * FROM leadership WHERE id = ?', [req.params.id]);
    
    if (leaders.length === 0) {
      return res.status(404).json({ message: 'Leader not found' });
    }

    const item = leaders[0];
    res.json({
      id: item.id,
      name_en: item.name_en,
      name_am: item.name_am,
      position_en: item.position_en,
      position_am: item.position_am,
      bio_en: item.bio_en,
      bio_am: item.bio_am,
      email: item.email,
      phone: item.phone,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      order_number: item.order_number,
      is_active: item.is_active
    });
  } catch (error) {
    console.error('GET LEADER BY ID ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== CREATE LEADER ==================
const createLeader = async (req, res) => {
  try {
    const { name_en, name_am, position_en, position_am, bio_en, bio_am, email, phone, order_number } = req.body;
    
    if (!name_en || !position_en) {
      return res.status(400).json({ message: 'Name and position are required' });
    }

    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const [result] = await db.query(
      `INSERT INTO leadership (name_en, name_am, position_en, position_am, bio_en, bio_am, email, phone, image, order_number)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name_en, name_am || '', position_en, position_am || '', bio_en || '', bio_am || '', email || null, phone || null, imagePath, order_number || 0]
    );

    const [newLeader] = await db.query('SELECT * FROM leadership WHERE id = ?', [result.insertId]);
    const item = newLeader[0];

    res.status(201).json({
      id: item.id,
      name_en: item.name_en,
      name_am: item.name_am,
      position_en: item.position_en,
      position_am: item.position_am,
      bio_en: item.bio_en,
      bio_am: item.bio_am,
      email: item.email,
      phone: item.phone,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      order_number: item.order_number
    });
  } catch (error) {
    console.error('CREATE LEADER ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== UPDATE LEADER ==================
const updateLeader = async (req, res) => {
  try {
    const { name_en, name_am, position_en, position_am, bio_en, bio_am, email, phone, order_number, is_active } = req.body;
    
    const [existing] = await db.query('SELECT image FROM leadership WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Leader not found' });
    }

    let imagePath = existing[0].image;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
      
      if (existing[0].image) {
        const oldImagePath = path.join(__dirname, '..', existing[0].image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
    }

    await db.query(
      `UPDATE leadership SET 
       name_en = ?, name_am = ?, position_en = ?, position_am = ?,
       bio_en = ?, bio_am = ?, email = ?, phone = ?, 
       image = ?, order_number = ?, is_active = ?
       WHERE id = ?`,
      [name_en, name_am, position_en, position_am, bio_en, bio_am, email, phone, 
       imagePath, order_number, is_active, req.params.id]
    );

    const [updated] = await db.query('SELECT * FROM leadership WHERE id = ?', [req.params.id]);
    const item = updated[0];

    res.json({
      id: item.id,
      name_en: item.name_en,
      name_am: item.name_am,
      position_en: item.position_en,
      position_am: item.position_am,
      bio_en: item.bio_en,
      bio_am: item.bio_am,
      email: item.email,
      phone: item.phone,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      order_number: item.order_number,
      is_active: item.is_active
    });
  } catch (error) {
    console.error('UPDATE LEADER ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== DELETE LEADER ==================
const deleteLeader = async (req, res) => {
  try {
    const [leader] = await db.query('SELECT image FROM leadership WHERE id = ?', [req.params.id]);
    
    if (leader.length > 0 && leader[0].image) {
      const imagePath = path.join(__dirname, '..', leader[0].image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    const [result] = await db.query('DELETE FROM leadership WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Leader not found' });
    }

    res.json({ message: 'Leader deleted successfully' });
  } catch (error) {
    console.error('DELETE LEADER ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getLeaders,
  getLeaderById,
  createLeader,
  updateLeader,
  deleteLeader
};