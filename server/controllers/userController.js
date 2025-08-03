const User = require('../models/userModel');
const Blog = require('../models/blogModel');

// @desc    Get current user profile
// @route   GET /api/users/me
// @access  Private
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Get user's blogs
    const blogs = await Blog.find({ author: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      blogs,
    });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = {
  getCurrentUser,
};