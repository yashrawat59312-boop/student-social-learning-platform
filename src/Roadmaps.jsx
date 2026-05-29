import React, { useState, useEffect } from 'react';
import './Roadmaps.css';


const careersData = {
  webdev: {
    title: "Full-Stack Web Development",
    salary: "₹6 - ₹12 LPA",
    difficulty: "Medium",
    duration: "6 Months",
    concepts: "Building responsive websites, managing databases, server-side logic, and deploying full web apps.",
    skills: ["HTML & CSS", "Tailwind CSS", "JavaScript (ES6+)", "React.js", "Node.js & Express", "MongoDB & SQL"],
    projects: ["Project 1: Personal Portfolio Website", "Project 2: E-Commerce Web App", "Project 3: Real-time Chat Application"]
  },
  appdev: {
    title: "Mobile App Development",
    salary: "₹5 - ₹10 LPA",
    difficulty: "Medium",
    duration: "5 Months",
    concepts: "Creating high-performance native or cross-platform applications for Android and iOS devices.",
    skills: ["Java/Kotlin or Swift", "Flutter or React Native", "State Management (Redux/Provider)", "REST API Integration", "Firebase Authentication"],
    projects: ["Project 1: Personal Todo & Notes App", "Project 2: Food Delivery App UI & Logic", "Project 3: Social Media App with Firebase"]
  },
  datascience: {
    title: "Data Science",
    salary: "₹7 - ₹15 LPA",
    difficulty: "Hard",
    duration: "7 Months",
    concepts: "Extracting meaningful insights from massive datasets using statistics, coding, and analytics tools.",
    skills: ["Python Programming", "Advanced Statistics & Math", "Pandas & NumPy", "Data Visualization (Matplotlib/Seaborn)", "SQL Databases"],
    projects: ["Project 1: Exploratory Data Analysis (EDA) on Covid-19 Dataset", "Project 2: House Price Prediction Model", "Project 3: Customer Segmentation Dashboard"]
  },
  dataanalyst: {
    title: "Data Analyst",
    salary: "₹4 - ₹8 LPA",
    difficulty: "Easy to Medium",
    duration: "4 Months",
    concepts: "Cleaning data, creating interactive dashboards, and helping businesses make data-driven decisions.",
    skills: ["Advanced Microsoft Excel", "SQL Queries", "Power BI or Tableau", "Python for Data Cleaning", "Business Communication"],
    projects: ["Project 1: Sales Performance Dashboard in Power BI", "Project 2: HR Analytics Report using Excel", "Project 3: E-commerce Data Cleaning via SQL"]
  },
  aiml: {
    title: "AI / ML Engineer",
    salary: "₹8 - ₹18 LPA",
    difficulty: "Hard",
    duration: "8 Months",
    concepts: "Designing and implementing machine learning algorithms, neural networks, and deep learning systems.",
    skills: ["Linear Algebra & Calculus", "Scikit-Learn & Machine Learning", "Deep Learning (TensorFlow/PyTorch)", "Natural Language Processing (NLP)", "Computer Vision (OpenCV)"],
    projects: ["Project 1: Spam Email Classifier (NLP)", "Project 2: Object Detection System (Computer Vision)", "Project 3: Stock Price Forecasting Bot"]
  }
};

