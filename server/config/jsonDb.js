const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const dbPath = path.join(__dirname, '../db.json');

// Initialize database if it doesn't exist
const initDb = () => {
  if (!fs.existsSync(dbPath)) {
    const initialData = { users: [], blogs: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), 'utf8');
    console.log('JSON database initialized');
  }
};

// Helper function to read the database
const readDb = () => {
  try {
    initDb();
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return { users: [], blogs: [] };
  }
};

// Helper function to write to the database
const writeDb = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to database:', error);
    return false;
  }
};

// Generate a unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// User methods
const userMethods = {
  // Register a new user
  registerUser: async (userData) => {
    const db = readDb();
    
    // Check if user exists
    const userExists = db.users.find(user => user.email === userData.email);
    if (userExists) {
      throw new Error('User already exists');
    }
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    
    // Create user
    const user = {
      _id: generateId(),
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    db.users.push(user);
    writeDb(db);
    
    // Generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'bloghub_jwt_secret_key',
      { expiresIn: '30d' }
    );
    
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      token
    };
  },
  
  // Login user
  loginUser: async (email, password) => {
    const db = readDb();
    
    // Find user
    const user = db.users.find(user => user.email === email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }
    
    // Generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'bloghub_jwt_secret_key',
      { expiresIn: '30d' }
    );
    
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      token
    };
  },
  
  // Get user by ID
  getUserById: (userId) => {
    const db = readDb();
    const user = db.users.find(user => user._id === userId);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    return {
      _id: user._id,
      name: user.name,
      email: user.email
    };
  }
};

// Blog methods
const blogMethods = {
  // Create a blog
  createBlog: (blogData, userId) => {
    const db = readDb();
    
    // Check if user exists
    const userExists = db.users.find(user => user._id === userId);
    if (!userExists) {
      throw new Error('User not found');
    }
    
    // Create blog
    const blog = {
      _id: generateId(),
      user: userId,
      title: blogData.title,
      content: blogData.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    db.blogs.push(blog);
    writeDb(db);
    
    return blog;
  },
  
  // Get all blogs
  getAllBlogs: () => {
    const db = readDb();
    return db.blogs;
  },
  
  // Get blogs by user
  getBlogsByUser: (userId) => {
    const db = readDb();
    return db.blogs.filter(blog => blog.user === userId);
  },
  
  // Get blog by ID
  getBlogById: (id) => {
    const db = readDb();
    const blog = db.blogs.find(blog => blog._id === id);
    
    if (!blog) {
      throw new Error('Blog not found');
    }
    
    return blog;
  },
  
  // Update blog
  updateBlog: (id, blogData, userId) => {
    const db = readDb();
    const index = db.blogs.findIndex(
      blog => blog._id === id && blog.user === userId
    );
    
    if (index === -1) {
      throw new Error('Blog not found or not authorized');
    }
    
    // Update blog
    db.blogs[index] = {
      ...db.blogs[index],
      ...blogData,
      updatedAt: new Date().toISOString()
    };
    
    writeDb(db);
    return db.blogs[index];
  },
  
  // Delete blog
  deleteBlog: (id, userId) => {
    const db = readDb();
    const index = db.blogs.findIndex(
      blog => blog._id === id && blog.user === userId
    );
    
    if (index === -1) {
      throw new Error('Blog not found or not authorized');
    }
    
    db.blogs.splice(index, 1);
    writeDb(db);
    
    return { message: 'Blog removed' };
  }
};

// Initialize the database
initDb();

module.exports = {
  userMethods,
  blogMethods
};