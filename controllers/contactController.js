// controllers/contactController.js
const Inquiry = require('../models/Inquiry');

exports.submitInquiry = async (req, res) => {
  try {
    const { name, phone, subject, message } = req.body;

    // 1. Basic Validation
    if (!name || !phone || !subject || !message) {
      return res.status(400).json({ message: "All bespoke fields are required." });
    }

    // 2. Save to Database
    const newInquiry = await Inquiry.create({
      name,
      phone,
      subject,
      message
    });

    // 3. Optional: Send Email notification here (using Nodemailer)

    res.status(201).json({ 
      success: true, 
      message: "Your inquiry has been received by the atelier." 
    });
  } catch (error) {
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};