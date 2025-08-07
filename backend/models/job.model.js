const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required']
  },
  company: {
    type: String,
    required: [true, 'Company name is required']
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  posting_date: {
    type: Date,
    default: Date.now
  },
  job_type: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Internship',' job' ],
    required: [true, 'Job type is required']
  },
  tags: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Job', jobSchema);