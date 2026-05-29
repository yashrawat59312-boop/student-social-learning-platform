import React, { useState, useEffect } from 'react';
import './Try.css';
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

export default function Try() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const[isSubmitted,setIsSubmitted]=useState(false);
  const[progressData,setProgressData]=useState(()=>{
    const saved=localStorage.getItem('userProgressData');
    return saved?JSON.parse(saved):{};

  })
  
  useEffect(()=>{
    localStorage.setItem('userProgressData',JSON.stringify(progressData))
  },[progressData])
 const handleItemToggle = (careerId, taskName) => { 
 const currentProgress=progressData[careerId]||{}
 setProgressData({...progressData,
  [careerId]:{...currentProgress,
    [taskName]:!currentProgress[taskName]
  }
 })
 setIsSubmitted(false)
 }
 const CalculateProgress=(careerId)=>{
  
  const career= careersData[careerId]
  if(!career) return 0;
  const totalItems=career.skills.length+career.projects.length
  const userCheckedItems=progressData[careerId]||{}
  const completedCount=Object.values(userCheckedItems).filter(Boolean).length
  return Math.round((completedCount/totalItems)*100)||0;

  
 
}
const handleSubmit =(e)=>{
  e.preventDefault();
  setIsSubmitted(true);
  alert('🎉 System: Progress locked securely!'); }

  return (<>
    <div className='career-title'>
      <h1>master  tech career roadmap</h1>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '40px', marginTop: '30px' }}>
        Select a career path, track your mandatory skills, build final projects and monitor your progress bar.
      </p>
      <div className='career-cards'>
        {
          Object.keys(careersData).map((item, index) => {
            const percentage=CalculateProgress(item)
            return (
              <div key={index} className='career-card' onClick={() => {(setSelectedCareer(item), setIsSubmitted(false))}}>
                <h3>{careersData[item].title}</h3>
                <div className='card-duration-difficultity'>
                  <span>{careersData[item].duration}</span>
                  <span>{careersData[item].difficulty}</span>
                </div>
                <div className='card-progress'>
                  progress:<strong>{percentage}%</strong>

                </div>
                <div className='card-progress-percentage'>
                   <div style={{ width: `${percentage}%` }}>
                    
                   </div>
                </div>
              </div>
            )
          })
        }
      </div>
      {
        selectedCareer && (
          <div className='career-details'>
            <div className='career-details-header'>

              <h2>{careersData[selectedCareer].title} Track Details</h2>

              <span className='salary-tag'> Salary:{careersData[selectedCareer].salary}</span>
            </div>
            <div className='career-details-body'>
              <div className='left-info'>
                <div className='lef-info-box'>
                  <h4>path overview</h4>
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
            </div>
            <div className='tracker-column'>
              <h3>⚡ Study Checklist & Progress</h3>
              <div className='main-progress-wrapper'>
                <div className='main-progress-bar' style={{width:`${CalculateProgress(selectedCareer)}%`}}>
                  {CalculateProgress(selectedCareer)}%completed
                </div>
              </div>
              <form onSubmit={handleSubmit}>
                <h4 className="skills required">🛠️ Step-by-Step Core Skills</h4>
                {
                  careersData[selectedCareer].skills.map((skill, index) => {
                    const checked=progressData[selectedCareer]?.[skill]||false;

                    return (

                      <label key={index} className="checkbox-label">

                        <input type="checkbox" checked={checked} onChange={()=>handleItemToggle(selectedCareer,skill)}/>

                        <span>{skill}</span>

                      </label>

                    )

                  })
                }
                <h4 className='project'>📁 Mandatory Capstone Projects</h4>
                {
                  careersData[selectedCareer].projects.map((item,index)=>{
                    const checked=progressData[selectedCareer]?.[item]||false
                    return(
                      <label key={index} className='project-checkbox'>
                        <input type='checkbox' checked={checked} onChange={()=>handleItemToggle(selectedCareer,item)}/>
                        <span>{item}</span>
                      </label>

                    )
                  }
                    
                  )
                }
                <button type="submit" className="submit-btn">Save Progress Session</button>


              </form>
              {isSubmitted&&<p className='sucess-msg'>✓ Dashboard states saved to localStorage!</p>}
            </div>
          </div>
        )
      }

    </div>
  </>)
}