const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
  getLeaders,
  getLeaderById,
  createLeader,
  updateLeader,
  deleteLeader
} = require('../controllers/leadershipController');

router.get('/', getLeaders);
router.get('/:id', getLeaderById);
router.post('/', protect, admin, upload.single('image'), createLeader);
router.put('/:id', protect, admin, upload.single('image'), updateLeader);
router.delete('/:id', protect, admin, deleteLeader);

module.exports = router;