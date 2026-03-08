const express = require('express');
const router = express.Router();
const { 
    createOrder, 
    verifyOrder, 
    getMyOrders,
    getOrderById,       // ✅ was imported in controller but never wired up
    updateOrderStatus 
} = require('../controllers/orderController');

const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// @route   POST /api/orders
// @desc    Submit a new design/order
// @access  Private (Customer)
router.post('/', auth, createOrder);

// @route   GET /api/orders/my-orders
// @desc    Get all orders for the logged-in user
// @access  Private (Customer)
// ⚠️ IMPORTANT: /my-orders MUST be defined BEFORE /:id
// otherwise Express will treat "my-orders" as an :id param
router.get('/my-orders', auth, getMyOrders);

// @route   GET /api/orders/:id
// @desc    Get a single order by ID (customer can only see their own)
// @access  Private (Customer + Admin)
// ✅ THIS WAS THE MISSING ROUTE — caused the 404
router.get('/:id', auth, getOrderById);

// @route   PATCH /api/orders/:orderId/verify
// @desc    Consultant verification layer
// @access  Private (Consultant/Admin only)
router.patch(
    '/:orderId/verify', 
    auth, 
    role('consultant', 'admin'), 
    verifyOrder
);

// @route   PATCH /api/orders/:id/status
// @desc    Internal: Update order status
// @access  Private (Staff/Admin only)
router.patch(
    '/:id/status', 
    auth, 
    role('staff', 'admin'), 
    updateOrderStatus
);

module.exports = router;