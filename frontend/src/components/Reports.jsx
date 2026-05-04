import React, { useState, useEffect } from 'react';
import './Reports.css';

const Reports = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/reports/analytics', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      
      if (data.success) {
        setAnalytics(data.analytics);
      } else {
        setError(data.message || 'Failed to load analytics');
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

const exportReport = async () => {
  setExporting(true);
  try {
    const token = localStorage.getItem('token');
    
    // Download PDF instead of JSON
    const response = await fetch('http://localhost:5000/api/admin/reports/export-pdf', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to generate PDF');
    }
   
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin_report_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert(' PDF Report downloaded successfully!');
    
  } catch (error) {
    console.error('Export error:', error);
    alert(' Failed to export PDF report. Please try again.');
  } finally {
    setExporting(false);
  }
};



  if (loading) {
    return (
      <div className="reports-loading">
        <div className="loading-spinner"></div>
        <p>Loading analytics data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reports-error">
        <i className="fas fa-exclamation-triangle"></i>
        <h3>Error Loading Data</h3>
        <p>{error}</p>
        <button onClick={fetchAnalytics} className="retry-btn">Try Again</button>
      </div>
    );
  }

  return (
    <div className="reports-container">
     
      <div className="reports-header">
        <div className="header-content">
          <h1 className="reports-title">
            <i className="fas fa-chart-line"></i> Analytics & Reports
          </h1>
          <p className="reports-subtitle">
            View system analytics, user insights, and performance metrics
          </p>
        </div>
        <button className="export-btn" onClick={exportReport} disabled={exporting}>
          {exporting ? (
            <><i className="fas fa-spinner fa-spin"></i> Exporting...</>
          ) : (
            <><i className="fas fa-download"></i> Export Report</>
          )}
        </button>
      </div>

      <div className="reports-tabs">
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <i className="fas fa-chart-pie"></i> Overview
        </button>
        <button className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          <i className="fas fa-users"></i> Users
        </button>
        <button className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`} onClick={() => setActiveTab('quiz')}>
          <i className="fas fa-tasks"></i> Quiz Analytics
        </button>
        <button className={`tab-btn ${activeTab === 'shortlists' ? 'active' : ''}`} onClick={() => setActiveTab('shortlists')}>
          <i className="fas fa-bookmark"></i> Shortlists
        </button>
        <button className={`tab-btn ${activeTab === 'activities' ? 'active' : ''}`} onClick={() => setActiveTab('activities')}>
          <i className="fas fa-history"></i> Activities
        </button>
      </div>

   
      {activeTab === 'overview' && analytics && (
        <div className="tab-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue"><i className="fas fa-users"></i></div>
              <div className="stat-info">
                <h3>{analytics.users?.total || 0}</h3>
                <p>Total Users</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><i className="fas fa-user-graduate"></i></div>
              <div className="stat-info">
                <h3>{analytics.users?.students || 0}</h3>
                <p>Students</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon purple"><i className="fas fa-university"></i></div>
              <div className="stat-info">
                <h3>{analytics.universities?.total || 0}</h3>
                <p>Universities</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange"><i className="fas fa-graduation-cap"></i></div>
              <div className="stat-info">
                <h3>{analytics.universities?.totalPrograms || 0}</h3>
                <p>Programs</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon teal"><i className="fas fa-tasks"></i></div>
              <div className="stat-info">
                <h3>{analytics.quiz?.total || 0}</h3>
                <p>Quiz Submissions</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon pink"><i className="fas fa-bookmark"></i></div>
              <div className="stat-info">
                <h3>{(analytics.shortlists?.careers || 0) + (analytics.shortlists?.universities || 0)}</h3>
                <p>Total Shortlists</p>
              </div>
            </div>
          </div>

  
          <div className="chart-container">
            <h3>User Growth (Last 7 Days)</h3>
            <div className="bar-chart">
              {analytics.users?.growth?.map((item, idx) => {
                const maxCount = Math.max(...(analytics.users?.growth?.map(g => g.count) || [1]), 1);
                return (
                  <div key={idx} className="bar-item">
                    <div className="bar" style={{ height: `${(item.count / maxCount) * 100}%` }}>
                      <span>{item.count}</span>
                    </div>
                    <span className="bar-label">{item.date}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="chart-container">
            <h3>Average Interest Scores by Category</h3>
            <div className="scores-grid">
              {analytics.quiz?.categoryScores && Object.entries(analytics.quiz.categoryScores).map(([category, score]) => (
                <div key={category} className="score-item">
                  <div className="score-label">{category}</div>
                  <div className="score-bar-container">
                    <div className="score-bar" style={{ width: `${score}%`, background: getCategoryColor(category) }}>
                      <span>{score}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && analytics && (
        <div className="tab-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue"><i className="fas fa-users"></i></div>
              <div className="stat-info">
                <h3>{analytics.users?.total || 0}</h3>
                <p>Total Users</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><i className="fas fa-user-graduate"></i></div>
              <div className="stat-info">
                <h3>{analytics.users?.students || 0}</h3>
                <p>Students</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon red"><i className="fas fa-user-shield"></i></div>
              <div className="stat-info">
                <h3>{analytics.users?.admins || 0}</h3>
                <p>Admins</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange"><i className="fas fa-chart-line"></i></div>
              <div className="stat-info">
                <h3>{analytics.users?.newLast30Days || 0}</h3>
                <p>New Users (30 days)</p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Profile Completion</h3>
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${analytics.profiles?.completionRate || 0}%` }}>
                {analytics.profiles?.completionRate || 0}%
              </div>
            </div>
            <p>{analytics.profiles?.total || 0} out of {analytics.users?.total || 0} users have completed profiles</p>
          </div>

          <div className="info-card">
            <h3>Education Level Distribution</h3>
            <div className="list-items">
              {analytics.profiles?.educationLevels?.map((item, idx) => (
                <div key={idx} className="list-item">
                  <span>{item.level}</span>
                  <span className="badge">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

 
      {activeTab === 'quiz' && analytics && (
        <div className="tab-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple"><i className="fas fa-tasks"></i></div>
              <div className="stat-info">
                <h3>{analytics.quiz?.total || 0}</h3>
                <p>Total Submissions</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon teal"><i className="fas fa-percent"></i></div>
              <div className="stat-info">
                <h3>{analytics.quiz?.completionRate || 0}%</h3>
                <p>Completion Rate</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue"><i className="fas fa-users"></i></div>
              <div className="stat-info">
                <h3>{analytics.quiz?.totalParticipants || 0}</h3>
                <p>Participants</p>
              </div>
            </div>
          </div>

          <div className="chart-container">
            <h3>Average Scores by Category</h3>
            <div className="scores-grid">
              {analytics.quiz?.categoryScores && Object.entries(analytics.quiz.categoryScores).map(([category, score]) => (
                <div key={category} className="score-item">
                  <div className="score-label">{category}</div>
                  <div className="score-bar-container">
                    <div className="score-bar" style={{ width: `${score}%`, background: getCategoryColor(category) }}>
                      <span>{score}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}


      {activeTab === 'shortlists' && analytics && (
        <div className="tab-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon orange"><i className="fas fa-briefcase"></i></div>
              <div className="stat-info">
                <h3>{analytics.shortlists?.careers || 0}</h3>
                <p>Career Shortlists</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><i className="fas fa-university"></i></div>
              <div className="stat-info">
                <h3>{analytics.shortlists?.universities || 0}</h3>
                <p>University Shortlists</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue"><i className="fas fa-graduation-cap"></i></div>
              <div className="stat-info">
                <h3>{analytics.shortlists?.programs || 0}</h3>
                <p>Program Shortlists</p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Top Shortlisted Careers</h3>
            <div className="list-items">
              {analytics.shortlists?.topCareers?.map((career, idx) => (
                <div key={idx} className="list-item">
                  <span>{idx + 1}. {career.name}</span>
                  <span className="badge">{career.count} shortlists</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}


      {activeTab === 'activities' && analytics && (
        <div className="tab-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue"><i className="fas fa-history"></i></div>
              <div className="stat-info">
                <h3>{analytics.activities?.total || 0}</h3>
                <p>Total Activities</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green"><i className="fas fa-calendar-week"></i></div>
              <div className="stat-info">
                <h3>{analytics.activities?.lastWeek || 0}</h3>
                <p>Last 7 Days</p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Recent Activities</h3>
            <div className="activity-list">
              {analytics.activities?.recent?.map((activity, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-icon" style={{ background: activity.iconColor || '#3498db' }}>
                    <i className={activity.icon || 'fas fa-bell'}></i>
                  </div>
                  <div className="activity-details">
                    <p><strong>{activity.userName}</strong> {activity.action}</p>
                    <span>{new Date(activity.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="info-card">
            <h3>Activity by Type</h3>
            <div className="list-items">
              {analytics.activities?.byType?.map((item, idx) => (
                <div key={idx} className="list-item">
                  <span>{item.type}</span>
                  <span className="badge">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const getCategoryColor = (category) => {
  const colors = {
    CS: '#3b82f6',
    Engineering: '#f59e0b',
    Medical: '#ef4444',
    Business: '#10b981',
    Arts: '#8b5cf6'
  };
  return colors[category] || '#6b7280';
};

export default Reports;