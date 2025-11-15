import express from 'express';
import {
  createFeedback,
  getAllFeedback,
  getFeedbackStats,
} from '../controllers/feedBackcontroller.js';

const router = express.Router();

// Route for GET /api/feedback (get all) and POST /api/feedback (create one)
router.route('/')
  .get(getAllFeedback)
  .post(createFeedback);

// Route for GET /api/feedback/stats
router.route('/stats')
  .get(getFeedbackStats);

export default router;