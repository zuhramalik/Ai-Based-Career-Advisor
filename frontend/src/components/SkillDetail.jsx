import React from "react";
import "./SkillDetail.css";

const SkillDetail = ({ skill, onBack }) => {
  if (!skill) {
    return (
      <div className="skill-detail-error">
        <div className="error-icon"></div>
        <h2>Skill not found</h2>
        <p>The skill you're looking for doesn't exist.</p>
        <button onClick={onBack} className="back-home-btn">
          ← Back to Skills
        </button>
      </div>
    );
  }

  const getSkillResources = () => {
    const resources = {
      problemSolving: {
        overview: "Problem-solving is the ability to identify complex problems and find efficient solutions. It's the most valuable skill in tech industry, enabling you to tackle any challenge systematically.",
        whatYouLearn: [
          "Analytical thinking & logical reasoning",
          "Breaking down complex problems",
          "Algorithm design patterns",
          "Optimization techniques",
          "Debugging & testing strategies"
        ],
        topics: [
          { name: "Introduction to Problem Solving", duration: "2 hours", key: "Learn how to approach problems systematically" },
          { name: "Analytical Thinking", duration: "3 hours", key: "Develop logical reasoning and critical thinking" },
          { name: "Algorithm Design", duration: "5 hours", key: "Understand common algorithm patterns" },
          { name: "Optimization Techniques", duration: "4 hours", key: "Learn to write efficient code" },
          { name: "Debugging Strategies", duration: "3 hours", key: "Master the art of finding and fixing bugs" }
        ],
        resources: [
          { name: "Problem Solving Course", type: "Video Series", link: "#" },
          { name: "Practice Problems", type: "Exercises", link: "#" },
          { name: "Cheat Sheet", type: "PDF Guide", link: "#" }
        ]
      },
      communication: {
        overview: "Communication skills are essential for career growth. Master the art of conveying ideas clearly, collaborating effectively, and building professional relationships.",
        whatYouLearn: [
          "Verbal & written communication",
          "Public speaking & presentations",
          "Business writing & emails",
          "Active listening techniques",
          "Cross-cultural communication"
        ],
        topics: [
          { name: "Effective Verbal Communication", duration: "2 hours", key: "Learn to speak clearly and confidently" },
          { name: "Professional Writing", duration: "3 hours", key: "Master emails, reports, and documentation" },
          { name: "Public Speaking", duration: "4 hours", key: "Present ideas with confidence" },
          { name: "Active Listening", duration: "2 hours", key: "Understand and respond effectively" },
          { name: "Cross-cultural Communication", duration: "2 hours", key: "Work with diverse teams globally" }
        ],
        resources: [
          { name: "Communication Masterclass", type: "Video Course", link: "#" },
          { name: "Presentation Templates", type: "Resources", link: "#" },
          { name: "Business Writing Guide", type: "PDF", link: "#" }
        ]
      },
      dsa: {
        overview: "Data Structures & Algorithms form the backbone of computer science. Master these to ace technical interviews and build efficient software systems.",
        whatYouLearn: [
          "Arrays, Strings, Linked Lists",
          "Stacks, Queues, Trees, Graphs",
          "Sorting & Searching algorithms",
          "Dynamic Programming & Recursion",
          "Time & Space complexity analysis"
        ],
        topics: [
          { name: "Arrays & Strings", duration: "6 hours", key: "Master fundamental data structures" },
          { name: "Linked Lists", duration: "4 hours", key: "Understand node-based structures" },
          { name: "Stacks & Queues", duration: "3 hours", key: "Learn LIFO and FIFO principles" },
          { name: "Trees & Graphs", duration: "8 hours", key: "Navigate hierarchical data" },
          { name: "Dynamic Programming", duration: "6 hours", key: "Solve complex optimization problems" }
        ],
        resources: [
          { name: "DSA Complete Course", type: "Video Series", link: "#" },
          { name: "LeetCode Patterns", type: "Practice", link: "#" },
          { name: "Algorithm Visualizer", type: "Tool", link: "#" }
        ]
      },
      projectManagement: {
        overview: "Project Management skills help you lead teams, deliver projects on time, and grow into leadership roles. Learn industry-standard methodologies.",
        whatYouLearn: [
          "Agile & Scrum methodologies",
          "Project planning & scheduling",
          "Risk management",
          "Team collaboration & leadership",
          "Budgeting & resource allocation"
        ],
        topics: [
          { name: "Agile Fundamentals", duration: "4 hours", key: "Understand Agile principles" },
          { name: "Scrum Framework", duration: "3 hours", key: "Learn Scrum roles and ceremonies" },
          { name: "Project Planning", duration: "4 hours", key: "Create effective project plans" },
          { name: "Risk Management", duration: "3 hours", key: "Identify and mitigate risks" },
          { name: "Team Leadership", duration: "3 hours", key: "Lead teams effectively" }
        ],
        resources: [
          { name: "PMP Preparation", type: "Course", link: "#" },
          { name: "Agile Guide", type: "PDF", link: "#" },
          { name: "Jira Tutorial", type: "Video", link: "#" }
        ]
      },
      cloud: {
        overview: "Cloud Computing is the backbone of modern IT infrastructure. Learn to deploy, manage, and scale applications on cloud platforms.",
        whatYouLearn: [
          "AWS, Azure, or GCP fundamentals",
          "Cloud architecture design",
          "Deployment & DevOps practices",
          "Security & compliance",
          "Serverless computing"
        ],
        topics: [
          { name: "Cloud Fundamentals", duration: "5 hours", key: "Understand cloud concepts" },
          { name: "AWS Essentials", duration: "6 hours", key: "Learn core AWS services" },
          { name: "Deployment Strategies", duration: "4 hours", key: "Deploy applications to cloud" },
          { name: "DevOps Basics", duration: "5 hours", key: "CI/CD and automation" },
          { name: "Cloud Security", duration: "4 hours", key: "Secure cloud infrastructure" }
        ],
        resources: [
          { name: "Cloud Practitioner Course", type: "Video", link: "#" },
          { name: "AWS Free Tier Guide", type: "Documentation", link: "#" },
          { name: "Deployment Templates", type: "Resources", link: "#" }
        ]
      },
      default: {
        overview: `${skill.title} is an essential skill for modern professionals. Master it to advance your career and stay competitive in the job market.`,
        whatYouLearn: [
          "Core fundamentals & best practices",
          "Industry-level tools & technologies",
          "Real-world applications",
          "Problem-solving techniques",
          "Portfolio development"
        ],
        topics: [
          { name: "Getting Started", duration: "2 hours", key: "Introduction to fundamentals" },
          { name: "Core Concepts", duration: "4 hours", key: "Master the essential topics" },
          { name: "Advanced Techniques", duration: "5 hours", key: "Deep dive into advanced areas" },
          { name: "Best Practices", duration: "3 hours", key: "Industry standards and patterns" },
          { name: "Real-world Applications", duration: "4 hours", key: "Apply knowledge to projects" }
        ],
        resources: [
          { name: "Complete Learning Path", type: "Course", link: "#" },
          { name: "Practice Exercises", type: "Worksheets", link: "#" },
          { name: "Reference Guide", type: "PDF", link: "#" }
        ]
      }
    };

    const key = skill.key || skill.title?.toLowerCase().replace(/\s/g, '');
    return resources[key] || resources.default;
  };

  const resources = getSkillResources();

  return (
    <div className="skill-detail-container">
      <button className="skill-back-btn" onClick={onBack}>
        ← Back to Skills
      </button>

      <div className="skill-hero-compact">
        <div className="skill-hero-icon-small">
          <i className={skill.icon || "fas fa-code"}></i>
        </div>
        <h1 className="skill-hero-title-small">{skill.title}</h1>
        <p className="skill-hero-subtitle-small">
          Master {skill.title} with our comprehensive learning path
        </p>
      </div>
      <div className="skill-learning-content">
        
        <div className="skill-learning-section">
          <h2>Overview</h2>
          <p>{resources.overview}</p>
        </div>
        <div className="skill-learning-section">
          <h2>What You'll Learn</h2>
          <ul className="skill-learn-list">
            {resources.whatYouLearn.map((item, idx) => (
              <li key={idx}>
                <span className="check-mark">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="skill-learning-section">
          <h2>Learning Topics</h2>
          <div className="skill-topics-grid">
            {resources.topics.map((topic, idx) => (
              <div key={idx} className="skill-topic-card">
                <div className="topic-header">
                  <span className="topic-name">{topic.name}</span>
                  <span className="topic-duration">{topic.duration}</span>
                </div>
                <p className="topic-description">{topic.key}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="skill-learning-section">
          <h2>Learning Resources</h2>
          <div className="skill-resources-list">
            {resources.resources.map((resource, idx) => (
              <div key={idx} className="skill-resource-item">
                <span className="resource-name">{resource.name}</span>
                <span className="resource-type">{resource.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetail;