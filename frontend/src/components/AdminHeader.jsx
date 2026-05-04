// frontend/components/AdminHeader.jsx - CREATE NEW FILE
import React from 'react';
import './AdminHeader.css';

const AdminHeader = ({ user, onLogout, unreadCount, onNotificationClick }) => {
  return (
    <header className="dashboard-header admin-header">
      <div className="header-left">
        <h1>Admin Dashboard</h1>
        <p className="welcome-text">Welcome back, {user?.name || 'Admin'}</p>
      </div>
      
      <div className="header-right">  
        <div className="user-info">
          <div className="user-avatar">
            <i className="fas fa-user-shield"></i>
          </div>
          <div className="user-details">
            <p className="user-name">{user?.name || 'Admin'}</p>
            <p className="user-role">Administrator</p> 
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;






























