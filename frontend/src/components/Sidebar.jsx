import React from 'react';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';


const Sidebar = ({ activeView, setActiveView }) => {
  const { t } = useTranslation();

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-header">
  <img src="/logon.PNG" alt="Site Logo" className="sidebar-logo" />
  <h3 className="sidebar-title">
    AI Based <br /> Career Advisor
  </h3>
</div>


      <nav className="sidebar-nav">
        <ul>

          <li className={activeView === 'home' ? 'active' : ''} 
              onClick={() => setActiveView('home')}>
            <i className="fas fa-home"></i> Dashboard
          </li>

          <li className={activeView === 'profile' ? 'active' : ''} 
              onClick={() => setActiveView('profile')}>
            <i className="fas fa-user-circle"></i> Student Profile
          </li>

          <li className={activeView === 'quiz' ? 'active' : ''} 
              onClick={() => setActiveView('quiz')}>
            <i className="fas fa-tasks"></i> Interest Quiz
          </li>

          <li className={activeView === 'recommend' ? 'active' : ''} 
              onClick={() => setActiveView('recommend')}>
            <i className="fas fa-robot"></i> Career Recommendation
          </li>

          <li className={activeView === 'colleges' ? 'active' : ''} 
              onClick={() => setActiveView('colleges')}>
            <i className="fas fa-university"></i> University Finder
          </li>
          <li className={activeView === 'shortlist' ? 'active' : ''} 
              onClick={() => setActiveView('shortlist')}>
            <i className="fas fa-bookmark"></i> Shortlist
          </li>

          <li className={activeView === 'pdf' ? 'active' : ''} 
              onClick={() => setActiveView('pdf')}>
            <i className="fas fa-file-pdf"></i> PDF Report
          </li>

          <li className={activeView === 'skills' ? 'active' : ''} 
              onClick={() => setActiveView('skills')}>
            <i className="fas fa-lightbulb"></i> Skill Builder
          </li>
        </ul>
      </nav>
    </aside>
  );
};

Sidebar.propTypes = {
  activeView: PropTypes.string.isRequired,
  setActiveView: PropTypes.func.isRequired,
};

export default Sidebar;

