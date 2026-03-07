const express = require('express');
const router = express.Router();
const { bookConsultation } = require('../controllers/consultationController');

// @route   POST api/consultation/book
// @desc    Book a home measurement & consultation
// @access  Public (or Private depending on your auth setup)
router.post('/book', bookConsultation);

module.exports = router;