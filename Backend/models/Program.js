const mongoose = require("mongoose");

const programSchema = new mongoose.Schema({
  name: { type: String, required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  universityName: String,
  duration: String,
  fee: String,
  eligibility: String,
  description: String
}, { timestamps: true });

module.exports = mongoose.model("Program", programSchema);