const { userMethods, blogMethods } = require('../config/jsonDb');

// @desc    Get current user profile
// @route   GET /api/users/me
// @access  Private
const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = userMethods.getUserById(userId);
    
    // Get user's blogs
    const blogs = blogMethods.getBlogsByUser(userId);
    
    res.json({
      ...user,
      blogs
    });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = {
  getCurrentUser,
};