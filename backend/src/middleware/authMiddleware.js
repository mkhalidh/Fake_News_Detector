const jwt = require('jsonwebtoken');
const { promisify } = require('util');
const User = require('../models/userModel');
const AppError = require('../utils/appError');

exports.protect = async (req, res, next) => {
    try {
        // 1) Check if token exists
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return next(new AppError('You are not logged in. Please login to get access.', 401));
        }

        // 2) Verify token
        const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

        // 3) Check if user still exists
        const user = await User.findById(decoded.userId);
        if (!user) {
            return next(new AppError('The user belonging to this token no longer exists.', 401));
        }

        // Grant access to protected route
        req.user = user;
        next();
    } catch (error) {
        next(new AppError('Authentication failed', 401));
    }
};

exports.validateBody = (...allowedFields) => {
    return (req, res, next) => {
        const newObj = {};
        Object.keys(req.body).forEach(el => {
            if (allowedFields.includes(el)) newObj[el] = req.body[el];
        });
        req.body = newObj;
        next();
    };
};

exports.rateLimiter = (maxRequests, timeWindow) => {
    const requests = new Map();
    
    return (req, res, next) => {
        const now = Date.now();
        const windowStart = now - timeWindow;
        const userIP = req.ip;
        
        // Clear old requests
        requests.forEach((timestamp, key) => {
            if (timestamp < windowStart) requests.delete(key);
        });
        
        // Get user's requests in the current window
        const userRequests = Array.from(requests.entries())
            .filter(([key]) => key.startsWith(userIP))
            .filter(([, timestamp]) => timestamp > windowStart)
            .length;
            
        if (userRequests >= maxRequests) {
            return next(new AppError('Too many requests. Please try again later.', 429));
        }
        
        // Add current request
        requests.set(`${userIP}-${now}`, now);
        next();
    };
};