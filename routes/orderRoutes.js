const express = require('express');
const router = express.Router();
const { 
    createOrder, 
    verifyOrder, 
    getMyOrders, 
    updateOrderStatus 
} = require('../controllers/orderController');

// Middleware
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// @route   POST api/orders
// @desc    Submit a new design/order
// @access  Private (Customer) - Screen 15
router.post('/', auth, createOrder);

// @route   GET api/orders/my-orders
// @desc    Get all orders for the logged-in user (Tracking Dashboard)
// @access  Private (Customer) - Screen 17
router.get('/my-orders', auth, getMyOrders);

// @route   PATCH api/orders/:orderId/verify
// @desc    The Human Verification Layer (Consultant approves design)
// @access  Private (Consultant/Admin only) - Screen 16
router.patch(
    '/:orderId/verify', 
    auth, 
    role('consultant', 'admin'), 
    verifyOrder
);

// @route   PATCH api/orders/:id/status
// @desc    Internal: Update status (e.g., to 'STITCHING' or 'READY')
// @access  Private (Staff/Admin only) - Internal Dashboard
router.patch(
    '/:id/status', 
    auth, 
    role('staff', 'admin'), 
    updateOrderStatus
);

module.exports = router;