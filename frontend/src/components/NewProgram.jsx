
// NewProgram.jsx - BILKUL SkillDetail KI TARAH (Dashboard ke andar)

import React, { useState, useEffect } from 'react';
import './NewProgram.css';

const NewProgram = ({ universityId, universityName, onBack }) => {
  const [programs, setPrograms] = useState([]);
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

 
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
          eligibility: program.eligibility,
          description: program.description
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Program added to shortlist!');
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
      <div className="newprogram-loader-container">
        <div className="newprogram-loader-spinner"></div>
        <p>Loading programs for {universityName || 'university'}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="newprogram-error-container">
        <div className="newprogram-error-icon"></div>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button className="newprogram-back-button" onClick={onBack}>
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="newprogram-container">
    
      <button className="newprogram-back-btn" onClick={onBack}>
        ← Back to Universities
      </button>
      
    
      <div className="newprogram-university-info">
        <h1 className="newprogram-university-title">
          {universityName || university?.name || 'University'}
        </h1>
        {university && (
          <div className="newprogram-university-meta">
            <span className="newprogram-uni-location">
            
              {university.city || university.location}
            </span>
            {university.ranking && (
              <span className="newprogram-uni-ranking">
                <i className=""></i> {university.ranking}
              </span>
            )}
          </div>
        )}
        <p className="newprogram-programs-count">
          <i className="fas fa-graduation-cap"></i> 
          {programs.length} Programs Offered
        </p>
      </div>


      {programs.length === 0 ? (
        <div className="newprogram-no-programs">
          <div className="newprogram-no-programs-icon"></div>
          <h3>No Programs Found</h3>
          <p>This university hasn't added any programs yet</p>
          <button className="newprogram-back-button" onClick={onBack}>
            ← Back to Universities
          </button>
        </div>
      ) : (
        <div className="newprogram-grid">
          {programs.map((program) => (
            <div key={program._id} className="newprogram-card">
              <div className="newprogram-card-header">
                <h3 className="newprogram-card-title">{program.name}</h3>
                <span className="newprogram-card-category">
                  {program.category || 'General'}
                </span>
              </div>
              
              <div className="newprogram-card-details">
                {program.duration && (
                  <div className="newprogram-detail-item">
                   
                    <span className="newprogram-detail-label">Duration:</span>
                    <span className="newprogram-detail-value">{program.duration}</span>
                  </div>
                )}
                
                {program.fee && (
                  <div className="newprogram-detail-item">
                    
                    <span className="newprogram-detail-label">Fee:</span>
                    <span className="newprogram-detail-value">{program.fee}</span>
                  </div>
                )}
                
                {program.eligibility && (
                  <div className="newprogram-detail-item">
                 
                    <span className="newprogram-detail-label">Eligibility:</span>
                    <span className="newprogram-detail-value">{program.eligibility}</span>
                  </div>
                )}
                
                {program.description && (
                  <div className="newprogram-detail-item newprogram-description">
                  
                    <span className="newprogram-detail-label">Description:</span>
                    <p className="newprogram-detail-text">{program.description}</p>
                  </div>
                )}
              </div>
              
              <div className="newprogram-card-actions">
                <button 
                  className="newprogram-shortlist-btn"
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

export default NewProgram;