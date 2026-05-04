// frontend/components/AdminSidebar.jsx - CREATE NEW FILE
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminSidebar.css';

const AdminSidebar = ({ activeView, setActiveView }) => {
  const navigate = useNavigate();

  return (
    <aside className="dashboard-sidebar admin-sidebar">
      <div className="sidebar-header">
        <img src="/logos.PNG" alt="Site Logo" className="sidebar-logo" />
        <h3 className="sidebar-title">
          Admin <br /> Panel
        </h3>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li 
            className={activeView === 'dashboard' ? 'active' : ''} 
            onClick={() => setActiveView('dashboard')}
          >
            <i className="fas fa-tachometer-alt"></i> Dashboard
          </li>

          <li 
            className={activeView === 'manage-users' ? 'active' : ''} 
            onClick={() => setActiveView('manage-users')}
          >
            <i className="fas fa-users-cog"></i> Manage Users
          </li>

          <li 
            className={activeView === 'manage-universities' ? 'active' : ''} 
            onClick={() => setActiveView('manage-universities')}
          >
            <i className="fas fa-university"></i> Universities
          </li>

          <li 
            className={activeView === 'manage-programs' ? 'active' : ''} 
            onClick={() => setActiveView('manage-programs')}
          >
            <i className="fas fa-graduation-cap"></i> Programs
          </li>

          <li 
            className={activeView === 'reports' ? 'active' : ''} 
            onClick={() => setActiveView('reports')}
          >
            <i className="fas fa-chart-bar"></i> Reports
          </li>

          <li 
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              navigate("/");
            }}
            className="logout-btn"
          >
            <i className="fas fa-sign-out-alt"></i> Logout
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default AdminSidebar;











