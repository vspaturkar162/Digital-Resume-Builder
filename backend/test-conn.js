require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
  try {
    console.log('Attempting to connect to:', process.env.MONGODB_URI.replace(/:.+@/, ':*****@'));
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected OK');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Connect failed', err.message || err);
  }
  process.exit();
})();