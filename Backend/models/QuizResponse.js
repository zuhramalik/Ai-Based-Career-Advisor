const mongoose = require("mongoose");

const quizResponseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },

  answers: Object, // raw quiz answers

  interestScores: {
    type: Map,
    of: Number, // e.g. { CS: 80, Engineering: 65 }
  },

}, { timestamps: true });

module.exports = mongoose.model("QuizResponse", quizResponseSchema);
