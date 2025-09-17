const Prediction = require('../models/predictionModel');
const AppError = require('../utils/appError');
const { catchAsync } = require('../utils/utils');
const axios = require('axios');

// ML API configuration
const ML_API_URL = process.env.ML_API_URL || 'http://localhost:8000';

exports.createPrediction = catchAsync(async (req, res, next) => {
    const { text } = req.body;

    if (!text) return next(new AppError('Please provide text to analyze', 400));

    try {
        const modelResponse = await axios.post(`${ML_API_URL}/predict`, { text });

        if (!modelResponse.data.success) {
            return next(new AppError('Failed to get prediction from ML model', 500));
        }

        // Save prediction to MongoDB
        const prediction = await Prediction.create({
            userId: req.user._id,
            text,
            result: modelResponse.data.prediction,
            confidence: modelResponse.data.confidence
        });

        res.status(201).json({
            status: 'success',
            data: { prediction }
        });
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            return next(new AppError('ML service is not available. Try again later.', 503));
        }
        return next(new AppError(error.message || 'Error processing prediction', 500));
    }
});


exports.getUserStats = catchAsync(async (req, res, next) => {
    // Get user's predictions statistics
    const [stats] = await Prediction.aggregate([
        {
            $match: { userId: req.user._id }
        },
        {
            $group: {
                _id: null,
                totalPredictions: { $sum: 1 },
                realCount: {
                    $sum: {
                        $cond: [{ $eq: ['$result', 'Real News'] }, 1, 0]
                    }
                },
                fakeCount: {
                    $sum: {
                        $cond: [{ $eq: ['$result', 'Fake News'] }, 1, 0]
                    }
                }
            }
        }
    ]);

    // Get recent predictions (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentPredictions = await Prediction.find({
        userId: req.user._id,
        createdAt: { $gte: sevenDaysAgo }
    })
    .sort({ createdAt: 1 })
    .select('result createdAt -_id');

    const timelineData = recentPredictions.map(p => ({
        date: p.createdAt.toISOString().split('T')[0],
        result: p.result
    }));

    res.status(200).json({
        status: 'success',
        data: {
            stats: stats || { totalPredictions: 0, realCount: 0, fakeCount: 0 },
            timelineData
        }
    });
});

exports.getUserPredictions = catchAsync(async (req, res, next) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const predictions = await Prediction.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    const total = await Prediction.countDocuments({ userId: req.user._id });

    res.status(200).json({
        status: 'success',
        data: {
            predictions,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        }
    });
});


// Get trending predictions (public)
exports.getTrendingPredictions = catchAsync(async (req, res, next) => {
    const trending = await Prediction.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .select('text result confidence createdAt -_id');

    res.status(200).json({
        status: 'success',
        data: { trending }
    });
});

// Get public stats
exports.getPublicStats = catchAsync(async (req, res, next) => {
    const [stats] = await Prediction.aggregate([
        {
            $group: {
                _id: null,
                totalPredictions: { $sum: 1 },
                realCount: { $sum: { $cond: [{ $eq: ['$result', 'Real News'] }, 1, 0] } },
                fakeCount: { $sum: { $cond: [{ $eq: ['$result', 'Fake News'] }, 1, 0] } }
            }
        }
    ]);

    res.status(200).json({
        status: 'success',
        data: {
            stats: stats || { totalPredictions: 0, realCount: 0, fakeCount: 0 }
        }
    });
});



exports.getPrediction = catchAsync(async (req, res, next) => {
    const prediction = await Prediction.findById(req.params.id);
    if (!prediction) return next(new AppError('Prediction not found', 404));
    res.status(200).json({ status: 'success', data: { prediction } });
});

exports.deletePrediction = catchAsync(async (req, res, next) => {
    const prediction = await Prediction.findByIdAndDelete(req.params.id);
    if (!prediction) return next(new AppError('Prediction not found', 404));
    res.status(204).json({ status: 'success', data: null });
});
