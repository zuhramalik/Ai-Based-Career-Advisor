import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./UniversitySuggestion.css";

const careerCategories = {
  
  "Ophthalmologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Ophthalmologist is a specialization after MBBS. Showing MBBS universities below. Complete MBBS first, then specialize in Eye Care." },
  "Cardiologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Cardiologist is a specialization after MBBS. Showing MBBS universities below." },
  "Neurologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Neurologist is a specialization after MBBS. Showing MBBS universities below." },
  "Pediatrician": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Pediatrician is a specialization after MBBS. Showing MBBS universities below." },
  "Gynecologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Gynecologist is a specialization after MBBS. Showing MBBS universities below." },
  "Dermatologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Dermatologist is a specialization after MBBS. Showing MBBS universities below." },
  "Psychiatrist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Psychiatrist is a specialization after MBBS. Showing MBBS universities below." },
  "Radiologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Radiologist is a specialization after MBBS. Showing MBBS universities below." },
  "Anesthesiologist": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Anesthesiologist is a specialization after MBBS. Showing MBBS universities below." },
  "Plastic Surgeon": { type: "fallback", fallbackCareer: "Doctor (MBBS)", message: "Plastic Surgeon is a specialization after MBBS. Showing MBBS universities below." },
  
 
  "Blockchain Developer": { type: "fallback", fallbackCareer: "Software Developer", message: "Blockchain is a specialization. Showing Software Engineering programs below." },
  "AR/VR Developer": { type: "fallback", fallbackCareer: "Software Developer", message: "AR/VR is a specialization. Showing Software Engineering programs below." },
  "DevOps Engineer": { type: "fallback", fallbackCareer: "Software Developer", message: "DevOps is a specialization. Showing Software Engineering programs below." },
  "Cloud Architect": { type: "fallback", fallbackCareer: "Software Developer", message: "Cloud Computing is a specialization. Showing Software Engineering programs below." },
  "Game Developer": { type: "fallback", fallbackCareer: "Software Developer", message: "Game Development is a specialization. Showing Software Engineering programs below." },
  "Cybersecurity Expert": { type: "fallback", fallbackCareer: "Software Developer", message: "Cybersecurity is a specialization. Showing Software Engineering programs below." },
  
  
  "Robotics Engineer": { type: "fallback", fallbackCareer: "Mechanical Engineer", message: "Robotics Engineering - Showing Mechanical Engineering programs below." },
  "Aerospace Engineer": { type: "fallback", fallbackCareer: "Mechanical Engineer", message: "Aerospace Engineering - Showing Mechanical Engineering programs below." },
  "Biomedical Engineer": { type: "fallback", fallbackCareer: "Mechanical Engineer", message: "Biomedical Engineering - Showing Mechanical Engineering programs below." },
  "Mechatronics Engineer": { type: "fallback", fallbackCareer: "Mechanical Engineer", message: "Mechatronics Engineering - Showing Mechanical Engineering programs below." },
  
  "default": { type: "none", message: "No universities currently offer this specific program. Try exploring related career fields or check back later." }
};

function getCareerConfig(career) {
  return careerCategories[career] || careerCategories["default"];
}

