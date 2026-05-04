const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true 
  },
  fullName: String,
  email: String,
  phone: String,
  city: String,
  photo: String,
  educationLevel: {
    type: String,
    default: "Intermediate"
  },
  intermediateStream: String,
  marks: String,
  skills: [String],
  interests: [String],
  budget: Number
}, { 
  timestamps: true 
});


module.exports = mongoose.model("StudentProfile", studentProfileSchema);



