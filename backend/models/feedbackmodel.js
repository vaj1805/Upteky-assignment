import mongoose from 'mongoose';

// This defines the structure of the documents in your 'feedbacks' collection
const feedbackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      trim: true,
      lowercase: true,
      // Simple email regex validation
      match: [/\S+@\S+\.\S+/, 'Email is invalid.'],
    },
    message: {
      type: String,
      required: [true, 'Message is required.'],
      trim: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required.'],
      min: 1,
      max: 5,
    },
  },
  {
    // Automatically adds `createdAt` and `updatedAt` fields
    timestamps: true,
  }
);

// Create and export the model
const Feedback = mongoose.model('Feedback', feedbackSchema);
export default Feedback;