const UniversitySuggestion = ({ career, category, reasoning, onBack ,studentCity: propStudentCity }) => {
  const navigate = useNavigate();
  const [sameCityUniversities, setSameCityUniversities] = useState([]);
  const [otherCityUniversities, setOtherCityUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [studentCity, setStudentCity] = useState(propStudentCity || "");
  const [shortlisted, setShortlisted] = useState([]);
  const [fallbackMessage, setFallbackMessage] = useState("");

useEffect(() => {
  if (propStudentCity) {
    setStudentCity(propStudentCity);
    console.log(" City from props:", propStudentCity);
  } else {
    const fetchStudentProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      
      try {
        const response = await fetch("http://localhost:5000/api/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();
        console.log(" Profile data:", data);
        if (data.success && data.profile && data.profile.city) {
          setStudentCity(data.profile.city);
          console.log(" City from API:", data.profile.city);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    
    fetchStudentProfile();
  }
  
  fetchUserShortlist();
}, [propStudentCity]);

  useEffect(() => {
    if (career) {
      fetchUniversitiesByCareer();
    }
  }, [career, studentCity]);

  const fetchUserShortlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch("http://localhost:5000/api/shortlist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success && data.universities) {
        setShortlisted(data.universities.map(u => u.name));
      }
    } catch (error) {
      console.error("Error fetching shortlist:", error);
    }
  };

  const fetchUniversitiesByCareer = async () => {
  setLoading(true);
  setError("");
  setFallbackMessage("");
  const token = localStorage.getItem("token");

  try {
    
    let url = `http://localhost:5000/api/universities/by-career?career=${encodeURIComponent(career)}`;
if (studentCity) {
  url += `&studentCity=${encodeURIComponent(studentCity)}`;
}
console.log("API URL:", url);
    const response = await fetch(url, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!response.ok) throw new Error("Failed to fetch universities");

    const result = await response.json();
    console.log(" Universities API response:", result); 

    if (result.professionalCertMessage) {
      setFallbackMessage(result.professionalCertMessage);
    }

    const careerConfig = getCareerConfig(career);
    
    if (result.success && result.universities && result.universities.length > 0) {
      const allUnis = result.universities;
      
      const sameCity = studentCity 
        ? allUnis.filter(uni => uni.city?.toLowerCase() === studentCity.toLowerCase())
        : [];
      
      const otherCity = studentCity
        ? allUnis.filter(uni => uni.city?.toLowerCase() !== studentCity.toLowerCase())
        : allUnis;
      
      setSameCityUniversities(sameCity);
      setOtherCityUniversities(otherCity);
      setError("");
      
      if (sameCity.length === 0 && otherCity.length > 0 && studentCity) {
        setError(`No ${career} programs found in ${studentCity}. Showing universities from other cities below.`);
      }
    } 
    else if (careerConfig.type === "fallback" && careerConfig.fallbackCareer) {

      const fallbackUrl = `http://localhost:5000/api/universities/by-career?career=${encodeURIComponent(careerConfig.fallbackCareer)}`;
      const fallbackResponse = await fetch(fallbackUrl, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const fallbackResult = await fallbackResponse.json();
      
      if (fallbackResult.success && fallbackResult.universities && fallbackResult.universities.length > 0) {
        const allUnis = fallbackResult.universities;
        const sameCity = studentCity 
          ? allUnis.filter(uni => uni.city?.toLowerCase() === studentCity.toLowerCase())
          : [];
        const otherCity = studentCity
          ? allUnis.filter(uni => uni.city?.toLowerCase() !== studentCity.toLowerCase())
          : allUnis;
        
        setSameCityUniversities(sameCity);
        setOtherCityUniversities(otherCity);
        setFallbackMessage(careerConfig.message);
      } else {
        setSameCityUniversities([]);
        setOtherCityUniversities([]);
        setFallbackMessage(careerConfig.message);
      }
    } 
    else {
      setSameCityUniversities([]);
      setOtherCityUniversities([]);
      setError(careerConfig.message);
    }
  } catch (error) {
    console.error("Error fetching universities:", error);
    setError("Could not load universities. Please try again.");
  } finally {
    setLoading(false);
  }
};
  const handleShortlist = async (university) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to shortlist");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/shortlist/university", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          universityId: university._id,
          name: university.name,
          location: university.location,
          city: university.city,
          ranking: university.ranking,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setShortlisted([...shortlisted, university.name]);
        alert(`${university.name} added to shortlist!`);
      } else {
        alert(result.message || "Failed to shortlist");
      }
    } catch (error) {
      console.error("Error shortlisting:", error);
      alert("Failed to save to shortlist");
    }
  };

  const getRankBadge = (ranking) => {
    if (!ranking) return null;
    if (ranking.includes("Top") || ranking.includes("#1")) 
      return <span className="rank-badge gold">Top Ranked</span>;
    if (ranking.includes("#2") || ranking.includes("Top 5")) 
      return <span className="rank-badge silver">Premium</span>;
    return <span className="rank-badge bronze">Recognized</span>;
  };

  const handleBack = () => {
    if (onBack) onBack();
    else navigate(-1);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <h2>Finding Best Universities...</h2>
        <p>Searching for {career} programs {studentCity ? `near ${studentCity}` : 'across Pakistan'}</p>
      </div>
    );
  }

  const totalUniversities = sameCityUniversities.length + otherCityUniversities.length;

  return (
    <div className="uni-suggestion-container">
      <div className="bg-gradient"></div>
      
      <div className="header">
        <button className="back-button" onClick={handleBack}>
          ← Back to Recommendations
        </button>
      </div>

      <div className="hero-section">
        <h1 className="hero-title">
          Universities for <span className="career-name">{career}</span>
        </h1>
        <p className="hero-subtitle">
          {totalUniversities === 0 ? "Finding your perfect match" : `${totalUniversities} Institutions Offering ${career} Programs`}
        </p>
        
        {studentCity && (
          <div className="location-banner">
       
            <span className="location-text">Your Location: <strong>{studentCity}</strong></span>
            {sameCityUniversities.length > 0 && (
              <span className="location-badge same">• {sameCityUniversities.length} in your city</span>
            )}
            {otherCityUniversities.length > 0 && (
              <span className="location-badge other">• {otherCityUniversities.length} in other cities</span>
            )}
          </div>
        )}
        
        {reasoning && (
          <div className="reasoning-box">
            <span className="reasoning-icon">AI Insight</span>
            <p>{reasoning}</p>
          </div>
        )}
        
        {fallbackMessage && (
          <div className="fallback-message">
            <p>{fallbackMessage}</p>
          </div>
        )}
        
      </div>


      {sameCityUniversities.length > 0 && (
        <div className="universities-section">
          <div className="section-header">
            <h2 className="section-title">Universities in Your City</h2>
            <span className="section-count">{sameCityUniversities.length} found</span>
          </div>
          <div className="universities-grid">
            {sameCityUniversities.map((uni, index) => (
              <div key={uni._id || uni.name + index} className="university-card same-city-card">
                <div className="card-rank">#{index + 1}</div>
                <div className="card-content">
                  <div className="card-header">
                    <h3 className="uni-name">{uni.name}</h3>
                    {getRankBadge(uni.ranking)}
                  </div>
                  <div className="city-badge same-city-badge"> Your City</div>
                  <div className="programs-section">
                    <strong>Programs Offered:</strong>
                    <div className="programs-list">
                      {uni.programs?.slice(0, 4).map((prog, i) => (
                        <span key={i} className="program-chip">{prog}</span>
                      ))}
                      {uni.programs?.length > 4 && (
                        <span className="program-chip more">+{uni.programs.length - 4}</span>
                      )}
                    </div>
                  </div>
                  <div className="fee-section">
                    <span className="fee-label">Estimated Fee</span>
                    <span className="fee-value">{uni.fee || "Contact University"}</span>
                  </div>
                  {uni.description && (
                    <p className="uni-description">{uni.description.substring(0, 100)}...</p>
                  )}
                  <div className="card-actions">
                    {uni.website && (
                      <a href={uni.website} target="_blank" rel="noopener noreferrer" className="btn-website">
                        Visit Website
                      </a>
                    )}
                    <button 
                      className={`btn-shortlist ${shortlisted.includes(uni.name) ? "active" : ""}`}
                      onClick={() => handleShortlist(uni)}
                      disabled={shortlisted.includes(uni.name)}
                    >
                      {shortlisted.includes(uni.name) ? "Shortlisted" : "Add to Shortlist"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Other Cities Universities Section */}
      {otherCityUniversities.length > 0 && (
        <div className="universities-section">
          <div className="section-header">
            <h2 className="section-title">Universities in Other Cities</h2>
            <span className="section-count">{otherCityUniversities.length} found</span>
          </div>
          {sameCityUniversities.length === 0 && studentCity && (
            <div className="relocation-notice">
              <span className="notice-icon"></span>
              <div className="notice-text">
                <strong>No {career} programs found in {studentCity}</strong>
                <p>These universities are in other cities. Consider relocating or exploring online options.</p>
              </div>
            </div>
          )}
          <div className="universities-grid">
            {otherCityUniversities.map((uni, index) => (
              <div key={uni._id || uni.name + index} className="university-card other-city-card">
                <div className="card-rank">#{sameCityUniversities.length + index + 1}</div>
                <div className="card-content">
                  <div className="card-header">
                    <h3 className="uni-name">{uni.name}</h3>
                    {getRankBadge(uni.ranking)}
                  </div>
                  <div className="city-badge other-city-badge">Location: {uni.city || "Pakistan"}</div>
                  <div className="programs-section">
                    <strong>Programs Offered:</strong>
                    <div className="programs-list">
                      {uni.programs?.slice(0, 4).map((prog, i) => (
                        <span key={i} className="program-chip">{prog}</span>
                      ))}
                      {uni.programs?.length > 4 && (
                        <span className="program-chip more">+{uni.programs.length - 4}</span>
                      )}
                    </div>
                  </div>
                  <div className="fee-section">
                    <span className="fee-label">Estimated Fee</span>
                    <span className="fee-value">{uni.fee || "Contact University"}</span>
                  </div>
                  {uni.description && (
                    <p className="uni-description">{uni.description.substring(0, 100)}...</p>
                  )}
                  <div className="card-actions">
                    {uni.website && (
                      <a href={uni.website} target="_blank" rel="noopener noreferrer" className="btn-website">
                        Visit Website
                      </a>
                    )}
                    <button 
                      className={`btn-shortlist ${shortlisted.includes(uni.name) ? "active" : ""}`}
                      onClick={() => handleShortlist(uni)}
                      disabled={shortlisted.includes(uni.name)}
                    >
                      {shortlisted.includes(uni.name) ? "Shortlisted" : "Add to Shortlist"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {totalUniversities === 0 && !loading && (
        <div className="empty-state">
          <div className="empty-icon"></div>
          <h3>No Universities Found</h3>
          <p>{error || fallbackMessage || `No universities currently offer ${career} programs.`}</p>
          <button className="empty-back-btn" onClick={handleBack}>
            Back to Career Recommendations
          </button>
        </div>
      )}
    </div>
  );
};

export default UniversitySuggestion;
