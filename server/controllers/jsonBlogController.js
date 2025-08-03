const { blogMethods } = require('../config/jsonDb');

// @desc    Create a new blog
// @route   POST /api/blogs
// @access  Private
const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.id;

    const blog = blogMethods.createBlog({ title, content }, userId);

    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
const getBlogs = async (req, res) => {
  try {
    const blogs = blogMethods.getAllBlogs();
    res.json(blogs);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get a single blog
// @route   GET /api/blogs/:id
// @access  Public
const getBlogById = async (req, res) => {
  try {
    const blog = blogMethods.getBlogById(req.params.id);
    res.json(blog);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// @desc    Update a blog
// @route   PUT /api/blogs/:id
// @access  Private
const updateBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.id;

    const blog = blogMethods.updateBlog(
      req.params.id,
      { title, content },
      userId
    );

    res.json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a blog
// @route   DELETE /api/blogs/:id
// @access  Private
const deleteBlog = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = blogMethods.deleteBlog(req.params.id, userId);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get blogs by user
// @route   GET /api/blogs/user
// @access  Private
const getBlogsByUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const blogs = blogMethods.getBlogsByUser(userId);
    res.json(blogs);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  getBlogsByUser,
};