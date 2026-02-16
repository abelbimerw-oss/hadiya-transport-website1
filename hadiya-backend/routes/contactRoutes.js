const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getContact,
  updateContact,
  submitMessage,
  getMessages,
  markAsRead,
  deleteMessage
} = require('../controllers/contactController');

// Public routes
router.get('/', getContact);
router.post('/message', submitMessage);

// Admin routes
router.put('/', protect, admin, updateContact);
router.get('/messages', protect, admin, getMessages);
router.put('/messages/:id/read', protect, admin, markAsRead);
router.delete('/messages/:id', protect, admin, deleteMessage);

module.exports = router;