import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import ManageUsers from './ManageUsers';
import ManageUniversities from './ManageUniversities';
import ManagePrograms from './ManagePrograms';
import Reports from './Reports'; 
import './AdminDashboard.css';

const AdminDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  
 
  const [activities, setActivities] = useState([]);
  const [activityLoading, setActivityLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/dashboard/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

 
  const fetchActivities = async () => {
    setActivityLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/activities?limit=10', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setActivities(data.activities);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setActivityLoading(false);
    }
  };

  useEffect(() => {
    if (activeView === 'dashboard') {
      fetchStats();
      fetchActivities(); 
    }
  }, [activeView]);

 
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return `${seconds} seconds ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };


  const getActionMessage = (activity) => {
    switch (activity.action) {
      case 'User registered':
        return <strong>{activity.userName}</strong>;
      case 'User logged in':
        return <strong>{activity.userName}</strong>;
      case 'Quiz submitted':
        return <strong>{activity.userName}</strong>;
      case 'Career shortlisted':
        return <strong>{activity.userName}</strong>;
      case 'University shortlisted':
        return <strong>{activity.userName}</strong>;
      case 'Program shortlisted':
        return <strong>{activity.userName}</strong>;
      case 'Profile updated':
        return <strong>{activity.userName}</strong>;
      default:
        return <strong>{activity.userName}</strong>;
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'manage-users':
        return <ManageUsers />;

      case 'manage-universities':
        return <ManageUniversities />;

      case 'manage-programs':
        return <ManagePrograms />;

      case 'reports':
  return <Reports />;

      case 'dashboard':
      default:
        if (loading) {
          return (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading dashboard...</p>
            </div>
          );
        }
        return (
          <div className="admin-dashboard-content">
            <h2 className="dashboard-title">Dashboard Overview</h2>
            
            <div className="stats-cards">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#3498db' }}>
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalUsers || 0}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#2ecc71' }}>
                  <i className="fas fa-user-graduate"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalStudents || 0}</h3>
                  <p>Students</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#e74c3c' }}>
                  <i className="fas fa-user-shield"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalAdmins || 0}</h3>
                  <p>Admins</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#f39c12' }}>
                  <i className="fas fa-file-alt"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalProfiles || 0}</h3>
                  <p>Profiles</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#9b59b6' }}>
                  <i className="fas fa-question-circle"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalQuizResponses || 0}</h3>
                  <p>Quiz Responses</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#1abc9c' }}>
                  <i className="fas fa-university"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalUniversities || 0}</h3>
                  <p>Universities</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#e67e22' }}>
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="stat-info">
                  <h3>{stats?.totalPrograms || 0}</h3>
                  <p>Programs</p>
                </div>
              </div>
            </div>
            
          
            <div className="recent-activity">
              <h3>Recent Activity</h3>
              {activityLoading ? (
                <div className="activity-loading">
                  <div className="activity-spinner"></div>
                  <p>Loading activities...</p>
                </div>
              ) : activities.length === 0 ? (
                <div className="activity-empty">
                  <i className="fas fa-inbox"></i>
                  <p>No recent activities</p>
                </div>
              ) : (
                <div className="activity-list">
                  {activities.map((activity) => (
                    <div key={activity._id} className="activity-item">
                      <div className="activity-icon" style={{ background: activity.iconColor || '#3498db' }}>
                        <i className={activity.icon || 'fas fa-bell'}></i>
                      </div>
                      <div className="activity-details">
                        <p>
                          {getActionMessage(activity)} 
                          <span className="action-text">
                            {activity.action === 'User registered' && ' registered a new account'}
                            {activity.action === 'User logged in' && ' logged in'}
                            {activity.action === 'Quiz submitted' && ' submitted a quiz'}
                            {activity.action === 'Career shortlisted' && ' shortlisted a career'}
                            {activity.action === 'University shortlisted' && ' shortlisted a university'}
                            {activity.action === 'Program shortlisted' && ' shortlisted a program'}
                            {activity.action === 'Profile updated' && ' updated their profile'}
                            {!activity.action?.includes('User') && !activity.action?.includes('Quiz') && ' performed an action'}
                          </span>
                        </p>
                        <span>{formatTimeAgo(activity.createdAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container admin-dashboard-container">
      <AdminSidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="dashboard-main">
        <AdminHeader 
          user={user} 
          onLogout={onLogout}
          unreadCount={unreadCount}
          onNotificationClick={() => setShowNotifications(!showNotifications)}
        />
        <main className="dashboard-main-content admin-main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;