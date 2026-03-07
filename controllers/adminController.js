const Order = require('../models/Order');
const User = require('../models/User');
const { ORDER_STATUS } = require('../constants/orderStatuses');
const fs = require('fs');
const path = require('path');
const Inquiry = require('../models/Inquiry');
const Consultation = require('../models/Consultation');

// 1. Get Dashboard Stats & All Data
exports.getAdminDashboard = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        const orders = await Order.find()
            .populate('userId', 'name email phone city')
            .sort({ createdAt: -1 });

        // Fetch all consultations
        const consultations = await Consultation.find().sort({ createdAt: -1 });

        const stats = {
            totalOrders: orders.length,
            newOrders: orders.filter(o => o.status === ORDER_STATUS.CREATED).length,
            verified: orders.filter(o => o.status === ORDER_STATUS.VERIFIED).length,
            stitching: orders.filter(o => o.status === ORDER_STATUS.STITCHING).length,
            completed: orders.filter(o => o.status === ORDER_STATUS.COMPLETED).length,
            cancelled: orders.filter(o => o.status === ORDER_STATUS.CANCELLED).length,
            totalUsers: users.length,
            totalConsultations: consultations.length,
            pendingConsultations: consultations.filter(c => c.status === 'pending').length
        };

        // Return everything including consultations
        res.json({ stats, users, orders, consultations });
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

// 4. DELETE USER
exports.deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (user._id.toString() === req.user.id) {
            return res.status(400).json({ message: "You cannot delete your own admin account." });
        }

        if (user.profileImage && user.profileImage !== 'default-avatar.png') {
            const absolutePath = path.join(__dirname, '..', user.profileImage);
            if (fs.existsSync(absolutePath)) {
                fs.unlinkSync(absolutePath);
            }
        }

        await Order.deleteMany({ userId: userId });
        await User.findByIdAndDelete(userId);

        res.json({ success: true, message: 'User and all related orders deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. GET ALL INQUIRIES
exports.getInquiries = async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });
        res.json({ inquiries });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 6. UPDATE INQUIRY STATUS
exports.updateInquiryStatus = async (req, res) => {
    try {
        const { inquiryId, status } = req.body;
        const valid = ['new', 'read', 'replied'];
        if (!valid.includes(status))
            return res.status(400).json({ message: 'Invalid status' });

        const inquiry = await Inquiry.findByIdAndUpdate(
            inquiryId,
            { status },
            { new: true }
        );
        if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });

        res.json({ message: `Inquiry marked as ${status}`, inquiry });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 7. DELETE INQUIRY
exports.deleteInquiry = async (req, res) => {
    try {
        const { inquiryId } = req.params;
        const inquiry = await Inquiry.findByIdAndDelete(inquiryId);
        if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
        res.json({ success: true, message: 'Inquiry deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 8. UPDATE CONSULTATION STATUS (New)
exports.updateConsultationStatus = async (req, res) => {
    try {
        const { id, status } = req.body;
        const valid = ['pending', 'scheduled', 'completed', 'cancelled'];
        if (!valid.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const consultation = await Consultation.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );
        if (!consultation) return res.status(404).json({ message: 'Consultation not found' });

        res.json({ message: `Consultation updated to ${status}`, consultation });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 9. DELETE CONSULTATION (New)
exports.deleteConsultation = async (req, res) => {
    try {
        const { id } = req.params;
        const consultation = await Consultation.findByIdAndDelete(id);
        if (!consultation) return res.status(404).json({ message: 'Consultation not found' });
        res.json({ success: true, message: 'Consultation deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};