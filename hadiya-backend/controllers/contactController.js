const db = require('../config/mysql');

// ================== GET CONTACT INFO ==================
const getContact = async (req, res) => {
  try {
    const [contact] = await db.query('SELECT * FROM contact LIMIT 1');
    
    if (contact.length === 0) {
      return res.status(404).json({ message: 'Contact information not found' });
    }

    const item = contact[0];
    res.json({
      id: item.id,
      address_en: item.address_en,
      address_am: item.address_am,
      phone: item.phone,
      phone2: item.phone2,
      email: item.email,
      email2: item.email2,
      working_hours_en: item.working_hours_en,
      working_hours_am: item.working_hours_am,
      map_url: item.map_url,
      facebook: item.facebook,
      twitter: item.twitter,
      telegram: item.telegram,
      youtube: item.youtube
    });
  } catch (error) {
    console.error('GET CONTACT ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== UPDATE CONTACT INFO ==================
const updateContact = async (req, res) => {
  try {
    const { address_en, address_am, phone, phone2, email, email2, working_hours_en, working_hours_am, map_url, facebook, twitter, telegram, youtube } = req.body;

    await db.query(
      `UPDATE contact SET 
       address_en = ?, address_am = ?, phone = ?, phone2 = ?,
       email = ?, email2 = ?, working_hours_en = ?, working_hours_am = ?,
       map_url = ?, facebook = ?, twitter = ?, telegram = ?, youtube = ?
       WHERE id = 1`,
      [address_en, address_am, phone, phone2, email, email2, working_hours_en, working_hours_am, 
       map_url, facebook, twitter, telegram, youtube]
    );

    const [updated] = await db.query('SELECT * FROM contact LIMIT 1');
    const item = updated[0];

    res.json({
      id: item.id,
      address_en: item.address_en,
      address_am: item.address_am,
      phone: item.phone,
      phone2: item.phone2,
      email: item.email,
      email2: item.email2,
      working_hours_en: item.working_hours_en,
      working_hours_am: item.working_hours_am,
      map_url: item.map_url,
      facebook: item.facebook,
      twitter: item.twitter,
      telegram: item.telegram,
      youtube: item.youtube
    });
  } catch (error) {
    console.error('UPDATE CONTACT ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== SUBMIT CONTACT MESSAGE ==================
const submitMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Name, email, subject and message are required' });
    }

    await db.query(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, subject, message]
    );

    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('SUBMIT MESSAGE ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== GET ALL MESSAGES (Admin only) ==================
const getMessages = async (req, res) => {
  try {
    const [messages] = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    res.json(messages);
  } catch (error) {
    console.error('GET MESSAGES ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== MARK MESSAGE AS READ ==================
const markAsRead = async (req, res) => {
  try {
    await db.query('UPDATE contact_messages SET is_read = TRUE WHERE id = ?', [req.params.id]);
    res.json({ message: 'Message marked as read' });
  } catch (error) {
    console.error('MARK AS READ ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

// ================== DELETE MESSAGE ==================
const deleteMessage = async (req, res) => {
  try {
    await db.query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('DELETE MESSAGE ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getContact,
  updateContact,
  submitMessage,
  getMessages,
  markAsRead,
  deleteMessage
};