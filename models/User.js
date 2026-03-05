const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    city: { type: String }, // Used for regional personalization
    role: { 
        type: String, 
        enum: ['user', 'consultant', 'staff', 'admin'], 
        default: 'user' 
    },
    savedMeasurements: {
        unit: { type: String, enum: ['inches', 'cm'], default: 'inches' },
        values: { type: Object } // Flexible object to store different garment measurements
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);