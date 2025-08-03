const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const fs = require('fs');
const path = require('path');

// Load environment variables
dotenv.config();

// Initialize JSON database
const dbPath = path.join(__dirname, 'db.json');
if (!fs.existsSync(dbPath)) {
  const initialData = { users: [], blogs: [] };
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), 'utf8');
  console.log('JSON database initialized');
}

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());

// JSON-based API routes
app.use('/api', require('./routes/jsonRoutes'));

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to BlogHub API' });
});

// Error middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});