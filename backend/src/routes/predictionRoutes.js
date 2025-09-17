const express = require('express');
const router = express.Router();
const predictionController = require('../controllers/predictionController');
const { protect, validateBody, rateLimiter } = require('../middleware/authMiddleware');

// Public routes
router.get('/trending', predictionController.getTrendingPredictions);
router.get('/stats/public', predictionController.getPublicStats);

// Protected routes
router.use(protect);

// Create new prediction
router.post('/',
    validateBody('text'),
    rateLimiter(10, 60000), // 10 requests per minute
    predictionController.createPrediction
);

// Get user's predictions
router.get('/stats', predictionController.getUserStats);
router.get('/history', predictionController.getUserPredictions);

// Get specific prediction
router.get('/:id', predictionController.getPrediction);

// Delete prediction
router.delete('/:id', predictionController.deletePrediction);

module.exports = router;