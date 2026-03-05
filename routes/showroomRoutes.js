const express = require('express');
const router = express.Router();
const { getShowrooms, createWalkInOrder } = require('../controllers/showroomController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.get('/', getShowrooms);
// Only staff can create walk-in orders
router.post('/walk-in', auth, role('staff', 'admin'), createWalkInOrder);

module.exports = router;