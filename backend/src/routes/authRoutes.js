const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateBody, protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/signup', 
    validateBody('name', 'email', 'password'),
    authController.signup
);

router.post('/login',
    validateBody('email', 'password'),
    authController.login
);

// Protected routes
router.use(protect); // All routes below this will require authentication

router.get('/profile', 
    authController.getProfile
);

router.put('/profile',
    validateBody('name', 'email'),
    authController.updateProfile
);

router.post('/change-password',
    validateBody('currentPassword', 'newPassword'),
    authController.changePassword
);

router.delete('/delete-account',
    authController.deleteAccount
);

// ✅ Export the router
module.exports = router;
