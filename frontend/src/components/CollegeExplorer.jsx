import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./CollegeExplorer.css";

const CollegeExplorer = ({ onViewPrograms }) => {
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const [universities, setUniversities] = useState([]);
  const [filteredUniversities, setFilteredUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [cities, setCities] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowHistory(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    fetchUniversities();
    loadSearchHistory();
  }, []);

  useEffect(() => {
    if (universities.length > 0) {
      let filtered = universities;

      if (searchTerm) {
        filtered = filtered.filter(
          (uni) =>
            uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (uni.city &&
              uni.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (uni.programs &&
              uni.programs.some((p) =>
                p.toLowerCase().includes(searchTerm.toLowerCase())
              ))
        );
      }

      if (selectedCity) {
        filtered = filtered.filter((uni) => uni.city === selectedCity);
      }

      setFilteredUniversities(filtered);
    }
  }, [universities, searchTerm, selectedCity]);

  const fetchUniversities = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/universities");

      if (!response.ok) throw new Error("Failed to fetch universities");

      const data = await response.json();

      setUniversities(data);
      setFilteredUniversities(data);

      const uniqueCities = [
        ...new Set(data.map((u) => u.city).filter(Boolean)),
      ];
      setCities(uniqueCities);

      setError("");
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to load universities. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadSearchHistory = () => {
    const history = JSON.parse(localStorage.getItem("searchHistory") || "[]");
    setSearchHistory(history);
  };

  const saveSearchHistory = (term) => {
    if (!term.trim()) return;
    const updated = [term, ...searchHistory.filter((t) => t !== term)].slice(
      0,
      5
    );
    setSearchHistory(updated);
    localStorage.setItem("searchHistory", JSON.stringify(updated));
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    if (term.length > 2) {
      saveSearchHistory(term);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCity("");
  };

  const handleViewDetails = (university) => {
    alert(`Viewing details for ${university.name}`);
  };

  const handleAddToShortlist = async (uni) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to add to shortlist");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/shortlist/university",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            universityId: uni._id,
            name: uni.name,
            location: uni.location,
            city: uni.city,
            ranking: uni.ranking,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert(" University added to shortlist!");
      } else {
        alert(data.message || " Already in shortlist!");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to add to shortlist");
    }
  };

  if (loading) {
    return (
      <div className="college-loader">
        <div className="loader-spinner"></div>
        <p>Loading universities from across Pakistan...</p>
      </div>
    );
  }

  return (
    <div className="college-explorer">
      <div className="explorer-hero">
        <button className="hero-back" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 className="hero-title">University Finder</h1>
        <p className="hero-subtitle">
          Discover {universities.length} universities across Pakistan
        </p>
      </div>

      <div className="search-container" ref={searchRef}>
        <div className="search-wrapper">
          <div className="search-icon-img">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="Search by university, city, or program"
            value={searchTerm}
            onChange={handleSearch}
            onFocus={() => searchHistory.length > 0 && setShowHistory(true)}
          />

          {searchTerm && (
            <button
              className="search-clear"
              onClick={() => setSearchTerm("")}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </div>

        {showHistory && searchHistory.length > 0 && (
          <div className="search-history-dropdown">
            <div className="history-header">
              <span>Recent searches</span>
              <button
                className="history-clear-all"
                onClick={() => {
                  localStorage.removeItem("searchHistory");
                  setSearchHistory([]);
                  setShowHistory(false);
                }}
              >
                Clear all
              </button>
            </div>
            {searchHistory.map((term, idx) => (
              <button
                key={idx}
                className="history-item"
                onClick={() => {
                  setSearchTerm(term);
                  setShowHistory(false);
                }}
              >
                <span className="history-icon"></span>
                {term}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="filters-bar">
        <div className="filter-group">
          <select
            className="filter-select valuoo"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.sort().map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {(searchTerm || selectedCity) && (
          <button className="filter-clear" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
      </div>

      <div className="results-header">
        <span className="results-count">
          {filteredUniversities.length} universities found
        </span>
        {searchTerm && (
          <span className="search-term">for "{searchTerm}"</span>
        )}
      </div>

      {error && (
        <div className="error-box">
          <p>{error}</p>
          <button className="error-retry" onClick={fetchUniversities}>
            Try Again
          </button>
        </div>
      )}

      {filteredUniversities.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No universities found</h3>
          <p>Try adjusting your search or filters</p>
          <button className="no-results-clear" onClick={clearFilters}>
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="universities-grid">
          {filteredUniversities.map((uni) => (
            <div key={uni._id} className="uni-card">
              <div className="uni-card-header">
                <h3 className="uni-name">{uni.name}</h3>
                {uni.ranking && (
                  <span className="uni-badge">{uni.ranking}</span>
                )}
              </div>

              <div className="uni-card-body">
                <div className="uni-info">
                  <span>
                    {uni.city || uni.location || "Location not specified"}
                  </span>
                </div>

                {uni.fee && (
                  <div className="uni-info">
                    <span>{uni.fee}</span>
                  </div>
                )}

                {uni.acceptanceRate && (
                  <div className="uni-info">
                    <span>Acceptance: {uni.acceptanceRate}</span>
                  </div>
                )}

                {uni.programs && uni.programs.length > 0 && (
                  <div className="uni-programs">
                    <p className="programs-label">Programs offered:</p>
                    <div className="program-tags">
                      {uni.programs.map((program, idx) => (
                        <span key={idx} className="program-tag">
                          {program}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="uni-card-footer">
                <div className="button-group">
                  <button
                    className="uni-button view-programs okkbut"
                    onClick={() => onViewPrograms(uni._id, uni.name)}
                  >
                    View Programs
                  </button>

                  <button
                    className="uni-button add-shortlist okkbut"
                    onClick={() => handleAddToShortlist(uni)}
                  >
                    Shortlist
                  </button>

                  {uni.website && (
                    <a
                      href={uni.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="uni-button website okk"
                    >
                      Website
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CollegeExplorer;