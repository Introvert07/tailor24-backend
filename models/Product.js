const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true }, // e.g., "Designer Blouse"
    category: { type: String, required: true }, // e.g., "Womenswear"
    basePrice: { type: Number, required: true },
    image: { type: String }, // URL for garment tile
    isActive: { type: Boolean, default: true },
    // Options available for this specific product
    customizationOptions: {
        necklines: [String],
        sleeves: [String],
        backs: [String]
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);