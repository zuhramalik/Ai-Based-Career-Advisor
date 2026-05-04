import React, { useState, useEffect } from 'react';
import './PDFReport.css';

const PDFReport = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReportPreview();
  }, []);

  const fetchReportPreview = async () => {
    setLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Please login to view report');
        setLoading(false);
        return;
      }
      
      const response = await fetch('http://localhost:5000/api/report/preview', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setReportData(data.data);
      } else {
        setError(data.message || 'Failed to load report data');
      }
    } catch (error) {
      console.error('Error fetching report preview:', error);
      setError('Failed to load report data');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        alert('Please login to download report');
        setDownloading(false);
        return;
      }
      
      const response = await fetch('http://localhost:5000/api/report/generate-pdf', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }
      
      
      const blob = await response.blob();
      
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `career_report_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      alert('✅ PDF Report downloaded successfully!');
      
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="pdf-report-container">
        <div className="pdf-loading">
          <div className="pdf-spinner"></div>
          <p>Loading your report data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pdf-report-container">
        <div className="pdf-error">
          <i className="fas fa-exclamation-triangle"></i>
          <h3>Error Loading Report</h3>
          <p>{error}</p>
          <button className="pdf-retry-btn" onClick={fetchReportPreview}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const totalItems = (reportData?.careers?.length || 0) + 
                     (reportData?.universities?.length || 0) + 
                     (reportData?.programs?.length || 0);

  if (totalItems === 0) {
    return (
      <div className="pdf-report-container">
        <div className="pdf-empty">
          <i className="fas fa-file-pdf"></i>
          <h2>No Items in Shortlist</h2>
          <p>Your shortlist is empty. Add careers, universities, or programs to generate a PDF report.</p>
          <button className="pdf-browse-btn" onClick={() => window.location.href = '/dashboard'}>
            Browse Recommendations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-report-container">
      {/* Header */}
      <div className="pdf-header">
        <h1 className="pdf-title">
          <i className="fas fa-file-alt"></i> Career Report
        </h1>
        <p className="pdf-subtitle">
          Your personalized career report based on your shortlisted items
        </p>
      </div>

      {/* Stats Cards */}
      <div className="pdf-stats">
        <div className="stat-cardss">
          <i className="fas fa-briefcase"></i>
          <div>
            <h3>{reportData?.careers?.length || 0}</h3>
            <p>Careers</p>
          </div>
        </div>
        <div className="stat-cardss">
          <i className="fas fa-university"></i>
          <div>
            <h3>{reportData?.universities?.length || 0}</h3>
            <p>Universities</p>
          </div>
        </div>
        <div className="stat-cardss">
          <i className="fas fa-graduation-cap"></i>
          <div>
            <h3>{reportData?.programs?.length || 0}</h3>
            <p>Programs</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="pdf-user-info">
        <h3>Student Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <i className="fas fa-user"></i>
            <span>{reportData?.user?.name || 'Not Provided'}</span>
          </div>
          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <span>{reportData?.user?.email || 'Not Provided'}</span>
          </div>
          <div className="info-item">
            <i className="fas fa-calendar"></i>
            <span>Generated: {new Date(reportData?.generatedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Careers Section */}
      {reportData?.careers?.length > 0 && (
        <div className="pdf-section">
          <h2 className="section-title">
            <i className="fas fa-briefcase"></i> Shortlisted Careers
          </h2>
          <div className="pdf-list">
            {reportData.careers.map((career, idx) => (
              <div key={idx} className="pdf-item career-item">
                <div className="item-header">
                  <span className="item-number">{idx + 1}</span>
                  <h3>{career.careerName}</h3>
                  <span className="match-badge">{career.matchScore}% Match</span>
                </div>
                <div className="item-details">
                  <p><strong>Category:</strong> {career.category || 'General'}</p>
                  {career.reasoning && career.reasoning !== '$__parent' && (
                    <p><strong>Why this career?</strong> {career.reasoning}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Universities Section */}
      {reportData?.universities?.length > 0 && (
        <div className="pdf-section">
          <h2 className="section-title">
            <i className="fas fa-university"></i> Shortlisted Universities
          </h2>
          <div className="pdf-list">
            {reportData.universities.map((uni, idx) => (
              <div key={idx} className="pdf-item university-item">
                <div className="item-header">
                  <span className="item-number">{idx + 1}</span>
                  <h3>{uni.name}</h3>
                </div>
                <div className="item-details">
                  <p><strong>Location:</strong> {uni.city || uni.location || 'Not specified'}</p>
                  {uni.ranking && <p><strong>Ranking:</strong> {uni.ranking}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Programs Section */}
      {reportData?.programs?.length > 0 && (
        <div className="pdf-section">
          <h2 className="section-title">
            <i className="fas fa-graduation-cap"></i> Shortlisted Programs
          </h2>
          <div className="pdf-list">
            {reportData.programs.map((program, idx) => (
              <div key={idx} className="pdf-item program-item">
                <div className="item-header">
                  <span className="item-number">{idx + 1}</span>
                  <h3>{program.name}</h3>
                </div>
                <div className="item-details">
                  <p><strong>University:</strong> {program.universityName}</p>
                  <p><strong>Duration:</strong> {program.duration || 'Not specified'}</p>
                  <p><strong>Fee:</strong> {program.fee || 'Not specified'}</p>
                  {program.category && <p><strong>Category:</strong> {program.category}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Download Button */}
      <div className="pdf-actions">
        <button 
          className="pdf-download-btn" 
          onClick={handleDownloadPDF}
          disabled={downloading}
        >
          {downloading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Generating PDF...
            </>
          ) : (
            <>
              <i className="fas fa-download"></i>
              Download PDF Report
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PDFReport;



