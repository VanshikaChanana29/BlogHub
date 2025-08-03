const express = require('express');
const router = express.Router();
const { getCurrentUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Get current user profile
router.get('/me', protect, getCurrentUser);

module.exports = router;