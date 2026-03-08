const Order = require('../models/Order');
const { ORDER_STATUS } = require('../constants/orderStatuses');

// Screen 15: Create Order
exports.createOrder = async (req, res) => {
    try {
        const { 
            city, 
            garmentType, 
            customization, 
            fabric, 
            measurements, 
            address,
            phone,
            totalPrice 
        } = req.body;

        const newOrder = new Order({
            userId: req.user.id,
            city,
            garmentType,
            customization,
            fabric,
            measurements,
            address,
            phone,
            totalPrice,
            status: ORDER_STATUS.CREATED,
            timeline: [{ 
                status: ORDER_STATUS.CREATED, 
                note: 'Order placed by customer' 
            }]
        });

        const order = await newOrder.save();
        res.status(201).json({ 
            success: true, 
            orderId: order._id, 
            message: 'Order created, awaiting verification' 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Screen 16: Consultant Verification
exports.verifyOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { consultantNotes, approvedDesign, updatedAddress, estimatedDeliveryDate } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        order.status = ORDER_STATUS.VERIFIED;
        order.consultantNotes = consultantNotes;
        if (approvedDesign) order.customization = approvedDesign; 
        if (updatedAddress) order.address = updatedAddress; 
        
        order.timeline.push({ 
            status: ORDER_STATUS.VERIFIED, 
            note: 'Consultant verified details and address with customer',
            timestamp: new Date()
        });

        await order.save();
        res.json({ success: true, order });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Screen 17: Get All My Orders
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id })
            .populate('fabric.fabricId', 'name material pricePerMeter')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ FIXED: Get Single Order — with ownership check so customers
// can only view their own orders (not any order by ID)
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('userId', 'name email phone')
            .populate('fabric.fabricId');
            
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        // Security: customers can only see their own orders
        // Admins/consultants can see all
        const isOwner = order.userId._id.toString() === req.user.id;
        const isStaff = ['admin', 'consultant', 'staff'].includes(req.user.role);

        if (!isOwner && !isStaff) {
            return res.status(403).json({ msg: 'Access denied' });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Internal: Update Status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, note } = req.body;
        
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { 
                status,
                $push: { 
                    timeline: { 
                        status, 
                        note: note || `Order moved to ${status}`, 
                        timestamp: new Date() 
                    } 
                }
            },
            { new: true }
        );

        if (!order) return res.status(404).json({ msg: 'Order not found' });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};