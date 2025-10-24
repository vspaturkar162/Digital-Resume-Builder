// backend/server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// DB connect
const dbUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/resume-db';
mongoose.connect(dbUri)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error', err));

// request logger
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.url);
  next();
});

// mount API routes
app.use('/auth', require('./routes/auth'));
app.use('/resumes', require('./routes/resumes'));

// serve frontend build (adjust folder name if needed)
const buildPath = path.join(__dirname, '../resume-frontend-fresh/build');
app.use(express.static(buildPath));

// Regex catch-all (use a RegExp, not a string pattern)
// This avoids path-to-regexp parsing issues in newer Express/path-to-regexp versions
app.get(/.*/, (req, res) => {
  // If index.html doesn't exist, respond with a helpful message
  const indexFile = path.join(buildPath, 'index.html');
  res.sendFile(indexFile, err => {
    if (err) {
      console.error('Failed to send index.html:', err);
      res.status(404).send('Frontend build not found. Run the frontend build or start the dev server.');
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));