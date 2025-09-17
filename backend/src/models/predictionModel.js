const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    text: {
        type: String,
        required: [true, 'Text content is required'],
        trim: true
    },
    result: {
        type: String,
        required: [true, 'Prediction result is required'],
        enum: ['Real News', 'Fake News']
    },
    confidence: {
        type: Number,
        min: 0,
        max: 100
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for faster queries on userId and createdAt
predictionSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Prediction', predictionSchema);