export default function Roadmaps() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [progressData, setProgressData] = useState(() => {
    const saved = localStorage.getItem('userProgressData');
    return saved ? JSON.parse(saved) : {};
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('userProgressData', JSON.stringify(progressData));
  }, [progressData]);

  // Handle item select (Skills or Projects)
  const handleItemToggle = (careerKey, item) => {
    const currentProgress = progressData[careerKey] || {};
    setProgressData({
      ...progressData,
      [careerKey]: {
        ...currentProgress,
        [item]: !currentProgress[item]
      }
    });
    setIsSubmitted(false);
  };

  // Calculate Combine Progress (Skills + Projects)
  const calculateProgress = (careerKey) => {
    const career = careersData[careerKey];
    const totalItems = career.skills.length + career.projects.length;
    
    const userCheckedItems = progressData[careerKey] || {};
    const completedCount = Object.values(userCheckedItems).filter(Boolean).length;
    
    return Math.round((completedCount / totalItems) * 100) || 0;
  };

  return (
    <div className="roadmap-container">
      <h1 className="main-title">🎯 Master Tech Career Roadmaps</h1>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '40px', marginTop: '30px' }}>
        Select a career path, track your mandatory skills, build final projects and monitor your progress bar.
      </p>
      
      {/* 1. 5 CARDS GRID */}
      <div className="cards-grid">
        {Object.keys(careersData).map((key) => {
          const percentage = calculateProgress(key);
          return (
            <div 
              key={key} 
              className={`career-card ${selectedCareer === key ? 'active-card' : ''}`}
              onClick={() => { setSelectedCareer(key); setIsSubmitted(false); }}
            >
              <h3>{careersData[key].title}</h3>
              <div className="card-meta">
                <span>⏱️ {careersData[key].duration}</span>
                <span className={`badge ${careersData[key].difficulty.toLowerCase().replace(/ /g, '-')}`}>
                  {careersData[key].difficulty}
                </span>
              </div>
              <div className="card-progress-text">
                Progress: <strong>{percentage}%</strong>
              </div>
              <div className="card-mini-bar">
                <div style={{ width: `${percentage}%` }}></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. DYNAMIC WORKSPACE DETAIL VIEW */}
      {selectedCareer && (
        <div className="detail-workspace">
          <div className="workspace-header">
            <h2>{careersData[selectedCareer].title} Track Details</h2>
            <span className="salary-tag">Salary: {careersData[selectedCareer].salary}</span>
          </div>
          
          <div className="workspace-body">
            {/* Left Column: Details & Resources */}
            <div className="info-column">
              <div className="info-box">
                <h4>📌 Path Overview</h4>
                <p>{careersData[selectedCareer].concepts}</p>
              </div>

              <div className="info-box resources-box">
                <h4>📚 Learning Resources</h4>
                <ul>
                  <li>MDN Web Docs & DevDocs</li>
                  <li>FreeCodeCamp Interactive Platforms</li>
                  <li>Official GitHub Roadmap Guidelines</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Combined Tracker Form */}
            <div className="tracker-column">
              <h3>⚡ Study Checklist & Progress</h3>
              
              {/* MAIN PROGRESS BAR */}
              <div className="main-progress-wrapper">
                <div className="main-progress-bar" style={{ width: `${calculateProgress(selectedCareer)}%` }}>
                  {calculateProgress(selectedCareer)}% Complete
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); alert('🎉 System: Progress locked securely!'); }}>
                
                {/* SKILLS SECTION */}
                <h4 className="section-divider">🛠️ Step-by-Step Core Skills</h4>
                {careersData[selectedCareer].skills.map((skill) => {
                  const checked = progressData[selectedCareer]?.[skill] || false;
                  return (
                    <label key={skill} className="checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={checked} 
                        onChange={() => handleItemToggle(selectedCareer, skill)}
                      />
                      <span className={checked ? "text-completed" : ""}>{skill}</span>
                    </label>
                  );
                })}

                {/* PROJECTS SECTION */}
                <h4 className="section-divider">📁 Mandatory Capstone Projects</h4>
                {careersData[selectedCareer].projects.map((proj) => {
                  const checked = progressData[selectedCareer]?.[proj] || false;
                  return (
                    <label key={proj} className="checkbox-label project-label">
                      <input 
                        type="checkbox" 
                        checked={checked} 
                        onChange={() => handleItemToggle(selectedCareer, proj)}
                      />
                      <span className={checked ? "text-completed" : ""}>{proj}</span>
                    </label>
                  );
                })}

                <button type="submit" className="submit-btn">Save Progress Session</button>
              </form>

              {isSubmitted && <p className="success-msg">✓ Dashboard states saved to localStorage!</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
