import React from 'react'
import './Home.css'

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}

      <section className="hero">

        <h1>
          Connect, Learn & Grow Together
        </h1>

       <p>
  A student social learning platform where learners can
  connect with each other, solve doubts, track skills,
  explore career roadmaps, and discover internships
  based on their skills.
</p>

        <div className="hero-buttons">
          <button>Start Learning</button>
          <button>Explore Students</button>
        </div>

      </section>



      {/* FEATURES SECTION */}

      <section className="features">

        <h2>Platform Features</h2>

        <div className="feature-cards">

          <div className="card">
            <h3>Skill Tracking</h3>
            <p>
              Track your learning journey and complete skill roadmaps.
            </p>
          </div>

          <div className="card">
            <h3>Doubt Solving</h3>
            <p>
              Ask doubts, share solutions, and learn together.
            </p>
          </div>

          <div className="card">
            <h3>Student Network</h3>
            <p>
              Connect with students nearby and build communities.
            </p>
          </div>

          <div className="card">
            <h3>Career Roadmaps</h3>
            <p>
              Explore structured paths for web development,
              AI, app development, and more.
            </p>
          </div>
          <div className="card">
  <h3>Internship Suggestions</h3>

  <p>
    Get internship recommendations based on your skills,
    roadmap progress, and learning journey.
  </p>
</div>

        </div>

      </section>



      {/* ROADMAP SECTION */}

      <section className="roadmaps">

        <h2>Popular Career Paths</h2>

        <div className="roadmap-cards">

          <div className="roadmap-card">
            <h3>Web Development</h3>
          </div>

          <div className="roadmap-card">
            <h3>App Development</h3>
          </div>

          <div className="roadmap-card">
            <h3>Data Science</h3>
          </div>

          <div className="roadmap-card">
            <h3>Artificial Intelligence</h3>
          </div>

        </div>

      </section>



      {/* COMMUNITY SECTION */}

      <section className="community">

        <h2>Join The Learning Community</h2>

        <p>
          Collaborate with students, improve your skills,
          and grow your career with a strong learning network.
        </p>

      </section>



      {/* FOOTER */}

      <footer className="footer">

        <p>
          © 2026 Student Learning Platform
        </p>

      </footer>

    </div>
  )
}

export default Home