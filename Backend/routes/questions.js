



const express = require("express");
const router = express.Router();
const isAuth = require("../middleware/auth");
const {
  getFirstQuestion,
  getNextQuestion,
  initQuizQuestions
} = require("../controllers/questionController");

//  GET FIRST QUESTION - PUBLIC
router.get("/first", getFirstQuestion);

//  GET NEXT QUESTION - PROTECTED
router.post("/next", isAuth, getNextQuestion);

//  INIT QUIZ - PROTECTED (EK BAAR CHALANA)
router.post("/init", isAuth, initQuizQuestions);

module.exports = router;