/*
 * =======================================================================
 * controllers/feedbackController.js: Route Logic
 * =======================================================================
 *
 * This file contains all the business logic for the feedback routes.
 * It interacts with the database and sends the response.
 */

import Feedback from "../models/feedBackmodel.js";

/**
 * @desc    Add a new feedback entry
 * @route   POST /api/feedback
 * @access  Public
 */
export const createFeedback = async (req, res) => {
  try {
    const { name, email, message, rating } = req.body;

    // Backend Validation
    if (!name || !email || !message || !rating) {
      return res.status(400).json({ msg: 'Please provide all fields: name, email, message, and rating.' });
    }
    if (typeof rating !== 'number' || rating < 1 || rating > 5) {
        return res.status(400).json({ msg: 'Rating must be a number between 1 and 5.' });
    }

    // Create a new feedback document
    const newFeedback = new Feedback({
      name,
      email,
      message,
      rating,
    });

    // Save it to the database
    const savedFeedback = await newFeedback.save();

    // Respond with the saved data
    res.status(201).json(savedFeedback);

  } catch (err) {
    // Handle validation errors or other server errors
    if (err.name === 'ValidationError') {
        return res.status(400).json({ msg: err.message });
    }
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

/**
 * @desc    Fetch all feedback entries
 * @route   GET /api/feedback
 * @access  Public
 */
export const getAllFeedback = async (req, res) => {
  try {
    // Fetch all documents from the 'Feedback' collection
    // Sort by `createdAt` in descending order (newest first)
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);

  } catch (err) {
    console.error(err.message);
    res.status(501).json({ msg: 'Server Error' });
  }
};

/**
 * @desc    Get analytics data (total, average, positive, negative)
 * @route   GET /api/feedback/stats
 * @access  Public
 */
export const getFeedbackStats = async (req, res) => {
  try {
    // Use the MongoDB Aggregation Pipeline for efficient calculation
    const stats = await Feedback.aggregate([
      {
        $group: {
          _id: null, // Group all documents together
          total: { $sum: 1 },
          average: { $avg: '$rating' },
          positive: {
            $sum: {
              $cond: [{ $gte: ['$rating', 4] }, 1, 0], // Count if rating is >= 4
            },
          },
          negative: {
            $sum: {
              $cond: [{ $lt: ['$rating', 3] }, 1, 0], // Count if rating is < 3
            },
          },
        },
      },
    ]);

    // If stats array is not empty, return the calculated data
    if (stats.length > 0) {
      const result = {
        total: stats[0].total,
        average: parseFloat(stats[0].average.toFixed(1)), // Format to 1 decimal
        positive: stats[0].positive,
        negative: stats[0].negative,
      };
      res.json(result);
    } else {
      // If there is no data in the collection, return default zero values
      res.json({
        total: 0,
        average: 0,
        positive: 0,
        negative: 0,
      });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};