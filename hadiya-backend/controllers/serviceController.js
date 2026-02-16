const db = require('../config/mysql');

// ================== GET ALL SERVICES ==================
const getServices = async (req, res) => {
  try {
    console.log('Fetching all services...');
    
    const [services] = await db.query(`
      SELECT 
        id,
        title_en,
        title_am,
        description_en,
        description_am,
        icon,
        image,
        price,
        duration,
        created_at,
        updated_at
      FROM services 
      ORDER BY created_at DESC
    `);

    console.log(`Found ${services.length} services`);

    // Transform for frontend
    const transformedServices = services.map(item => ({
      id: item.id,
      name_en: item.title_en || 'Untitled',
      name_am: item.title_am || '',
      description_en: item.description_en || 'No description',
      description_am: item.description_am || '',
      icon: item.icon || 'fa-id-card',
      price: item.price ? parseFloat(item.price) : null,
      duration: item.duration,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at
    }));

    res.json(transformedServices);
  } catch (error) {
    console.error('GET SERVICES ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== GET SERVICE BY ID ==================
const getServiceById = async (req, res) => {
  try {
    const [services] = await db.query(`
      SELECT 
        id,
        title_en,
        title_am,
        description_en,
        description_am,
        icon,
        image,
        price,
        duration,
        created_at,
        updated_at
      FROM services 
      WHERE id = ?
    `, [req.params.id]);

    if (services.length === 0) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const item = services[0];
    const transformedService = {
      id: item.id,
      name_en: item.title_en,
      name_am: item.title_am || '',
      description_en: item.description_en,
      description_am: item.description_am || '',
      icon: item.icon || 'fa-id-card',
      price: item.price ? parseFloat(item.price) : null,
      duration: item.duration,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at
    };

    res.json(transformedService);
  } catch (error) {
    console.error('GET SERVICE BY ID ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== CREATE SERVICE ==================
const createService = async (req, res) => {
  try {
    console.log('Creating service with data:', req.body);
    
    const { name_en, name_am, description_en, description_am, icon, price, duration } = req.body;
    
    // Validate required fields
    if (!name_en || !description_en) {
      return res.status(400).json({ 
        message: 'English name and description are required' 
      });
    }

    // Handle image upload
    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    // Insert into database
    const [result] = await db.query(
      `INSERT INTO services (
        title_en, title_am, description_en, description_am, icon, image, price, duration, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        name_en,
        name_am || '',
        description_en,
        description_am || '',
        icon || 'fa-id-card',
        imagePath,
        price || null,
        duration || null
      ]
    );

    // Fetch the created service
    const [newService] = await db.query(`
      SELECT 
        id,
        title_en,
        title_am,
        description_en,
        description_am,
        icon,
        image,
        price,
        duration,
        created_at,
        updated_at
      FROM services 
      WHERE id = ?
    `, [result.insertId]);

    const item = newService[0];
    const transformedService = {
      id: item.id,
      name_en: item.title_en,
      name_am: item.title_am || '',
      description_en: item.description_en,
      description_am: item.description_am || '',
      icon: item.icon || 'fa-id-card',
      price: item.price ? parseFloat(item.price) : null,
      duration: item.duration,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at
    };

    res.status(201).json(transformedService);
  } catch (error) {
    console.error('CREATE SERVICE ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== UPDATE SERVICE ==================
const updateService = async (req, res) => {
  try {
    console.log('Updating service ID:', req.params.id);
    console.log('Update data:', req.body);
    
    const { name_en, name_am, description_en, description_am, icon, price, duration } = req.body;
    
    // Check if service exists
    const [existing] = await db.query('SELECT id FROM services WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Handle image upload
    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    // Build update query dynamically
    let updateQuery = 'UPDATE services SET ';
    const updateValues = [];
    
    if (name_en !== undefined) {
      updateQuery += 'title_en = ?, ';
      updateValues.push(name_en);
    }
    if (name_am !== undefined) {
      updateQuery += 'title_am = ?, ';
      updateValues.push(name_am);
    }
    if (description_en !== undefined) {
      updateQuery += 'description_en = ?, ';
      updateValues.push(description_en);
    }
    if (description_am !== undefined) {
      updateQuery += 'description_am = ?, ';
      updateValues.push(description_am);
    }
    if (icon !== undefined) {
      updateQuery += 'icon = ?, ';
      updateValues.push(icon);
    }
    if (req.file) {
      updateQuery += 'image = ?, ';
      updateValues.push(imagePath);
    }
    if (price !== undefined) {
      updateQuery += 'price = ?, ';
      updateValues.push(price);
    }
    if (duration !== undefined) {
      updateQuery += 'duration = ?, ';
      updateValues.push(duration);
    }
    
    updateQuery += 'updated_at = NOW() WHERE id = ?';
    updateValues.push(req.params.id);
    
    await db.query(updateQuery, updateValues);

    // Fetch updated service
    const [updated] = await db.query(`
      SELECT 
        id,
        title_en,
        title_am,
        description_en,
        description_am,
        icon,
        image,
        price,
        duration,
        created_at,
        updated_at
      FROM services 
      WHERE id = ?
    `, [req.params.id]);

    const item = updated[0];
    const transformedService = {
      id: item.id,
      name_en: item.title_en,
      name_am: item.title_am || '',
      description_en: item.description_en,
      description_am: item.description_am || '',
      icon: item.icon || 'fa-id-card',
      price: item.price ? parseFloat(item.price) : null,
      duration: item.duration,
      imageUrl: item.image ? `http://localhost:5000${item.image}` : null,
      created_at: item.created_at
    };

    res.json(transformedService);
  } catch (error) {
    console.error('UPDATE SERVICE ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ================== DELETE SERVICE ==================
const deleteService = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM services WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('DELETE SERVICE ERROR:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService
};