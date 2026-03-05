const Showroom = require('../models/Showroom');
const Order = require('../models/Order');
const User = require('../models/User'); // To create temp users for walk-ins
const bcrypt = require('bcryptjs');

// Screen 2: Get nearby showrooms based on City
exports.getShowrooms = async (req, res) => {
    try {
        const { city } = req.query;
        const query = city ? { city } : {};
        const showrooms = await Showroom.find(query);
        res.json(showrooms);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Screen 21: Walk-in Customer Order (Staff Internal Tool)
exports.createWalkInOrder = async (req, res) => {
    try {
        const { customerPhone, customerName, orderDetails, showroomId } = req.body;

        // 1. Find or Create User
        let user = await User.findOne({ phone: customerPhone });
        if (!user) {
            // Create a "Guest" account for them so they can track via App/SMS later
            user = new User({
                name: customerName,
                phone: customerPhone,
                email: `${customerPhone}@tailor24.guest`, // Placeholder
                password: await bcrypt.hash('tailor24temp', 10), // Temp password
                role: 'user'
            });
            await user.save();
        }

        // 2. Create Order
        const newOrder = new Order({
            userId: user._id,
            city: req.body.city || 'Showroom',
            garmentType: orderDetails.garmentType,
            customization: orderDetails.customization,
            fabric: orderDetails.fabric,
            measurements: { method: 'SHOWROOM', data: orderDetails.measurements },
            status: 'ORDER_VERIFIED', // Walk-ins are verified instantly by staff
            timeline: [{ status: 'ORDER_VERIFIED', note: `Walk-in at Showroom ${showroomId}` }]
        });

        await newOrder.save();

        res.status(201).json({ 
            success: true, 
            message: 'Walk-in order created', 
            orderId: newOrder._id,
            userCreated: user.isNew 
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};