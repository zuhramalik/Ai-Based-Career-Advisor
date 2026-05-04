const QuizQuestion = require("../models/QuizQuestion");

const findMostCommonNextId = (nextIds) => {
  const frequency = {};
  let maxFreq = 0;
  let commonNextId = nextIds[0];

  nextIds.forEach(id => {
    frequency[id] = (frequency[id] || 0) + 1;
    if (frequency[id] > maxFreq) {
      maxFreq = frequency[id];
      commonNextId = id;
    }
  });

  return commonNextId;
};

const getUniqueCategories = (selectedOptions, question) => {
  const categories = [];
  
  selectedOptions.forEach(optId => {
    const option = question.options.find(o => o.optionId === optId);
    if (option) {
      
      if (option.field && option.field !== "null") {
        categories.push(option.field);
      }
    }
  });
  
  console.log("📌 getUniqueCategories - Selected options:", selectedOptions);
  console.log("📌 getUniqueCategories - Detected categories:", categories);
  
  return [...new Set(categories)];
};

// Helper function to find mixed question based on ANY 2 categories
const findMixedQuestion = async (categories) => {
  console.log(`🔍 findMixedQuestion called with categories:`, categories);
  
  if (categories.length < 2) return null;
  
  // Sort categories to have consistent order
  const sortedCategories = [...categories].sort();
  const combinationKey = sortedCategories.join('_');
  
  console.log(`🔍 Looking for combinationKey: ${combinationKey}`);
  
  // ALL POSSIBLE COMBINATIONS
  const mixedQuestionMap = {
    'CS_Medical': 'Q2_MIXED_CS_MEDICAL',
    'Medical_CS': 'Q2_MIXED_CS_MEDICAL',
    'CS_Engineering': 'Q2_MIXED_CS_ENGINEERING',
    'Engineering_CS': 'Q2_MIXED_CS_ENGINEERING',
    'CS_Business': 'Q2_MIXED_CS_BUSINESS',
    'Business_CS': 'Q2_MIXED_CS_BUSINESS',
    'CS_Arts': 'Q2_MIXED_CS_ARTS',
    'Arts_CS': 'Q2_MIXED_CS_ARTS',
    'Medical_Engineering': 'Q2_MIXED_MEDICAL_ENGINEERING',
    'Engineering_Medical': 'Q2_MIXED_MEDICAL_ENGINEERING',
    'Medical_Business': 'Q2_MIXED_MEDICAL_BUSINESS',
    'Business_Medical': 'Q2_MIXED_MEDICAL_BUSINESS',
    'Medical_Arts': 'Q2_MIXED_MEDICAL_ARTS',
    'Arts_Medical': 'Q2_MIXED_MEDICAL_ARTS',
    'Engineering_Business': 'Q2_MIXED_ENGINEERING_BUSINESS',
    'Business_Engineering': 'Q2_MIXED_ENGINEERING_BUSINESS',
    'Engineering_Arts': 'Q2_MIXED_ENGINEERING_ARTS',
    'Arts_Engineering': 'Q2_MIXED_ENGINEERING_ARTS',
    'Business_Arts': 'Q2_MIXED_BUSINESS_ARTS',
    'Arts_Business': 'Q2_MIXED_BUSINESS_ARTS',
  };
  
  const mixedQuestionId = mixedQuestionMap[combinationKey];
  console.log(`🔍 mixedQuestionId: ${mixedQuestionId}`);
  
  if (mixedQuestionId) {
    const mixedQuestion = await QuizQuestion.findOne({ questionId: mixedQuestionId });
    if (mixedQuestion) {
      console.log(`✅ Found mixed question: ${mixedQuestionId}`);
      return mixedQuestion;
    } else {
      console.log(`❌ Mixed question ${mixedQuestionId} not found in database!`);
    }
  }
  
  console.log(`⚠️ No mixed question found for combination: ${combinationKey}`);
  return null;
};

// GET FIRST QUESTION
exports.getFirstQuestion = async (req, res) => {
  try {
    const firstQuestion = await QuizQuestion.findOne({ isFirstQuestion: true });
    
    if (!firstQuestion) {
      return res.status(404).json({
        success: false,
        message: "No questions found"
      });
    }

    res.json({
      success: true,
      question: firstQuestion
    });
  } catch (error) {
    console.error("GET FIRST QUESTION ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to load quiz"
    });
  }
};

// GET NEXT QUESTION (WITH MIX LOGIC)
exports.getNextQuestion = async (req, res) => {
  try {
    const { currentQuestionId, selectedOptions } = req.body;

    const question = await QuizQuestion.findOne({ questionId: currentQuestionId });
    
    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    // Special logic for Q1 (Level 1)
    if (question.level === 1) {
      console.log("\n📍 Q1 detected, selectedOptions:", selectedOptions);
      
      // Get unique PRIMARY categories from selected options
      const selectedCategories = getUniqueCategories(selectedOptions, question);
      console.log("📍 Selected categories (primary only):", selectedCategories);
      
      // If multiple categories selected, try to find a mixed question
      if (selectedCategories.length >= 2) {
        const mixedQuestion = await findMixedQuestion(selectedCategories);
        
        if (mixedQuestion) {
          console.log("🎯 Returning mixed question:", mixedQuestion.questionId);
          return res.json({
            success: true,
            question: mixedQuestion
          });
        }
      }
      
      // If no mixed question, find the most common nextQuestionId
      const nextIds = [];
      selectedOptions.forEach(optId => {
        const option = question.options.find(o => o.optionId === optId);
        if (option && option.nextQuestionId && option.nextQuestionId !== "null") {
          nextIds.push(option.nextQuestionId);
        }
      });
      
      console.log("📍 Next IDs:", nextIds);
      
      if (nextIds.length === 0) {
        return res.json({
          success: true,
          isComplete: true
        });
      }
      
      const commonNextId = findMostCommonNextId(nextIds);
      const nextQuestion = await QuizQuestion.findOne({ questionId: commonNextId });
      
      console.log("📍 Returning next question:", commonNextId);
      
      return res.json({
        success: true,
        question: nextQuestion
      });
    }

    // For other levels, collect nextQuestionIds
    const nextIds = [];
    selectedOptions.forEach(optId => {
      const option = question.options.find(o => o.optionId === optId);
      if (option && option.nextQuestionId && option.nextQuestionId !== "null") {
        nextIds.push(option.nextQuestionId);
      }
    });

    if (nextIds.length === 0) {
      return res.json({
        success: true,
        isComplete: true
      });
    }

    const commonNextId = findMostCommonNextId(nextIds);
    const nextQuestion = await QuizQuestion.findOne({ questionId: commonNextId });

    res.json({
      success: true,
      question: nextQuestion
    });

  } catch (error) {
    console.error("GET NEXT QUESTION ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to load next question"
    });
  }
};

// INITIALIZE DATABASE
exports.initQuizQuestions = async (req, res) => {
  try {
    const questionsData = require("../data/quizQuestions.json");
    
    await QuizQuestion.deleteMany({});
    await QuizQuestion.insertMany(questionsData);
    
    console.log(` Inserted ${questionsData.length} questions into database`);
    
    res.json({
      success: true,
      message: "Quiz questions initialized successfully",
      count: questionsData.length
    });
  } catch (error) {
    console.error("INIT QUIZ ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to initialize quiz questions"
    });
  }
};