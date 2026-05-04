import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Shortlist.css';

const Shortlist = () => {
  const navigate = useNavigate();
  const [universities, setUniversities] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchShortlist();
  }, []);

  const fetchShortlist = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        alert('Please login to view shortlist');
        navigate('/');
        return;
      }
      
      const response = await fetch('http://localhost:5000/api/shortlist', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      console.log('Shortlist data:', data);
      
      if (data.success) {
        setUniversities(data.universities || []);
        setPrograms(data.programs || []);
        setCareers(data.careers || []);
      }
    } catch (error) {
      console.error('Error fetching shortlist:', error);
      alert('Failed to load shortlist');
    } finally {
      setLoading(false);
    }
  };

  const removeCareer = async (careerId, careerName) => {
    if (!window.confirm(`Are you sure you want to remove "${careerName}" from your shortlist?`)) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5000/api/shortlist/career/${encodeURIComponent(careerId)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setCareers(careers.filter(c => c.careerId !== careerId));
        alert(' Removed from shortlist');
      } else {
        alert(data.message || 'Failed to remove');
      }
    } catch (error) {
      console.error('Error removing career:', error);
      alert('Failed to remove');
    }
  };

  const removeUniversity = async (universityId, universityName) => {
    if (!window.confirm(`Are you sure you want to remove "${universityName}" from your shortlist?`)) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5000/api/shortlist/university/${universityId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setUniversities(universities.filter(u => u.universityId?.toString() !== universityId));
        alert(' Removed from shortlist');
      } else {
        alert(data.message || 'Failed to remove');
      }
    } catch (error) {
      console.error('Error removing university:', error);
      alert('Failed to remove');
    }
  };

  
  const removeProgram = async (programId, programName) => {
    if (!window.confirm(`Are you sure you want to remove "${programName}" from your shortlist?`)) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5000/api/shortlist/program/${programId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setPrograms(programs.filter(p => p.programId?.toString() !== programId));
        alert(' Removed from shortlist');
      } else {
        alert(data.message || 'Failed to remove');
      }
    } catch (error) {
      console.error('Error removing program:', error);
      alert('Failed to remove');
    }
  };


  const clearAll = async () => {
    if (!window.confirm('Are you sure you want to clear ALL items from your shortlist?')) return;
    
    for (const uni of universities) {
      await removeUniversity(uni.universityId, uni.name);
    }
    for (const prog of programs) {
      await removeProgram(prog.programId, prog.name);
    }
    for (const career of careers) {
      await removeCareer(career.careerId, career.careerName);
    }
  };

  if (loading) {
    return (
      <div className="shortlist-loading">
        <div className="loader-spinner"></div>
        <p>Loading your shortlist...</p>
      </div>
    );
  }

  const totalItems = universities.length + programs.length + careers.length;

  if (totalItems === 0) {
    return (
      <div className="shortlist-empty">
        <div className="empty-icon">📋</div>
        <h2>Your Shortlist is Empty</h2>
        <p>Start adding careers, universities, and programs to your shortlist</p>
        <button className="browse-btn" onClick={() => navigate('/dashboard')}>
          Browse Recommendations
        </button>
      </div>
    );
  }

  return (
    <div className="shortlist-container">
      <div className="shortlist-header">
        <h1>My Shortlist</h1>
        <div className="header-actions">
          <span className="total-count">{totalItems} items</span>
          <button className="clear-btn" onClick={clearAll}>
            <i className="fas fa-trash"></i> Clear All
          </button>
        </div>
      </div>

      <div className="shortlist-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All ({totalItems})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'careers' ? 'active' : ''}`}
          onClick={() => setActiveTab('careers')}
        >
          Careers ({careers.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'universities' ? 'active' : ''}`}
          onClick={() => setActiveTab('universities')}
        >
          Universities ({universities.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'programs' ? 'active' : ''}`}
          onClick={() => setActiveTab('programs')}
        >
          Programs ({programs.length})
        </button>
      </div>

      <div className="shortlist-content">
        
       
        {(activeTab === 'all' || activeTab === 'careers') && careers.length > 0 && (
          <div className="shortlist-section">
            <h2 className="section-title">
              <i className="fas fa-briefcase"></i> Shortlisted Careers
            </h2>
            <div className="shortlist-grid">
              {careers.map((career, idx) => (
                <div key={career._id || idx} className="shortlist-card career-card">
                  <div className="card-header">
                    <div>
                      <h3>{career.careerName}</h3>
                      <span className="match-score-badge">Match Score: {career.matchScore}%</span>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeCareer(career.careerId, career.careerName)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className="card-body">
                    {career.category && career.category !== '$__parent' && (
                      <div className="card-info">
                      
                        <span>Category: {career.category}</span>
                      </div>
                    )}
                    {career.reasoning && career.reasoning !== '$__parent' && (
                      <div className="card-info reasoning-text">
                       
                        <span>{career.reasoning}</span>
                      </div>
                    )}
                  </div>
                  <div className="card-footer">
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

     
        {(activeTab === 'all' || activeTab === 'universities') && universities.length > 0 && (
          <div className="shortlist-section">
            <h2 className="section-title">
              <i className="fas fa-university"></i> Universities
            </h2>
            <div className="shortlist-grid">
              {universities.map((uni, idx) => (
                <div key={uni._id || idx} className="shortlist-card university-card">
                  <div className="card-header">
                    <h3>{uni.name}</h3>
                    <button 
                      className="remove-btn"
                      onClick={() => removeUniversity(uni.universityId, uni.name)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className="card-body">
                    <div className="card-info">
                  
                      <span>{uni.location || uni.city || 'Location not specified'}</span>
                    </div>
                    {uni.ranking && (
                      <div className="card-info">
                        <span>{uni.ranking}</span>
                      </div>
                    )}
                  </div>
                  <div className="card-footer">
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROGRAMS SECTION */}
        {(activeTab === 'all' || activeTab === 'programs') && programs.length > 0 && (
          <div className="shortlist-section">
            <h2 className="section-title">
              <i className="fas fa-graduation-cap"></i> Programs
            </h2>
            <div className="shortlist-grid">
              {programs.map((program, idx) => (
                <div key={program._id || idx} className="shortlist-card program-card">
                  <div className="card-header">
                    <div>
                      <h3>{program.name}</h3>
                      <span className="university-name">{program.universityName}</span>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeProgram(program.programId, program.name)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className="card-body">
                    {program.duration && (
                      <div className="card-info">
                        <span>Duration: {program.duration}</span>
                      </div>
                    )}
                    {program.fee && (
                      <div className="card-info">
                        <span>Fee: {program.fee}</span>
                      </div>
                    )}
                    {program.category && (
                      <div className="card-info">
                        <span>Category: {program.category}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shortlist;