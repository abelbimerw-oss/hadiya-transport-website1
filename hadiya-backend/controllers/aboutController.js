const db = require('../config/mysql');
const fs = require('fs');
const path = require('path');

// ================== GET ABOUT ==================
const getAbout = async (req, res) => {
  try {
    const [about] = await db.query('SELECT * FROM about LIMIT 1');
    
    if (about.length === 0) {
      return res.status(404).json({ message: 'About information not found' });
    }

    const item = about[0];
    const transformedAbout = {
      id: item.id,
      title_en: item.title_en,
      title_am: item.title_am,
      content_en: item.content_en,
      content_am: item.content_am,
      mission_en: item.mission_en,
      mission_am: item.mission_am,
      vision_en: item.vision_en,
      vision_am: item.vision_am,
      history_en: item.history_en,
      history_am: item.history_am,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null
    };

    res.json(transformedAbout);
  } catch (error) {
    console.error('GET ABOUT ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== UPDATE ABOUT ==================
const updateAbout = async (req, res) => {
  try {
    const { title_en, title_am, content_en, content_am, mission_en, mission_am, vision_en, vision_am, history_en, history_am } = req.body;
    
    // Handle image upload
    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
      
      // Delete old image
      const [old] = await db.query('SELECT image FROM about LIMIT 1');
      if (old.length > 0 && old[0].image) {
        const oldImagePath = path.join(__dirname, '..', old[0].image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
    }

    await db.query(
      `UPDATE about SET 
       title_en = ?, title_am = ?, content_en = ?, content_am = ?,
       mission_en = ?, mission_am = ?, vision_en = ?, vision_am = ?,
       history_en = ?, history_am = ?, image = COALESCE(?, image),
       updated_by = ?
       WHERE id = 1`,
      [title_en, title_am, content_en, content_am, mission_en, mission_am, 
       vision_en, vision_am, history_en, history_am, imagePath, req.user.id]
    );

    const [updated] = await db.query('SELECT * FROM about LIMIT 1');
    const item = updated[0];
    
    res.json({
      id: item.id,
      title_en: item.title_en,
      title_am: item.title_am,
      content_en: item.content_en,
      content_am: item.content_am,
      mission_en: item.mission_en,
      mission_am: item.mission_am,
      vision_en: item.vision_en,
      vision_am: item.vision_am,
      history_en: item.history_en,
      history_am: item.history_am,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null
    });
  } catch (error) {
    console.error('UPDATE ABOUT ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAbout, updateAbout };