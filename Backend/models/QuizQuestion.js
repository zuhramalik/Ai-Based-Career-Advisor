

const mongoose = require("mongoose");

const quizQuestionSchema = new mongoose.Schema({
  questionId: {
    type: String,
    required: true,
    unique: true
  },
  questionText: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: ["single-select", "multi-select"],
    default: "multi-select"
  },
  level: {
    type: Number,
    default: 1
  },
  isFirstQuestion: {
    type: Boolean,
    default: false
  },
  options: [{
    optionId: String,
    optionText: String,
    field: String,
    weight: Number,
    secondaryField: String,
    secondaryWeight: Number,
    nextQuestionId: String
  }]
}, { timestamps: true });

module.exports = mongoose.model("QuizQuestion", quizQuestionSchema);