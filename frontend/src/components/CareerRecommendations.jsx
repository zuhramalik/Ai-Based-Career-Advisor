import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CareerRecommendations.css";
import UniversitySuggestion from "./UniversitySuggestion";

const CareerRecommendations = ({ student, onViewUniversities }) => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [universityLoading, setUniversityLoading] = useState(null);
  const [shortlistedCareers, setShortlistedCareers] = useState([]);
  const [error, setError] = useState("");
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [showUniversitySuggestion, setShowUniversitySuggestion] = useState(false);
  const [selectedCareerForUni, setSelectedCareerForUni] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    const storageKey = `careerRecommendations_${userId}`;
    const savedRecommendations = localStorage.getItem(storageKey);

    if (savedRecommendations) {
      setRecommendations(JSON.parse(savedRecommendations));
      setHasAnalyzed(true);
      console.log(" Loaded recommendations for user:", userId);
    }
  }, []);

  const analyzeCareer = async () => {
    setAnalyzing(true);
    setError("");
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login to continue");
      setAnalyzing(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/ai/recommendations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "AI analysis failed");
      }

      if (result.success && result.recommendations) {
        const fixedRecs = result.recommendations.map((rec, index) => ({
          title: rec.title || "Career Path",
          matchScore:
            typeof rec.matchScore === "number" && !isNaN(rec.matchScore)
              ? rec.matchScore
              : 75 - index * 3,
          category: rec.category || "General",
          reasoning:
            rec.reasoning ||
            "Based on your profile, this career is a great match for your skills and interests.",
          requiredSkills: rec.requiredSkills || [
            "Communication",
            "Problem Solving",
            "Teamwork",
            "Adaptability",
          ],
          avgSalary: rec.avgSalary || "Rs. 80,000 - 200,000/month",
          growthPotential: rec.growthPotential || "Medium",
        }));

        setRecommendations(fixedRecs);
        setHasAnalyzed(true);

        const userId = localStorage.getItem("userId");
        if (userId) {
          const storageKey = `careerRecommendations_${userId}`;
          localStorage.setItem(storageKey, JSON.stringify(fixedRecs));
          console.log(" Saved recommendations for user:", userId);
        } else {
          console.error(" No userId found, cannot save recommendations");
        }
      } else {
        throw new Error("No recommendations received");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Failed to get AI recommendations");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleViewUniversities = (career) => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      const storageKey = `careerRecommendations_${userId}`;
      localStorage.setItem(storageKey, JSON.stringify(recommendations));
    }

    let studentCity = "";
    try {
      const profileData = localStorage.getItem("profile");
      if (profileData) {
        const profile = JSON.parse(profileData);
        studentCity = profile.city || "";
      }

      if (!studentCity) {
        const userData = localStorage.getItem("user");
        if (userData) {
          const user = JSON.parse(userData);
          studentCity = user.city || "";
        }
      }
    } catch (err) {
      console.error("Error getting student city:", err);
    }

    if (onViewUniversities) {
      onViewUniversities(career.title, career.category, career.reasoning);
    } else {
      setSelectedCareerForUni({
        career: career.title,
        category: career.category,
        reasoning: career.reasoning,
        studentCity: studentCity,
      });
      setShowUniversitySuggestion(true);
    }
  };

  const handleShortlist = async (career) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:5000/api/shortlist/career", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          careerId: career.title,
          careerName: career.title,
          matchScore: career.matchScore,
          category: career.category,
          reasoning: career.reasoning,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setShortlistedCareers([...shortlistedCareers, career.title]);
        alert(`${career.title} has been shortlisted! `);
      } else {
        alert(result.message || "Failed to shortlist");
      }
    } catch (error) {
      console.error("Error shortlisting:", error);
      alert("Failed to save to shortlist");
    }
  };

  const handleBackFromUni = () => {
    setShowUniversitySuggestion(false);
    setSelectedCareerForUni(null);
  };

  const getScoreColor = (score) => {
    if (score >= 85) return "#10b981";
    if (score >= 70) return "#60a5fa";
    if (score >= 55) return "#f59e0b";
    return "#ef4444";
  };

  const getCategoryColor = (category) => {
    const colors = {
      CS: "#3b82f6",
      Engineering: "#f59e0b",
      Medical: "#ef4444",
      Business: "#10b981",
      Arts: "#8b5cf6",
      Hybrid: "#ec489a",
      General: "#94a3b8",
    };
    return colors[category] || "#94a3b8";
  };

  const getGrowthIcon = (potential) => {
    if (potential === "Very High") return "";
    if (potential === "High") return "";
    if (potential === "Medium") return "";
    return "";
  };

  if (analyzing) {
    return (
      <div className="loading-container-modern">
        <div className="loading-card">
          <div className="spinner-wrapper">
            <div className="professional-spinner"></div>
          </div>
          <h2 className="loading-title">AI is Analyzing Your Profile...</h2>
          <p className="loading-description">
            Our AI is analyzing your academic background, quiz responses, and
            interests to find the perfect career match.
          </p>
          <div className="loading-steps-modern">
            <div className="step-modern">
              <span className="step-dot active"></span>
              <span className="step-text">
                Analyzing quiz scores and answers...
              </span>
            </div>
            <div className="step-modern">
              <span className="step-dot"></span>
              <span className="step-text">
                Reviewing academic profile and grades...
              </span>
            </div>
            <div className="step-modern">
              <span className="step-dot"></span>
              <span className="step-text">
                Matching with 250+ career paths...
              </span>
            </div>
            <div className="step-modern">
              <span className="step-dot"></span>
              <span className="step-text">
                Analyzing Pakistan job market trends...
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showUniversitySuggestion && selectedCareerForUni) {
    return (
      <UniversitySuggestion
        career={selectedCareerForUni.career}
        category={selectedCareerForUni.category}
        reasoning={selectedCareerForUni.reasoning}
        onBack={handleBackFromUni}
      />
    );
  }

  if (error && !hasAnalyzed) {
    return (
      <div className="career-recommendations-container">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2>Something Went Wrong</h2>
          <p>{error}</p>
          <button className="retry-btn" onClick={analyzeCareer}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="career-recommendations-container">
      <div className="hero-section">
        <h1 className="main-title">AI-Powered Career Recommendations</h1>
        <p className="subtitle">
          Based on your unique profile, interests, and Pakistan's job market
        </p>

        {!hasAnalyzed && (
          <button className="analyze-btn" onClick={analyzeCareer}>
            Analyze My Career
          </button>
        )}
      </div>

      {hasAnalyzed && recommendations.length > 0 && (
        <>
          <div className="results-header">
            <h2> Your Top 5 Career Matches</h2>
            <button
              className="refresh-btn"
              onClick={analyzeCareer}
              disabled={analyzing}
            >
              🔄 Refresh Recommendations
            </button>
          </div>

          <div className="recommendations-grid">
            {recommendations.map((career, index) => (
              <div
                key={index}
                className="career-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-header">
                  <div className="rank-badge">#{index + 1}</div>
                  <div className="match-score-container">
                    <div className="score-circle">
                      <svg
                        className="progress-ring"
                        width="60"
                        height="60"
                      >
                        <circle
                          className="progress-ring-bg"
                          stroke="#1e293b"
                          strokeWidth="4"
                          fill="transparent"
                          r="26"
                          cx="30"
                          cy="30"
                        />
                        <circle
                          className="progress-ring-fill"
                          stroke={getScoreColor(career.matchScore)}
                          strokeWidth="4"
                          fill="transparent"
                          r="26"
                          cx="30"
                          cy="30"
                          strokeDasharray={`${2 * Math.PI * 26}`}
                          strokeDashoffset={`${
                            2 * Math.PI * 26 *
                            (1 - career.matchScore / 100)
                          }`}
                        />
                      </svg>
                      <span className="score-text">
                        {career.matchScore}%
                      </span>
                    </div>
                    <span className="match-label">Match</span>
                  </div>
                </div>

                <h2 className="career-title">{career.title}</h2>

                <div className="career-meta">
                  <span
                    className="category-badge"
                    style={{
                      background: `${getCategoryColor(
                        career.category
                      )}20`,
                      color: getCategoryColor(career.category),
                    }}
                  >
                    {career.category}
                  </span>
                  <span className="growth-badge">
                    {getGrowthIcon(career.growthPotential)}{" "}
                    {career.growthPotential} Growth
                  </span>
                </div>

                <p className="reasoning">{career.reasoning}</p>

                <div className="skills-section">
                  <h4> Key Skills Required</h4>
                  <div className="skills-list">
                    {career.requiredSkills
                      ?.slice(0, 5)
                      .map((skill, i) => (
                        <span key={i} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="salary-section">
                  <span className="salary-text">
                    {career.avgSalary}
                  </span>
                </div>

                <div className="action-buttons">
                  <button
                    className="btn-view-universities"
                    onClick={() => handleViewUniversities(career)}
                    disabled={universityLoading === career.title}
                  >
                    {universityLoading === career.title ? (
                      <>
                        <span className="btn-spinner"></span> Loading...
                      </>
                    ) : (
                      "View Universities"
                    )}
                  </button>
                  <button
                    className={`btn-shortlist ${
                      shortlistedCareers.includes(career.title)
                        ? "shortlisted"
                        : ""
                    }`}
                    onClick={() => handleShortlist(career)}
                    disabled={shortlistedCareers.includes(
                      career.title
                    )}
                  >
                    {shortlistedCareers.includes(career.title)
                      ? " Shortlisted"
                      : " Save to Shortlist"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CareerRecommendations;