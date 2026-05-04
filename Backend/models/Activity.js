// backend/models/Activity.js - NEW FILE

const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  userEmail: {
    type: String,
    required: true
  },
  userRole: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student'
  },
  action: {
    type: String,
    required: true
  },
  actionType: {
    type: String,
    enum: ['user', 'career', 'university', 'program', 'quiz', 'profile', 'login'],
    required: true
  },
  icon: {
    type: String,
    default: 'fas fa-bell'
  },
  iconColor: {
    type: String,
    default: '#3498db'
  },
  details: {
    type: Object,
    default: {}
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

activitySchema.index({ createdAt: -1 });
activitySchema.index({ userId: 1 });

module.exports = mongoose.model('Activity', activitySchema);