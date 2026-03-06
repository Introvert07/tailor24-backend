const Order = require('../models/Order');
const User = require('../models/User');
const { ORDER_STATUS } = require('../constants/orderStatuses');
const fs = require('fs');
const path = require('path');

// 1. Get Dashboard Stats & All Data
exports.getAdminDashboard = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        
        const orders = await Order.find()
            .populate('userId', 'name email phone city')
            .sort({ createdAt: -1 });
        
        const stats = {
            totalOrders: orders.length,
            newOrders: orders.filter(o => o.status === ORDER_STATUS.CREATED).length,
            verified: orders.filter(o => o.status === ORDER_STATUS.VERIFIED).length,
            stitching: orders.filter(o => o.status === ORDER_STATUS.STITCHING).length,
            completed: orders.filter(o => o.status === ORDER_STATUS.COMPLETED).length,
            cancelled: orders.filter(o => o.status === ORDER_STATUS.CANCELLED).length,
            totalUsers: users.length
        };

        res.json({ stats, users, orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Update Order Status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status, note } = req.body;
        const validStatuses = Object.values(ORDER_STATUS);
        
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status type' });
        }

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = status;
        order.timeline.push({
            status: status,
            note: note || `Order updated to ${status}`
        });

        await order.save();
        res.json({ message: `Order status updated to ${status}`, order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Cancel Order
exports.cancelOrder = async (req, res) => {
    try {
        const { orderId, reason } = req.body;
        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = ORDER_STATUS.CANCELLED;
        order.consultantNotes = reason || 'Cancelled by admin';
        order.timeline.push({
            status: ORDER_STATUS.CANCELLED,
            note: reason || 'Order cancelled by Admin/Consultant.'
        });

        await order.save();
        res.json({ message: 'Order cancelled successfully', order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. DELETE USER (NEW ADMIN POWER)
exports.deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Security: Prevent Admin from deleting themselves accidentally
        if (user._id.toString() === req.user.id) {
            return res.status(400).json({ message: "You cannot delete your own admin account." });
        }

        // Remove Profile Image from Server if it exists
        if (user.profileImage && user.profileImage !== 'default-avatar.png') {
            const absolutePath = path.join(__dirname, '..', user.profileImage);
            if (fs.existsSync(absolutePath)) {
                fs.unlinkSync(absolutePath);
            }
        }

        // Delete all orders associated with this user
        await Order.deleteMany({ userId: userId });

        // Delete the user account
        await User.findByIdAndDelete(userId);

        res.json({ success: true, message: 'User and all related orders deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};