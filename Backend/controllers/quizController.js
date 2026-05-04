const QuizResponse = require("../models/QuizResponse");
const { logActivity } = require("./adminController");  // 👈 ADDED

exports.submitQuiz = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ 
        success: false, 
        message: "Unauthorized user" 
      });
    }

    const { answers, scores } = req.body;
    
    if (!answers || Object.keys(answers).length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: "No answers received" 
      });
    }

    // FINAL SCORES
    const finalScores = scores || {
      CS: 0,
      Engineering: 0,
      Medical: 0,
      Business: 0,
      Arts: 0
    };

    // SAVE TO DATABASE
    await QuizResponse.findOneAndUpdate(
      { userId },
      {
        userId,
        answers,
        interestScores: finalScores,
        submittedAt: new Date()
      },
      {
        new: true,
        upsert: true
      }
    );

    // 👈 ADDED - Quiz submit activity log
    await logActivity(userId, 'Quiz submitted', 'quiz', { score: Object.values(finalScores).reduce((a,b)=>a+b,0) });

    res.json({
      success: true,
      message: "Quiz submitted successfully"
    });

  } catch (error) {
    console.error("QUIZ SUBMIT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Quiz submission failed"
    });
  }
};

// Get quiz result (agar future mein chahiye toh)
exports.getQuizResult = async (req, res) => {
  try {
    const userId = req.userId;
    
    const quiz = await QuizResponse.findOne({ userId })
      .sort({ createdAt: -1 });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "No quiz found"
      });
    }

    res.json({
      success: true,
      quiz
    });

  } catch (error) {
    console.error("GET QUIZ RESULT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch quiz result"
    });
  }
};