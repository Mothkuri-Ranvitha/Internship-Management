const mongoose = require('mongoose');

const InternshipSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  rollNumber: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true,
    description: "Duration in months"
  },
  stipend: {
    type: Number,
    required: true
  },
  mentorName: {
    type: String,
    required: true
  },
  mentorContact: {
    type: String,
    required: true
  },
  mentorRole: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Internship', InternshipSchema);