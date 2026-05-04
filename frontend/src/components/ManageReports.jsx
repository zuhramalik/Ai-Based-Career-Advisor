// // frontend/components/ManageReports.jsx
// import React, { useState, useEffect } from 'react';
// import './ManageUsers.css'; // Same CSS use karenge

// const ManageReports = () => {
//   const [stats, setStats] = useState(null);
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [dateRange, setDateRange] = useState('week');
//   const [activeTab, setActiveTab] = useState('overview');

//   // Fetch reports data
//   const fetchReportsData = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem('token');
      
//       // Fetch dashboard stats
//       const statsResponse = await fetch('http://localhost:5000/api/admin/dashboard/stats', {
//         headers: { 'Authorization': `Bearer ${token}` }
//       });
//       const statsData = await statsResponse.json();
      
//       // Fetch recent activities
//       const activitiesResponse = await fetch('http://localhost:5000/api/admin/recent-activities', {
//         headers: { 'Authorization': `Bearer ${token}` }
//       });
//       const activitiesData = await activitiesResponse.json();
      
//       if (statsData.success) {
//         setStats(statsData.stats);
//       }
      
//       if (activitiesData.success) {
//         setActivities(activitiesData.activities || []);
//       }
      
//     } catch (error) {
//       console.error('Error fetching reports:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchReportsData();
    
//     // Refresh every 30 seconds
//     const interval = setInterval(fetchReportsData, 30000);
//     return () => clearInterval(interval);
//   }, []);

//   // Format date
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffMs = now - date;
//     const diffMins = Math.floor(diffMs / 60000);
//     const diffHours = Math.floor(diffMs / 3600000);
//     const diffDays = Math.floor(diffMs / 86400000);

//     if (diffMins < 1) return 'Just now';
//     if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ' ago'}`;
//     if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ' ago'}`;
//     if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ' ago'}`;
//     return date.toLocaleDateString();
//   };

//   // Get activity icon
//   const getActivityIcon = (type) => {
//     switch(type) {
//       case 'user_registered': return 'fa-user-plus';
//       case 'quiz_submitted': return 'fa-question-circle';
//       case 'university_added': return 'fa-university';
//       case 'program_added': return 'fa-graduation-cap';
//       default: return 'fa-bell';
//     }
//   };

//   if (loading) {
//     return <div className="loading">Loading reports...</div>;
//   }

//   return (
//     <div className="manage-users-container">
//       {/* Header with Title and Date Range Selector */}
//       <div className="users-header">
//         <div>
//           <h2>Analytics & Reports</h2>
//           <p style={{ color: '#666', margin: '5px 0 0 0', fontSize: '14px' }}>
//             Monitor platform performance and user activity
//           </p>
//         </div>
        
//         <div style={{ display: 'flex', gap: '10px' }}>
//           <select 
//             className="filter-select"
//             value={dateRange}
//             onChange={(e) => setDateRange(e.target.value)}
//             style={{ width: '150px' }}
//           >
//             <option value="day">Last 24 Hours</option>
//             <option value="week">Last 7 Days</option>
//             <option value="month">Last 30 Days</option>
//             <option value="quarter">Last 90 Days</option>
//             <option value="year">This Year</option>
//           </select>
          
//           <button 
//             className="btn-add-user"
//             onClick={() => alert('Exporting report...')}
//             style={{ background: '#10b981' }}
//           >
//             <i className="fas fa-download"></i> Export PDF
//           </button>
//         </div>
//       </div>

//       {/* Stats Cards Row */}
//       <div style={{ 
//         display: 'grid', 
//         gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
//         gap: '20px',
//         marginBottom: '30px'
//       }}>
//         <div className="stat-card" style={{ padding: '20px' }}>
//           <div className="stat-icon" style={{ background: '#3498db' }}>
//             <i className="fas fa-users"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{stats?.totalUsers || 0}</h3>
//             <p>Total Users</p>
//           </div>
//         </div>

//         <div className="stat-card" style={{ padding: '20px' }}>
//           <div className="stat-icon" style={{ background: '#2ecc71' }}>
//             <i className="fas fa-user-graduate"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{stats?.totalStudents || 0}</h3>
//             <p>Students</p>
//           </div>
//         </div>

//         <div className="stat-card" style={{ padding: '20px' }}>
//           <div className="stat-icon" style={{ background: '#f39c12' }}>
//             <i className="fas fa-university"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{stats?.totalUniversities || 0}</h3>
//             <p>Universities</p>
//           </div>
//         </div>

//         <div className="stat-card" style={{ padding: '20px' }}>
//           <div className="stat-icon" style={{ background: '#9b59b6' }}>
//             <i className="fas fa-graduation-cap"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{stats?.totalPrograms || 0}</h3>
//             <p>Programs</p>
//           </div>
//         </div>

//         <div className="stat-card" style={{ padding: '20px' }}>
//           <div className="stat-icon" style={{ background: '#e74c3c' }}>
//             <i className="fas fa-question-circle"></i>
//           </div>
//           <div className="stat-info">
//             <h3>{stats?.totalQuizResponses || 0}</h3>
//             <p>Quiz Responses</p>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div style={{ 
//         display: 'flex', 
//         gap: '10px', 
//         marginBottom: '20px',
//         borderBottom: '2px solid #e0e0e0',
//         paddingBottom: '10px'
//       }}>
//         <button
//           className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
//           onClick={() => setActiveTab('overview')}
//           style={{
//             padding: '10px 20px',
//             border: 'none',
//             background: activeTab === 'overview' ? '#3498db' : '#f0f0f0',
//             color: activeTab === 'overview' ? 'white' : '#333',
//             borderRadius: '5px',
//             cursor: 'pointer',
//             fontWeight: '500'
//           }}
//         >
//           Overview
//         </button>
//         <button
//           className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
//           onClick={() => setActiveTab('users')}
//           style={{
//             padding: '10px 20px',
//             border: 'none',
//             background: activeTab === 'users' ? '#3498db' : '#f0f0f0',
//             color: activeTab === 'users' ? 'white' : '#333',
//             borderRadius: '5px',
//             cursor: 'pointer',
//             fontWeight: '500'
//           }}
//         >
//           User Activity
//         </button>
//         <button
//           className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
//           onClick={() => setActiveTab('content')}
//           style={{
//             padding: '10px 20px',
//             border: 'none',
//             background: activeTab === 'content' ? '#3498db' : '#f0f0f0',
//             color: activeTab === 'content' ? 'white' : '#333',
//             borderRadius: '5px',
//             cursor: 'pointer',
//             fontWeight: '500'
//           }}
//         >
//           Content Stats
//         </button>
//       </div>

//       {/* Tab Content */}
//       {activeTab === 'overview' && (
//         <>
//           {/* Recent Activity Section */}
//           <div className="recent-activity" style={{ marginTop: '20px' }}>
//             <h3>Recent Activity</h3>
//             <div className="activity-list">
//               {activities.length > 0 ? (
//                 activities.map((activity, index) => (
//                   <div key={activity._id || index} className="activity-item">
//                     <i 
//                       className={`fas ${getActivityIcon(activity.type)} activity-icon`}
//                       style={{ background: '#3498db' }}
//                     ></i>
//                     <div>
//                       <p><strong>{activity.message}</strong></p>
//                       <span>{formatDate(activity.timestamp)}</span>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="activity-item">
//                   <i className="fas fa-info-circle activity-icon" style={{ background: '#95a5a6' }}></i>
//                   <div>
//                     <p><strong>No recent activity</strong></p>
//                     <span>System is idle</span>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Quick Stats Grid */}
//           <div style={{ 
//             display: 'grid', 
//             gridTemplateColumns: 'repeat(3, 1fr)', 
//             gap: '20px',
//             marginTop: '30px'
//           }}>
//             <div style={{ 
//               background: 'white', 
//               padding: '20px', 
//               borderRadius: '10px',
//               border: '1px solid #e0e0e0'
//             }}>
//               <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>User Growth</h4>
//               <div style={{ textAlign: 'center' }}>
//                 <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#27ae60' }}>
//                   +{Math.floor(Math.random() * 20) + 5}%
//                 </span>
//                 <p style={{ color: '#666', margin: '10px 0 0 0' }}>This month</p>
//               </div>
//             </div>

//             <div style={{ 
//               background: 'white', 
//               padding: '20px', 
//               borderRadius: '10px',
//               border: '1px solid #e0e0e0'
//             }}>
//               <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>Content Added</h4>
//               <div style={{ textAlign: 'center' }}>
//                 <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#e67e22' }}>
//                   +{stats?.newPrograms || 12}
//                 </span>
//                 <p style={{ color: '#666', margin: '10px 0 0 0' }}>New programs</p>
//               </div>
//             </div>

//             <div style={{ 
//               background: 'white', 
//               padding: '20px', 
//               borderRadius: '10px',
//               border: '1px solid #e0e0e0'
//             }}>
//               <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>Quiz Activity</h4>
//               <div style={{ textAlign: 'center' }}>
//                 <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#3498db' }}>
//                   {stats?.totalQuizResponses || 0}
//                 </span>
//                 <p style={{ color: '#666', margin: '10px 0 0 0' }}>Total responses</p>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {activeTab === 'users' && (
//         <div className="users-table-container">
//           <table className="users-table">
//             <thead>
//               <tr>
//                 <th>User Type</th>
//                 <th>Count</th>
//                 <th>Percentage</th>
//                 <th>Growth</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>Students</td>
//                 <td><strong>{stats?.totalStudents || 0}</strong></td>
//                 <td>
//                   {stats?.totalUsers ? 
//                     Math.round((stats.totalStudents / stats.totalUsers) * 100) : 0}%
//                 </td>
//                 <td style={{ color: '#27ae60' }}>+12%</td>
//               </tr>
//               <tr>
//                 <td>Admins</td>
//                 <td><strong>{stats?.totalAdmins || 0}</strong></td>
//                 <td>
//                   {stats?.totalUsers ? 
//                     Math.round((stats.totalAdmins / stats.totalUsers) * 100) : 0}%
//                 </td>
//                 <td style={{ color: '#3498db' }}>+0%</td>
//               </tr>
//               <tr>
//                 <td>Counselors</td>
//                 <td><strong>{stats?.totalCounselors || 0}</strong></td>
//                 <td>
//                   {stats?.totalUsers ? 
//                     Math.round((stats.totalCounselors / stats.totalUsers) * 100) : 0}%
//                 </td>
//                 <td style={{ color: '#e67e22' }}>+5%</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       )}

//       {activeTab === 'content' && (
//         <div className="users-table-container">
//           <table className="users-table">
//             <thead>
//               <tr>
//                 <th>Content Type</th>
//                 <th>Total Count</th>
//                 <th>Added This Month</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>Universities</td>
//                 <td><strong>{stats?.totalUniversities || 0}</strong></td>
//                 <td>+{stats?.newUniversities || 3}</td>
//                 <td><span style={{ color: '#27ae60' }}>Active</span></td>
//               </tr>
//               <tr>
//                 <td>Programs</td>
//                 <td><strong>{stats?.totalPrograms || 0}</strong></td>
//                 <td>+{stats?.newPrograms || 12}</td>
//                 <td><span style={{ color: '#27ae60' }}>Active</span></td>
//               </tr>
//               <tr>
//                 <td>Quiz Questions</td>
//                 <td><strong>{stats?.totalQuestions || 150}</strong></td>
//                 <td>+10</td>
//                 <td><span style={{ color: '#27ae60' }}>Active</span></td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageReports;




// // frontend/components/ManageReports.jsx
// import React, { useState } from 'react';
// import './ManageReports.css';

// const ManageReports = () => {
//   const [activeTab, setActiveTab] = useState('overview');
//   const [selectedPeriod, setSelectedPeriod] = useState('week');

//   // Mock data for demonstration (will be replaced with API data)
//   const stats = {
//     totalUsers: 1250,
//     totalStudents: 1150,
//     totalAdmins: 8,
//     totalUniversities: 45,
//     totalPrograms: 320,
//     totalQuizResponses: 2450,
//     newUsersThisMonth: 128,
//     newUniversitiesThisMonth: 5,
//     newProgramsThisMonth: 23
//   };

//   return (
//     <div className="reports-container">
//       {/* Header Section */}
//       <div className="reports-header">
//         <div className="header-left">
//           <h1 className="page-title">Analytics & Reports</h1>
//           <p className="page-description">
//             Monitor platform performance, user activity, and system metrics
//           </p>
//           <div className="development-badge">
//             <span className="badge-icon"></span>
//             <span className="badge-text">Under Development - Coming Soon</span>
//           </div>
//         </div>
        
//         <div className="header-actions">
//           <select 
//             className="period-select"
//             value={selectedPeriod}
//             onChange={(e) => setSelectedPeriod(e.target.value)}
//           >
//             <option value="today">Today</option>
//             <option value="week">This Week</option>
//             <option value="month">This Month</option>
//             <option value="quarter">This Quarter</option>
//             <option value="year">This Year</option>
//           </select>
          
//           <button className="export-btn" disabled>
//             <i className="fas fa-download"></i>
//             Export Report
//           </button>
//         </div>
//       </div>

//       {/* Coming Soon Banner */}
//       <div className="coming-soon-banner">
//         <div className="banner-content">
//           <i className="fas fa-chart-line banner-icon"></i>
//           <h2>Advanced Analytics Coming Soon</h2>
//           <p>
//             The reports module is currently in development. Soon you'll be able to:
//           </p>
//           <ul className="feature-list">
//             <li><i className="fas fa-check-circle"></i> Track user registration trends</li>
//             <li><i className="fas fa-check-circle"></i> Monitor university and program additions</li>
//             <li><i className="fas fa-check-circle"></i> Analyze quiz completion statistics</li>
//             <li><i className="fas fa-check-circle"></i> View user activity logs in real-time</li>
//             <li><i className="fas fa-check-circle"></i> Generate custom date-range reports</li>
//             <li><i className="fas fa-check-circle"></i> Export data in PDF and Excel formats</li>
//           </ul>
//         </div>
//       </div>

//       {/* Quick Stats Preview */}
//       <div className="stats-preview">
//         <h3 className="preview-title">Current Platform Statistics</h3>
//         <div className="preview-grid">
//           <div className="preview-card">
//             <div className="preview-icon users">
//               <i className="fas fa-users"></i>
//             </div>
//             <div className="preview-info">
//               <span className="preview-label">Total Users</span>
//               <span className="preview-value">{stats.totalUsers.toLocaleString()}</span>
//             </div>
//           </div>

//           <div className="preview-card">
//             <div className="preview-icon students">
//               <i className="fas fa-user-graduate"></i>
//             </div>
//             <div className="preview-info">
//               <span className="preview-label">Students</span>
//               <span className="preview-value">{stats.totalStudents.toLocaleString()}</span>
//             </div>
//           </div>

//           <div className="preview-card">
//             <div className="preview-icon universities">
//               <i className="fas fa-university"></i>
//             </div>
//             <div className="preview-info">
//               <span className="preview-label">Universities</span>
//               <span className="preview-value">{stats.totalUniversities}</span>
//             </div>
//           </div>

//           <div className="preview-card">
//             <div className="preview-icon programs">
//               <i className="fas fa-graduation-cap"></i>
//             </div>
//             <div className="preview-info">
//               <span className="preview-label">Programs</span>
//               <span className="preview-value">{stats.totalPrograms}</span>
//             </div>
//           </div>

//           <div className="preview-card">
//             <div className="preview-icon quizzes">
//               <i className="fas fa-question-circle"></i>
//             </div>
//             <div className="preview-info">
//               <span className="preview-label">Quiz Responses</span>
//               <span className="preview-value">{stats.totalQuizResponses.toLocaleString()}</span>
//             </div>
//           </div>

//           <div className="preview-card">
//             <div className="preview-icon growth">
//               <i className="fas fa-chart-line"></i>
//             </div>
//             <div className="preview-info">
//               <span className="preview-label">New This Month</span>
//               <span className="preview-value">+{stats.newUsersThisMonth}</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Tabs for different report types */}
//       <div className="reports-tabs">
//         <button 
//           className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
//           onClick={() => setActiveTab('overview')}
//         >
//           <i className="fas fa-chart-pie"></i>
//           Overview
//         </button>
//         <button 
//           className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
//           onClick={() => setActiveTab('users')}
//         >
//           <i className="fas fa-users"></i>
//           User Reports
//         </button>
//         <button 
//           className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
//           onClick={() => setActiveTab('content')}
//         >
//           <i className="fas fa-university"></i>
//           Content Reports
//         </button>
//         <button 
//           className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
//           onClick={() => setActiveTab('activity')}
//         >
//           <i className="fas fa-history"></i>
//           Activity Logs
//         </button>
//       </div>

