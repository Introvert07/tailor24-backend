const mongoose = require('mongoose');
const { ORDER_STATUS } = require('../constants/orderStatuses');

const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    city: { type: String, required: true },
    garmentType: { type: String, required: true },

    // Screens 5-8: Customization Selections
    customization: {
        structure: { sleeveType: String, fit: String },
        frontDesign: { neckline: String, image: String },
        backDesign: { depth: String, closure: String },
        sleeveDesign: { style: String }
    },

    // Screens 9-11: Fabric Engine
    fabric: {
        source: { type: String, enum: ['TAILOR24', 'CUSTOMER_PROVIDED'], required: true },
        fabricId: { type: mongoose.Schema.Types.ObjectId, ref: 'Fabric' },
        color: String,
        notes: String,
    },

    // Screens 13-15: Logistics & Address
    address: {
        street: { type: String, required: true },
        landmark: String,
        pincode: { type: String, required: true },
        state: { type: String, default: 'Madhya Pradesh' }
    },

    // ── NEW: Contact number for delivery coordination ──
    phone: {
        type: String,
        required: true,
        trim: true,
    },

    measurements: {
        method: { type: String, enum: ['HOME', 'SHOWROOM', 'SAVED'] },
        fabricHandling: { type: String, enum: ['PICKUP', 'WALK_IN'] },
        appointmentDate: Date
    },

    // Management & Tracking
    status: {
        type: String,
        enum: Object.values(ORDER_STATUS),
        default: ORDER_STATUS.CREATED
    },
    consultantNotes: String,
    timeline: [{
        status: String,
        note: String,
        timestamp: { type: Date, default: Date.now }
    }],
    totalPrice: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);