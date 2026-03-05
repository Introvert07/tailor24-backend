const mongoose = require('mongoose');

const FabricSchema = new mongoose.Schema({
    name: { type: String, required: true }, // e.g., "Pure Silk"
    type: { type: String }, // e.g., "Cotton", "Silk", "Chiffon"
    pricePerMeter: { type: Number },
    swatchImage: { type: String }, // Visual preview of fabric texture
    colorSwatches: [String], // Hex codes or color names
    availableCities: [{ type: String }], // e.g., ["Indore", "Mumbai"] or ["ALL"]
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Fabric', FabricSchema);