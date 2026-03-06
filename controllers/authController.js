const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new user
exports.register = async (req, res) => {
    try {
        const { name, email, phone, password, city } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        user = new User({ name, email, phone, password, city });
        
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        const payload = { user: { id: user.id, role: user.role } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '30d' });

        res.status(201).json({ token, user: { id: user.id, name, city, role: user.role } });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Login user
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

        const payload = { user: { id: user.id, role: user.role } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '30d' });

        res.json({ token, user: { id: user.id, name: user.name, city: user.city, role: user.role } });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// UPDATED: Matches the name in authRoutes.js
exports.updateProfile = async (req, res) => {
    try {
        // Use req.user.id (from your auth middleware)
        const user = await User.findById(req.user.id);

        if (!user) return res.status(404).json({ msg: 'User not found' });

        // 1. Handle measurements (Chest, Waist, etc.)
        // Note: When sending from Frontend via FormData, these might be strings
        if (req.body.chest) user.savedMeasurements.values.chest = req.body.chest;
        if (req.body.waist) user.savedMeasurements.values.waist = req.body.waist;
        if (req.body.standardSize) user.savedMeasurements.standardSize = req.body.standardSize;
        if (req.body.unit) user.savedMeasurements.unit = req.body.unit;

        // 2. Handle Profile Image
        if (req.file) {
            user.profileImage = `/uploads/profiles/${req.file.filename}`;
        }

        // 3. Update basic details
        if (req.body.name) user.name = req.body.name;
        if (req.body.city) user.city = req.body.city;

        await user.save();
        res.json({ msg: 'Profile updated successfully', user });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get current user profile
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};