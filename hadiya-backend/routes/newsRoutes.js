const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
    getNews,
    getNewsById,
    createNews,
    updateNews,
    deleteNews
} = require('../controllers/newsController');

router.route('/')
    .get(getNews)
    .post(protect, admin, upload.single('image'), createNews);

router.route('/:id')
    .get(getNewsById)
    .put(protect, admin, upload.single('image'), updateNews)
    .delete(protect, admin, deleteNews);

module.exports = router;