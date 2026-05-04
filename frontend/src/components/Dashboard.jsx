


import CareerRecommendations from './CareerRecommendations';
import StudentProfile from './StudentProfile';
import ProgramDetails from "./ProgramDetails"; 
import Shortlist from './Shortlist';
import PDFReport from './PDFReport';
import NewProgram from './NewProgram'; 
import UniversitySuggestion from './UniversitySuggestion';  

import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import Header from './Header';
import Sidebar from './Sidebar';
import CollegeExplorer from './CollegeExplorer';
import CareerQuiz from './CareerQuiz';
import SkillBuilder from './SkillBuilder';
import CareerPathVisualizer from './CareerPathVisualizer';
import SkillDetail from './SkillDetail';

import './Dashboard.css';
import { useTranslation } from 'react-i18next';

const Notifications = ({ notifications, onClear }) => (
  <div className="notifications-panel">
    <div className="notifications-header">
      <h3>Notifications</h3>
      <button onClick={onClear}>Mark all as read</button>
    </div>
    <div className="notifications-list">
      {notifications.length > 0 ? (
        notifications.map((item, index) => (
          <div key={index} className="notification-item">
            <i className="fas fa-calendar-alt"></i>
            <div className="notification-content">
              <p><strong>{item.title}</strong></p>
              <span>Deadline: {new Date(item.date).toLocaleDateString()}</span>
            </div>
          </div>
        ))
      ) : (
        <p className="no-notifications">No new notifications</p>
      )}
    </div>
  </div>
);

Notifications.propTypes = { 
  notifications: PropTypes.array.isRequired, 
  onClear: PropTypes.func.isRequired 
};

const Dashboard = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState('home');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedUniversity, setSelectedUniversity] = useState(null);  // 👈 NAYA STATE
  const [selectedUniversityName, setSelectedUniversityName] = useState('');  // 👈 NAYA STATE



  const [selectedCareer, setSelectedCareer] = useState(null);
const [selectedCareerCategory, setSelectedCareerCategory] = useState('');
const [selectedCareerReasoning, setSelectedCareerReasoning] = useState('');

  const { t } = useTranslation();

  const features = [
    { key: 'profile', icon: 'fas fa-user-circle', title: 'Student Profile', description: 'Enter subjects, marks, skills & budget.' },
    { key: 'quiz', icon: 'fas fa-tasks', title: 'Interest Quiz', description: 'Take quiz to refine recommendations.' },
    { key: 'recommend', icon: 'fas fa-robot', title: 'Career Recommendations', description: 'AI-based top 5 career suggestions.' },
    { key: 'colleges', icon: 'fas fa-university', title: 'University Finder', description: 'Search universities & programs.' },
    { key: 'shortlist', icon: 'fas fa-bookmark', title: 'Shortlist', description: 'Save favourite programs.' },
    { key: 'pdf', icon: 'fas fa-file-pdf', title: 'PDF Report', description: 'Download personalized report.' },
    { key: 'skills', icon: 'fas fa-lightbulb', title: 'Skill Builder', description: 'Required skills for your career.' },
  ];

  const handleQuizComplete = () => setActiveView('home');

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [shortlist, setShortlist] = useState([]);

  const fetchNotifications = useCallback(() => {
    const eventsData = [
      { title: 'JEE Main 2026 (Session 1) Application', date: '2025-11-22T21:00:00' },
      { title: 'GATE 2026 Registration (with late fee)', date: '2025-10-11T23:59:59' },
      { title: "Prime Minister's Scholarship Scheme (PMSS)", date: '2025-11-30T23:59:59' },
      { title: 'NEET UG 2026 Application', date: '2026-03-07T21:00:00' },
    ];
    const upcomingEvents = eventsData.filter(event => new Date(event.date) > new Date());
    setNotifications(upcomingEvents);
    setUnreadCount(upcomingEvents.length);
  }, []);

  useEffect(() => { fetchNotifications(); }, [fetchNotifications]);

  const handleClearNotifications = () => { setUnreadCount(0); };

  const handleViewPrograms = (universityId, universityName) => {
    setSelectedUniversity(universityId);
    setSelectedUniversityName(universityName);
    setActiveView('newProgram');  
  };







const handleViewUniversities = (career, category, reasoning) => {
  setSelectedCareer(career);
  setSelectedCareerCategory(category);
  setSelectedCareerReasoning(reasoning);
  setActiveView('universitySuggestion');
};

const handleBackToRecommendations = () => {
  setSelectedCareer(null);
  setSelectedCareerCategory('');
  setSelectedCareerReasoning('');
  setActiveView('recommend');
};



  const renderContent = () => {
    switch (activeView) {
      case 'profile': 
        return <StudentProfile />;
      
      case 'quiz': 
        return <CareerQuiz onComplete={handleQuizComplete} />;

    

      
case 'universitySuggestion':
  return (
    <UniversitySuggestion
      career={selectedCareer}
      category={selectedCareerCategory}
      reasoning={selectedCareerReasoning}
      onBack={handleBackToRecommendations}
    />
  );

// Update the recommend case to pass the callback:
case 'recommend': 
  return <CareerRecommendations student={user} onViewUniversities={handleViewUniversities} />;


      case 'colleges': 
        return (
          <CollegeExplorer 
            onViewPrograms={handleViewPrograms}  
          />
        );
      
      case 'details': 
        return <ProgramDetails />;  
      
      case "pdf": 
        return <PDFReport shortlist={shortlist} />;

      case "shortlist": 
        return (
          <Shortlist 
            shortlist={shortlist}
            setShortlist={setShortlist}
          />
        );

      case 'skills':
        return (
          <SkillBuilder
            onLearnMore={(skill) => {
              setSelectedSkill(skill);
              setActiveView('skillDetail');
            }}
          />
        );
      
      case 'skillDetail':
        return (
          <SkillDetail
            skill={selectedSkill}
            onBack={() => {
              setSelectedSkill(null);
              setActiveView('skills');
            }}
          />
        );

 
      case 'newProgram':
        return (
          <NewProgram
            universityId={selectedUniversity}
            universityName={selectedUniversityName}
            onBack={() => {
              setSelectedUniversity(null);
              setSelectedUniversityName('');
              setActiveView('colleges');  
            }}
          />
        );
      case 'timeline': 
        return <CareerPathVisualizer />;
      
      case 'home':
      default:
        return (
          <div className="home-view">
            <header className="home-header">
              <h1>{t('dashboard.welcomeBackUser', { name: user?.name || 'Explorer' })}</h1>
              <p>{t('dashboard.welcomeSub', 'Your journey to a successful career continues here. What would you like to do today?')}</p>
            </header>

            <div className="feature-cards-container">
              {features.map((feature, index) => (
                <div
                  key={feature.key}
                  className="feature-card"
                  onClick={() => setActiveView(feature.key)}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="card-icon"><i className={feature.icon}></i></div>
                  <div className="card-content">
                    <h2>{feature.title}</h2>
                    <p>{feature.description}</p>
                  </div>
                  <span className="card-arrow">&rarr;</span>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <Header
        user={user}
        onLogout={onLogout}
        unreadCount={unreadCount}
        onNotificationClick={() => setShowNotifications(!showNotifications)}
      />
      {showNotifications && (
        <Notifications notifications={notifications} onClear={handleClearNotifications} />
      )}
      <main className="dashboard-main-content">{renderContent()}</main>
    </div>
  );
};

Dashboard.propTypes = { 
  user: PropTypes.object, 
  onLogout: PropTypes.func.isRequired 
};

export default Dashboard;