//       {/* Tab Content - Placeholder with development message */}
//       <div className="tab-content">
//         {activeTab === 'overview' && (
//           <div className="development-placeholder">
//             <div className="placeholder-icon"></div>
//             <h3>Overview Reports - Coming Soon</h3>
//             <p>
//               This section will display comprehensive platform analytics including:
//             </p>
//             <ul>
//               <li>User growth trends over time</li>
//               <li>Content addition metrics</li>
//               <li>Engagement statistics</li>
//               <li>Performance indicators</li>
//             </ul>
//             <div className="placeholder-footer">
//               <i className="fas fa-code-branch"></i>
//               <span>In Development - Full implementation in next update</span>
//             </div>
//           </div>
//         )}

//         {activeTab === 'users' && (
//           <div className="development-placeholder">
//             <div className="placeholder-icon">👥</div>
//             <h3>User Reports - Coming Soon</h3>
//             <p>
//               Detailed user analytics including:
//             </p>
//             <ul>
//               <li>Registration trends by date</li>
//               <li>User role distribution</li>
//               <li>Active vs inactive users</li>
//               <li>Demographic insights</li>
//             </ul>
//             <div className="placeholder-footer">
//               <i className="fas fa-code-branch"></i>
//               <span>In Development - Full implementation in next update</span>
//             </div>
//           </div>
//         )}

//         {activeTab === 'content' && (
//           <div className="development-placeholder">
//             <div className="placeholder-icon"></div>
//             <h3>Content Reports - Coming Soon</h3>
//             <p>
//               University and program analytics including:
//             </p>
//             <ul>
//               <li>Universities added over time</li>
//               <li>Program distribution by category</li>
//               <li>Most viewed universities</li>
//               <li>Content growth metrics</li>
//             </ul>
//             <div className="placeholder-footer">
//               <i className="fas fa-code-branch"></i>
//               <span>In Development - Full implementation in next update</span>
//             </div>
//           </div>
//         )}

//         {activeTab === 'activity' && (
//           <div className="development-placeholder">
//             <div className="placeholder-icon">📋</div>
//             <h3>Activity Logs - Coming Soon</h3>
//             <p>
//               User activity tracking including:
//             </p>
//             <ul>
//               <li>Login history</li>
//               <li>Quiz completion records</li>
//               <li>Profile updates</li>
//               <li>Search patterns</li>
//             </ul>
//             <div className="placeholder-footer">
//               <i className="fas fa-code-branch"></i>
//               <span>In Development - Full implementation in next update</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Recent Activity Preview */}
//       <div className="recent-activity-section">
//         <h3 className="section-title">
//           Recent Platform Activity
//           <span className="preview-badge">Preview</span>
//         </h3>
//         <div className="activity-preview-list">
//           <div className="activity-preview-item">
//             <div className="activity-icon-wrapper" style={{ background: '#3498db20' }}>
//               <i className="fas fa-user-plus" style={{ color: '#3498db' }}></i>
//             </div>
//             <div className="activity-preview-content">
//               <p><strong>New user registered</strong></p>
//               <span className="activity-time">2 minutes ago</span>
//             </div>
//           </div>
//           <div className="activity-preview-item">
//             <div className="activity-icon-wrapper" style={{ background: '#9b59b620' }}>
//               <i className="fas fa-question-circle" style={{ color: '#9b59b6' }}></i>
//             </div>
//             <div className="activity-preview-content">
//               <p><strong>Quiz submitted by student</strong></p>
//               <span className="activity-time">15 minutes ago</span>
//             </div>
//           </div>
//           <div className="activity-preview-item">
//             <div className="activity-icon-wrapper" style={{ background: '#27ae6020' }}>
//               <i className="fas fa-university" style={{ color: '#27ae60' }}></i>
//             </div>
//             <div className="activity-preview-content">
//               <p><strong>New university added: COMSATS Lahore</strong></p>
//               <span className="activity-time">1 hour ago</span>
//             </div>
//           </div>
//           <div className="activity-preview-item">
//             <div className="activity-icon-wrapper" style={{ background: '#e67e2220' }}>
//               <i className="fas fa-graduation-cap" style={{ color: '#e67e22' }}></i>
//             </div>
//             <div className="activity-preview-content">
//               <p><strong>New program: BS Artificial Intelligence</strong></p>
//               <span className="activity-time">3 hours ago</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ManageReports;