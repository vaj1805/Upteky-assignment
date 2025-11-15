import mongoose from 'mongoose';

const connectDB = async (mongoURI) => {
  try {
    const conn = await mongoose.connect(mongoURI, {
      // Mongoose 6+ has these on by default, but good to know
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log(`MongoDB connection successful: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Rethrow the error to be caught by the server.js starter function
    throw error;
  }
};

export default connectDB;