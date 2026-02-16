const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { getAbout, updateAbout } = require('../controllers/aboutController');

router.get('/', getAbout);
router.put('/', protect, admin, upload.single('image'), updateAbout);

module.exports = router;