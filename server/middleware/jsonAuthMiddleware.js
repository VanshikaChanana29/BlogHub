const jwt = require('jsonwebtoken');
const { userMethods } = require('../config/jsonDb');

const protect = (req, res, next) => {
  let token;

  // Check for token in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'bloghub_jwt_secret_key'
      );

      // Get user from token
      try {
        req.user = userMethods.getUserById(decoded.id);
        req.user.id = decoded.id; // Add id for easier access
        next();
      } catch (error) {
        res.status(401).json({ message: 'Not authorized, user not found' });
      }
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };