

import React, { useState, useEffect } from "react";
import "./CareerQuiz.css";

const CareerQuiz = () => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionHistory, setQuestionHistory] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(7);

  const [answers, setAnswers] = useState({});
  const [scores, setScores] = useState({
    CS: 0,
    Engineering: 0,
    Medical: 0,
    Business: 0,
    Arts: 0,
  });


  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchFirstQuestion();
  }, []);

  const fetchFirstQuestion = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/questions/first`);

      if (!response.ok) throw new Error("Failed to load quiz");

      const data = await response.json();

      if (data.success) {
        setCurrentQuestion(data.question);
        setQuestionHistory([data.question]);
        setCurrentIndex(0);
      }
    } catch (err) {
      console.error("Error loading quiz:", err);
      setError("Failed to load quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  };

const handleOptionSelect = (option) => {
  console.log(" SELECTED OPTION:", option.optionId, option.optionText);
  console.log(" BEFORE SCORES:", JSON.stringify(scores));
  
  if (!currentQuestion) return;

  const questionId = currentQuestion.questionId;
  const optionId = option.optionId;

  setAnswers((prev) => {
    const currentAnswers = prev[questionId] || [];


    if (currentAnswers.includes(optionId)) {
      setScores((prevScores) => {
        const newScores = { ...prevScores };

        if (option.field && option.field !== "null") {
          newScores[option.field] = (prevScores[option.field] || 0) - (option.weight || 0);
        }

        if (option.secondaryField && option.secondaryField !== "null") {
          newScores[option.secondaryField] = (prevScores[option.secondaryField] || 0) - (option.secondaryWeight || 0);
        }

        console.log(" REMOVED:", option.optionId, "NEW SCORES:", newScores);
        return newScores;
      });

      return {
        ...prev,
        [questionId]: currentAnswers.filter((id) => id !== optionId),
      };
    }

    if (currentAnswers.length >= 2) {
      alert("You can only select 1-2 options. Please deselect one first.");
      return prev;
    }

    
    setScores((prevScores) => {
      const newScores = { ...prevScores };

      if (option.field && option.field !== "null") {
        newScores[option.field] = (prevScores[option.field] || 0) + (option.weight || 0);
      }

      if (option.secondaryField && option.secondaryField !== "null") {
        newScores[option.secondaryField] = (prevScores[option.secondaryField] || 0) + (option.secondaryWeight || 0);
      }

      console.log(" ADDED:", option.optionId, "NEW SCORES:", newScores);
      return newScores;
    });

    if (currentQuestion.questionType === "single-select") {
      return {
        ...prev,
        [questionId]: [optionId],
      };
    } else {
      return {
        ...prev,
        [questionId]: [...currentAnswers, optionId],
      };
    }
  });
};




  

  const handleNext = async () => {
    if (!currentQuestion) return;

    const questionId = currentQuestion.questionId;
    const selectedOptions = answers[questionId] || [];

    if (selectedOptions.length === 0) {
      alert("Please select at least one option to continue");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:5000/api/questions/next`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentQuestionId: questionId,
          selectedOptions,
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch next question");

      const data = await response.json();

      if (data.success) {
        if (data.isComplete) {
          handleSubmitQuiz();
        } else if (data.question) {
          setQuestionHistory((prev) => {
            const exists = prev.some(
              (q) => q.questionId === data.question.questionId,
            );
            if (exists) return prev;
            return [...prev, data.question];
          });

          setCurrentQuestion(data.question);
          setCurrentIndex((prev) => prev + 1);
        }
      }
    } catch (err) {
      console.error("Error fetching next question:", err);
      setError("Failed to load next question");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentQuestion(questionHistory[prevIndex]);
      setCurrentIndex(prevIndex);
    }
  };

  const handleSubmitQuiz = async () => {
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:5000/api/quiz`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          answers,
          scores,
        }),
      });

      if (!response.ok) throw new Error("Failed to submit quiz");

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Error submitting quiz:", err);
      setError("Failed to submit quiz. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setScores({
      CS: 0,
      Engineering: 0,
      Medical: 0,
      Business: 0,
      Arts: 0,
    });
    setSubmitted(false);
    setCurrentIndex(0);
    setQuestionHistory([]);
    setError("");
    fetchFirstQuestion();
  };

  const handleNoThanks = () => {
    handleSubmitQuiz();
  };

  const isOptionSelected = (optionId) => {
    if (!currentQuestion) return false;
    const questionAnswers = answers[currentQuestion.questionId] || [];
    return questionAnswers.includes(optionId);
  };
  
if (submitted) {
 
  const maxScore = Math.max(...Object.values(scores));
  
  const careerFullNames = {
    CS: "CS/IT",
    Engineering: "Engineering",
    Medical: "Medical",
    Business: "Business",
    Arts: "Arts/Creative"
  };

  const getFieldColor = (field) => {
    const colors = {
      CS: "#3b82f6",      
      Engineering: "#f59e0b", 
      Medical: "#ef4444",  
      Business: "#10b981", 
      Arts: "#8b5cf6"      
    };
    return colors[field] || "#94a3b8";
  };

  return (
    <div className="career-quiz-container">
      <div className="quiz-main-content">
        <div className="quiz-submitted-card">
          <div className="success-icon">
            <img src="/success.png" alt="Success" />
          </div>
          <h2>Quiz Submitted Successfully! </h2>
          <p>Thank you for sharing your interests with us. Based on your responses, here's your career interest analysis:</p>
          
          <div className="scores-container">
            <h3>Your Interest Analysis:</h3>
            
            <div className="scores-grid">
              {Object.entries(scores)
                .sort((a, b) => b[1] - a[1]) 
                .map(([field, score]) => (
                <div key={field} className={`score-item ${field.toLowerCase()}`}>
                  <span className="field-name">{careerFullNames[field]}:</span>
                  <div className="score-bar-wrapper">
                    <div 
                      className="score-bar" 
                      style={{ 
                        width: `${Math.min(100, (score / 35) * 100)}%`,
                        backgroundColor: getFieldColor(field)
                      }}
                    ></div>
                    <span className="score-number">{score}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <p className="analysis-note">
              Based on your responses, you show strongest interest in <strong>{careerFullNames[Object.entries(scores).sort((a,b) => b[1] - a[1])[0][0]]}</strong>!
            </p>
          </div>
          
          <button className="retake-btn" onClick={resetQuiz}>
            Take Quiz Again
          </button>
        </div>
      </div>
    </div>
  );
}
 

  if (loading && !currentQuestion) {
    return (
      <div className="career-quiz-container">
        <div className="quiz-main-content">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <h3>Getting ready...</h3>
            <p>We're preparing your career interest quiz</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="career-quiz-container">
        <div className="quiz-main-content">
          <div className="error-card">
            <div className="error-icon"></div>
            <h3>Oops! Something went wrong</h3>
            <p>{error}</p>
            <button className="btn-retry" onClick={fetchFirstQuestion}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="career-quiz-container">
      <div className="quiz-main-content">
      
        <div className="quiz-progress-circles">
          {[...Array(totalQuestions)].map((_, index) => (
            <div
              key={index}
              className={`progress-circle ${
                index < currentIndex ? "completed" : ""
              } ${index === currentIndex ? "active" : ""}`}
            >
              {index < currentIndex ? "✓" : index + 1}
            </div>
          ))}
        </div>

        <div className="quiz-card">
          <div className="quiz-header">
            <span className="question-badge">
              Question {currentIndex + 1}/{totalQuestions}
            </span>
          </div>
          <h2 className="question-text">{currentQuestion?.questionText}</h2>
          <div className="options-grid">
            {currentQuestion?.options.map((option) => {
              const selected = isOptionSelected(option.optionId);

              return (
                <button
                  key={option.optionId}
                  className={`option-card ${selected ? "selected" : ""}`}
                  onClick={() => handleOptionSelect(option)}
                >
                  <span className="option-text">{option.optionText}</span>
                  {selected && <span className="check-icon">✓</span>}
                </button>
              );
            })}
          </div>
        
          <div className="quiz-navigation">
            <button
              className="btn-nav btn-back"
              onClick={handleBack}
              disabled={currentIndex === 0}
            >
              ← Back
            </button>

            <div style={{ display: "flex", gap: "12px" }}>
              {currentIndex === totalQuestions - 1 && (
                <button
                  className="btn-nav btn-no-thanks"
                  onClick={handleNoThanks}
                  disabled={submitting}
                >
                  Skip to Submit
                </button>
              )}

              {currentIndex < totalQuestions - 1 ? (
                <button
                  className="btn-nav btn-next"
                  onClick={handleNext}
                  disabled={
                    loading ||
                    (answers[currentQuestion?.questionId]?.length || 0) === 0
                  }
                >
                  {loading ? "Loading..." : "Next →"}
                </button>
              ) : (
                <button
                  className="btn-nav btn-submit"
                  onClick={handleSubmitQuiz}
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit Quiz"}
                </button>
              )}
            </div>
          </div>
        </div>

        {error && (
          <p
            style={{ color: "#ef4444", textAlign: "center", marginTop: "20px" }}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default CareerQuiz;
