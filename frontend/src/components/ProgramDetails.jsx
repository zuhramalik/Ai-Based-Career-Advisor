import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ProgramDetails.css';

const ProgramDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [programs, setPrograms] = useState([]);
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const searchParams = new URLSearchParams(location.search);
  const universityId = searchParams.get('universityId');
  const universityName = searchParams.get('name');

  useEffect(() => {
    if (!universityId) {
      setError('No university selected');
      setLoading(false);
      return;
    }
    fetchPrograms();
    fetchUniversityDetails();
  }, [universityId]);

  const fetchPrograms = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/programs/university/${universityId}`);
      const data = await response.json();
      
      console.log("Programs data:", data); 
      
      if (data.success) {
        setPrograms(data.programs);
      } else {
        setPrograms([]);
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load programs');
    }
  };

  const fetchUniversityDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/universities/${universityId}`);
      if (response.ok) {
        const data = await response.json();
        setUniversity(data);
      }
    } catch (err) {
      console.error('Error fetching university:', err);
    } finally {
      setLoading(false);
    }
  };

  
  const handleAddToShortlist = async (program) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login to add to shortlist');
      return;
    }
    
    try {
      const response = await fetch('http://localhost:5000/api/shortlist/program', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          programId: program._id,
          name: program.name,
          universityName: universityName || university?.name,
          duration: program.duration,
          fee: program.fee,
          category: program.category,
          eligibility:program.eligibility,  
          description: program.description
          
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert(' Program added to shortlist!');
      } else {
        alert(data.message || ' Already in shortlist!');
      }
    } catch (err) {
      console.error('Error:', err);
      alert('Failed to add to shortlist');
    }
  };

  if (loading) {
    return (
      <div className="programs-loader">
        <div className="loader-spinner"></div>
        <p>Loading programs for {universityName || 'university'}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="programs-error">
        <div className="error-icon"></div>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="programs-container">
      <div className="programs-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Universities
        </button>
        
        <div className="university-info-header">
          <h1 className="university-title">
            {universityName || university?.name || 'University'}
          </h1>
          {university && (
            <div className="university-meta">
              <span className="uni-location">
                <i className="fas fa-map-marker-alt"></i> {university.city || university.location}
              </span>
              {university.ranking && (
                <span className="uni-ranking">
                  <i className="fas fa-trophy"></i> {university.ranking}
                </span>
              )}
            </div>
          )}
          <p className="programs-count">
            <i className="fas fa-graduation-cap"></i> {programs.length} Programs Offered
          </p>
        </div>
      </div>

      {programs.length === 0 ? (
        <div className="no-programs">
          <div className="no-programs-icon"></div>
          <h3>No Programs Found</h3>
          <p>This university hasn't added any programs yet</p>
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Back to Universities
          </button>
        </div>
      ) : (
        <div className="programs-grid">
          {programs.map((program) => (
            <div key={program._id} className="program-card">
              <div className="program-header">
                <h3 className="program-name">{program.name}</h3>
                <span className="program-category">{program.category || 'General'}</span>
              </div>
              
              <div className="program-details">
                {program.duration && (
                  <div className="detail-item">
                    <i className="fas fa-clock detail-icon"></i>
                    <span className="detail-label">Duration:</span>
                    <span className="detail-value">{program.duration}</span>
                  </div>
                )}
                
                {program.fee && (
                  <div className="detail-item">
                    <i className="fas fa-money-bill-wave detail-icon"></i>
                    <span className="detail-label">Fee:</span>
                    <span className="detail-value">{program.fee}</span>
                  </div>
                )}
                
                {program.eligibility && (
                  <div className="detail-item">
                    <i className="fas fa-check-circle detail-icon"></i>
                    <span className="detail-label">Eligibility:</span>
                    <span className="detail-value">{program.eligibility}</span>
                  </div>
                )}
                
                {program.description && (
                  <div className="detail-item description">
                    <i className="fas fa-align-left detail-icon"></i>
                    <span className="detail-label">Description:</span>
                    <p className="detail-value description-text">{program.description}</p>
                  </div>
                )}
              </div>
              
              <div className="program-actions">
                <button 
                  className="shortlist-btn"
                  onClick={() => handleAddToShortlist(program)}
                >
                  <i className="fas fa-bookmark"></i> Add to Shortlist
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProgramDetails;

