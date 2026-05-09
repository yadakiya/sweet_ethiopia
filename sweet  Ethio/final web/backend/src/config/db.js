// src/config/db.js
const mongoose = require('mongoose');

const connectMongoDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI not defined in .env');
    }

    await mongoose.connect(process.env.MONGO_URI); // <-- removed options

    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // stop server if DB connection fails
  }
};

module.exports = connectMongoDB;
