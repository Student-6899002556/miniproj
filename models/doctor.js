const mongoose = require('mongoose');
const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  specialization: { type: String, required: true, trim: true },
  experience: { type: Number, default: 0 }, // years
  phone: { type: String, trim: true },
  available: { type: Boolean, default: true },
  symptomsTreated: { type: [String], default: [] } // symptoms this doctor treats
});

module.exports = mongoose.model('Doctor', DoctorSchema);
