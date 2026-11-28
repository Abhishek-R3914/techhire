import React, { useState } from 'react'
import Navbar from './components/navbar'
import Footer from './components/footer'
import './App.css'
import Home from './pages/home'
import PostJobs from './pages/post-jobs'
import Jobs from './pages/jobs'
import AppliedJobs from './pages/applied-jobs'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import JobDetails from './pages/job-details'
import Profile from './pages/profile'
import Login from './pages/login'
import Signup from './pages/signup'

function App() {
   const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  )
  return (
    <div>
      <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/applied-jobs" element={<AppliedJobs />}/>
      <Route path='/post-job' element={<PostJobs />} />
      <Route path="/job-details/:id" element={<JobDetails />} />
      <Route path='/profile' element={<Profile />} />
      </Routes>
      <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
