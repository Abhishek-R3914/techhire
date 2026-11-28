import React from 'react'
import { Link } from 'react-router-dom'
import "./home.css"

function Home() {
  return (
    <div className="home-page">

      <div className="home-content">

        <span className="home-badge">Build Your Tech Career</span>

        <h1>
          Find Your Next
          <span> Tech Career</span>
        </h1>

        <p>
          Discover exciting opportunities in software development,
          web development, data science, cloud computing, cybersecurity,
          and more. Find roles that match your skills, connect with
          leading companies, and take the next step in your tech career.
        </p>

        <div className="home-buttons">

          <Link to="/jobs" className="home-button primary">Explore Jobs</Link>

          <Link to="/profile" className="home-button secondary">View Profile</Link>

        </div>

      </div>

    </div>
  )
}

export default Home