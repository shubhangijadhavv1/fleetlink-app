const mongoose = require('mongoose');


const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error('MONGO_URI not defined in environment variables');
      process.exit(1);
    }
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (error instanceof Error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
    } else {
        console.error('An unknown error occurred while connecting to MongoDB');
    }
    process.exit(1);
  }
};

module.exports = connectDB;
