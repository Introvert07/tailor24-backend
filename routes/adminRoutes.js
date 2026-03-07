const express = require('express');
const router = express.Router();
const { 
    getAdminDashboard, 
    updateOrderStatus, 
    cancelOrder,
    deleteUser,
    getInquiries,           // ← add
  updateInquiryStatus,    // ← add
  deleteInquiry, 
  updateConsultationStatus,
    deleteConsultation
} = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');

/**
 * @desc Middleware to restrict access to Admins or Staff members
 */
const adminOnly = (req, res, next) => {
    // Check if user exists and has the correct role
    if (req.user && (req.user.role === 'admin' || req.user.role === 'staff')) {
        next();
    } else {
        res.status(403).json({ msg: 'Access denied: Admins only' });
    }
};

// @route   GET api/admin/dashboard
// @desc    Fetch statistics, all users, and all orders
// @access  Private (Admin/Staff)
router.get('/dashboard', auth, adminOnly, getAdminDashboard);

// @route   PUT api/admin/order-status
// @desc    Update order to any valid status (Verified, Stitching, etc.)
// @access  Private (Admin/Staff)
router.put('/order-status', auth, adminOnly, updateOrderStatus);

// @route   PUT api/admin/order-cancel
// @desc    Admin power to cancel an order with a reason
// @access  Private (Admin/Staff)
router.put('/order-cancel', auth, adminOnly, cancelOrder);
router.delete('/user/:userId', auth, adminOnly, deleteUser);
router.get('/inquiries',                    auth, adminOnly, getInquiries);
router.put('/inquiry-status',               auth, adminOnly, updateInquiryStatus);
router.delete('/inquiry/:inquiryId',        auth, adminOnly, deleteInquiry);
router.delete('/consultation/:id', auth, adminOnly, deleteConsultation);

module.exports = router;