const mongoose = require("mongoose");

const universitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  ranking: String,
  fee: String,
  website: String,
  programs: [String], 
  acceptanceRate: String,
  scholarship: String,
  description: String,
  image: String
}, { timestamps: true });

module.exports = mongoose.model("University", universitySchema);