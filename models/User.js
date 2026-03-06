const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    city: { type: String }, 
    
    // NEW: Profile Picture field
    profileImage: { 
        type: String, 
        default: 'default-avatar.png' 
    },

    role: { 
        type: String, 
        enum: ['user', 'consultant', 'staff', 'admin'], 
        default: 'user' 
    },

    // UPDATED: Structured for Tailor24 requirements
    savedMeasurements: {
        unit: { type: String, enum: ['inches', 'cm'], default: 'inches' },
        
        // General Size (S, M, L, XL)
        standardSize: { type: String, enum: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'], default: 'M' },

        // Specific Tailoring values
        values: {
            chest: { type: Number },
            waist: { type: Number },
            shoulder: { type: Number },
            length: { type: Number },
            sleeves: { type: Number },
            neck: { type: Number },
            hip: { type: Number },
            additionalNotes: { type: String } 
        }
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);