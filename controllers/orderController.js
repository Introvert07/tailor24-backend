const Order = require('../models/Order');
const { ORDER_STATUS } = require('../constants/orderStatuses');

// Screen 15: Create Order (Initial Submission)
exports.createOrder = async (req, res) => {
    try {
        const { 
            city, 
            garmentType, 
            customization, 
            fabric, 
            measurements, 
            address, // New: Extracted from Screen 15 payload
            totalPrice 
        } = req.body;

        const newOrder = new Order({
            userId: req.user.id,
            city,
            garmentType,
            customization,
            fabric,
            measurements,
            address, // Saving the street, pincode, and landmark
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

// Screen 16: Consultant Verification (The Human Layer)
exports.verifyOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { 
            consultantNotes, 
            approvedDesign, 
            updatedAddress, // Optional: in case address is corrected over call
            estimatedDeliveryDate 
        } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        order.status = ORDER_STATUS.VERIFIED;
        order.consultantNotes = consultantNotes;
        
        // Consultant might tweak design or address specs after the consultation call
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

// Screen 17: Track Order (User View)
exports.getMyOrders = async (req, res) => {
    try {
        // Populating fabric details if the user needs to see what they picked
        const orders = await Order.find({ userId: req.user.id })
            .populate('fabric.fabricId', 'name material pricePerMeter')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Internal/Admin: Get Single Order Details
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('userId', 'name email phone')
            .populate('fabric.fabricId');
            
        if (!order) return res.status(404).json({ msg: 'Order not found' });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Internal: Update Status (For moving to Stitching, QC, Delivery)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, note } = req.body;
        
        // Find order and push to timeline in one atomic operation
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { 
                status: status,
                $push: { 
                    timeline: { 
                        status: status, 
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