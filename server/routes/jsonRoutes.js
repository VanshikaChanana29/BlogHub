const express = require('express');
const router = express.Router();
const { registerUser, loginUser, logoutUser } = require('../controllers/jsonAuthController');
const { createBlog, getBlogs, getBlogById, updateBlog, deleteBlog, getBlogsByUser } = require('../controllers/jsonBlogController');
const { getCurrentUser } = require('../controllers/jsonUserController');
const { protect } = require('../middleware/jsonAuthMiddleware');

// Auth routes
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.post('/auth/logout', logoutUser);

// Blog routes
router.route('/blogs')
  .get(getBlogs)
  .post(protect, createBlog);

router.route('/blogs/:id')
  .get(getBlogById)
  .put(protect, updateBlog)
  .delete(protect, deleteBlog);

router.get('/blogs/user', protect, getBlogsByUser);

// User routes
router.get('/users/me', protect, getCurrentUser);

module.exports = router;