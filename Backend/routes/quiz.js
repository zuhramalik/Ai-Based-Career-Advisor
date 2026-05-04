

const express = require("express");
const router = express.Router();
const isAuth = require("../middleware/auth");
const { 
  submitQuiz, 
  getQuizResult 
} = require("../controllers/quizController");

router.post("/quiz", isAuth, submitQuiz);
router.get("/quiz/result", isAuth, getQuizResult);

module.exports = router;