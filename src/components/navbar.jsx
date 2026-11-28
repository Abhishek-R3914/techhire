import React from 'react'
import "./navbar.css"
import { Link, useNavigate } from 'react-router-dom'

function Navbar({ isLoggedIn, setIsLoggedIn }) {

  const navigate = useNavigate()

  function handleLogout() {

    localStorage.setItem("isLoggedIn", "false")
    setIsLoggedIn(false)

    alert("Logged out successfully")

    navigate("/")
  }

  return (
    <div>

      <nav className="navbar navbar-expand-lg navbar-light">

        <div className="container-fluid">

          <Link className="navbar-brand" to="/">TechHire</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">

            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/jobs">Jobs</Link>
              </li>

              {isLoggedIn && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/applied-jobs">Applied Jobs</Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/post-job">Post Job</Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/profile">Profile</Link>
                  </li>

                  <li className="nav-item">
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                  </li>
                </>
              )}

              {!isLoggedIn && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/signup">Signup</Link>
                  </li>
                </>
              )}

            </ul>

          </div>

        </div>

      </nav>

    </div>
  )
}

export default Navbar