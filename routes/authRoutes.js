const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfile } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware'); // <-- You'll need to create this

// @route   POST api/auth/register
// @desc    Register a new user
router.post('/register', register);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
router.post('/login', login);

// @route   GET api/auth/me
// @desc    Get current logged-in user's profile
router.get('/me', auth, getMe);

// @route   PUT api/auth/profile
// @desc    Update user profile details & upload image
// @access  Private
// 'profileImage' is the key the frontend must use in FormData
router.put('/profile', auth, upload.single('profileImage'), updateProfile);

module.exports = router;