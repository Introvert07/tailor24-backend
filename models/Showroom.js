const mongoose = require('mongoose');

const ShowroomSchema = new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true },
    contactNumber: { type: String },
    managerName: { type: String },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number] // [longitude, latitude] for GPS detection
    },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

ShowroomSchema.index({ location: '2dsphere' }); // Allows GPS nearby search

module.exports = mongoose.model('Showroom', ShowroomSchema);