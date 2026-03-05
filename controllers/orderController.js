const Order = require('../models/Order');
const { ORDER_STATUS } = require('../constants/orderStatuses');

// Screen 15: Create Order (Initial Submission)
exports.createOrder = async (req, res) => {
    try {
        // req.body contains the full customization JSON constructed on frontend
        const newOrder = new Order({
            userId: req.user.id,
            city: req.body.city,
            garmentType: req.body.garmentType,
            customization: req.body.customization, // Nested Object: { structure, front, back, sleeve }
            fabric: req.body.fabric,
            measurements: req.body.measurements,
            status: ORDER_STATUS.CREATED,
            timeline: [{ status: ORDER_STATUS.CREATED, note: 'Order placed by customer' }]
        });

        const order = await newOrder.save();
        res.status(201).json({ success: true, orderId: order._id, message: 'Order created, awaiting verification' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Screen 16: Consultant Verification (The Human Layer)
exports.verifyOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { consultantNotes, approvedDesign, estimatedDeliveryDate } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        order.status = ORDER_STATUS.VERIFIED;
        order.consultantNotes = consultantNotes;
        // Consultant might tweak design specs after call
        if (approvedDesign) order.customization = approvedDesign; 
        
        order.timeline.push({ 
            status: ORDER_STATUS.VERIFIED, 
            note: 'Consultant verified details with customer',
            timestamp: new Date()
        });

        await order.save();
        res.json({ success: true, order });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Screen 17: Track Order (User View)
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Internal: Update Status (For moving to Stitching, QC, Delivery)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, note } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { 
                status: status,
                $push: { timeline: { status: status, note: note || '', timestamp: new Date() } }
            },
            { new: true }
        );
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};