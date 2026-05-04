import React from 'react';
import './SkillBuilder.css';
import { useTranslation } from 'react-i18next';

const SkillBuilder = ({ onLearnMore }) => {
  const { t } = useTranslation();

  const skills = [
    { 
      key: 'problemSolving', 
      icon: 'fas fa-puzzle-piece',
      title: 'Problem Solving',
      description: 'Learn to break down complex problems and build efficient solutions'
    },
    { 
      key: 'communication', 
      icon: 'fas fa-comments',
      title: 'Communication',
      description: 'Master verbal, written, and professional communication skills'
    },
    { 
      key: 'dsa', 
      icon: 'fas fa-sitemap',
      title: 'Data Structures & Algorithms',
      description: 'Master core DSA concepts for technical interviews'
    },
    { 
      key: 'projectManagement', 
      icon: 'fas fa-tasks',
      title: 'Project Management',
      description: 'Learn Agile, Scrum, and team collaboration techniques'
    },
    { 
      key: 'cloud', 
      icon: 'fas fa-cloud',
      title: 'Cloud Computing',
      description: 'Understand AWS, Azure, and cloud deployment strategies'
    },
  ];

  return (
    <div className="skill-builder-container">
      <div className="skill-builder-header nop">
        <h2>{t('skills.title') || ' Skill Builder'}</h2>
        <p>{t('skills.subtitle') || 'Enhance your skills with our comprehensive learning paths designed for career growth'}</p>
      </div>

      <div className="skills-list">
        {skills.map((skill, index) => (
          <div 
            key={skill.key} 
            className="skill-card"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="skill-icon">
              <i className={skill.icon}></i>
            </div>

            <h3>{t(`skills.items.${skill.key}.name`) || skill.title}</h3>

            <p>{t(`skills.items.${skill.key}.description`) || skill.description}</p>
            <button
              className="btn-learn-more"
              onClick={() => onLearnMore(skill)}
            >
              {t('common.learnMore') || 'Learn More'} <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillBuilder;