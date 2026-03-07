const mongoose = require('mongoose');

const ConsultationSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  mobileNumber: { type: String, required: true },
  address:      { type: String, required: true },
  timeSlot:     { type: String, required: true },
  status:       { type: String, default: 'Pending' }, // Pending, Confirmed, Completed
  createdAt:    { type: Date,   default: Date.now }
});

module.exports = mongoose.model('Consultation', ConsultationSchema);