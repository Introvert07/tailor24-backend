// models/Inquiry.js
const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  subject: { 
    type: String, 
    required: true,
    enum: [
      'General Design Inquiry', 
      'Bridal & Wedding Trousseau', 
      'Corporate & Executive Tailoring', 
      'Alteration & Fitting Support'
    ] 
  },
  message: { type: String, required: true },
  status: { type: String, default: 'new', enum: ['new', 'read', 'replied'] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Inquiry', inquirySchema);