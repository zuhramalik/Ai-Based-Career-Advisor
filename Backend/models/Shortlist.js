const mongoose = require('mongoose');

const shortlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  universities: [{
    universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
    name: String,
    location: String,
    city: String,
    ranking: String,
    addedAt: { type: Date, default: Date.now }
  }],
  programs: [{
    programId: { type: mongoose.Schema.Types.ObjectId, ref: 'Program' },
    name: String,
    universityName: String,
    duration: String,
    fee: String,
    category: String,
    eligibility: String,    
    description: String,  
    addedAt: { type: Date, default: Date.now }
  }],
  careers: [{
    careerId: String,
    careerName: String,
    matchScore: Number,
    category: String,
    reasoning: String,
    addedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Shortlist', shortlistSchema);