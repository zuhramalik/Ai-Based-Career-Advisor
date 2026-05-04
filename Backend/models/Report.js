// backend/models/Report.js

const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reportData: {
    type: Object,
    required: true
  },
  reportType: {
    type: String,
    enum: ['career', 'university', 'program', 'full'],
    default: 'full'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Report', reportSchema);