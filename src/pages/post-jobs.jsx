import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./post-jobs.css"

function PostJobs() {

  const navigate = useNavigate()

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    type: "Full Time",
    experience: "",
    description: "",
    skills: ""
  })

  function handleChange(e) {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {

    e.preventDefault()

    const existingJobs =
      JSON.parse(localStorage.getItem("jobs")) || []

    const newJob = {
      ...job,
      id: Date.now(),
      skills: job.skills
        .split(",")
        .map((skill) => skill.trim())
    }

    existingJobs.push(newJob)

    localStorage.setItem("jobs",JSON.stringify(existingJobs))

    alert("Job posted successfully")

    setJob({
      title: "",
      company: "",
      location: "",
      salary: "",
      type: "Full Time",
      experience: "",
      description: "",
      skills: ""
    })

    navigate("/jobs")
  }

  return (
    <div className="postjobs-page">

      <h2>Post a Job</h2>

      <p>Find the right candidate for your company</p>

      <form onSubmit={handleSubmit}>

        <label htmlFor="title">Job Title:</label>
        <input type="text" id="title" name="title" value={job.title} onChange={handleChange} required/>
        <label htmlFor="company">Company:</label>
        <input type="text" id="company" name="company" value={job.company} onChange={handleChange} required/>
        <label htmlFor="location">Location:</label>
        <input type="text" id="location" name="location" value={job.location} onChange={handleChange} required/>
        <label htmlFor="salary">Salary:</label>
        <input type="number" id="salary" name="salary" value={job.salary} onChange={handleChange} required/>
        <label htmlFor="type">Job Type:</label>
        <select id="type" name="type" value={job.type} onChange={handleChange} required>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
        <label htmlFor="experience">Experience:</label>
        <input type="text" id="experience" name="experience" value={job.experience} onChange={handleChange} placeholder="Fresher / 1-2 Years" required/>
        <label htmlFor="description">Job Description:</label>
        <textarea className='text-area' id="description" name="description" value={job.description} onChange={handleChange} rows="5" placeholder="Enter job description" required/>
        <label htmlFor="skills">Skills:</label>
        <input type="text" id="skills" name="skills" value={job.skills} onChange={handleChange} placeholder="Python, Java, SQL" required/>
        <button type="submit">Post Job</button>

      </form>

    </div>
  )
}

export default PostJobs