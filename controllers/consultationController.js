const Consultation = require('../models/Consultation');

exports.bookConsultation = async (req, res) => {
    try {
        // 1. Add 'name' to the destructuring here
        const { name, mobileNumber, address, timeSlot } = req.body;
        
        const newConsultation = new Consultation({
            name, // 2. Map it to the model here
            mobileNumber,
            address,
            timeSlot
            // user: req.user.id // If using auth middleware
        });

        await newConsultation.save();
        res.status(201).json({ msg: 'Home consultation booked successfully!', data: newConsultation });
    } catch (err) {
        // This catch block was catching the "name is required" validation error
        res.status(500).json({ error: err.message });
    }
};