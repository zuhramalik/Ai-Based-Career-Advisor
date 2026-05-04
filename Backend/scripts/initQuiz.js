



const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");
const questionsData = require("../data/quizQuestions.json");


const MONGO_URI = "mongodb://127.0.0.1:27017/Ai-based-career-advisor";

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log(" Connected to MongoDB");
    
    await QuizQuestion.deleteMany({});
    console.log(" Cleared existing questions");
    
    await QuizQuestion.insertMany(questionsData);
    console.log(`Inserted ${questionsData.length} questions`);
    
    process.exit(0);
  })
  .catch(err => {
    console.error(" Error:", err);
    process.exit(1);
  });