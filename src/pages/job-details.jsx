
import React, { useEffect, useState } from 'react'
import "./job-details.css"
import { useNavigate, useParams } from 'react-router-dom'

function JobDetails() {

  const { id } = useParams()

  const [job, setJob] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {

    const jobs = JSON.parse(localStorage.getItem("jobs")) || []

    const selectedJob = jobs.find((job) => job.id === Number(id))

    setJob(selectedJob)

  }, [id])


  function handleApply() {

    const user = JSON.parse(localStorage.getItem("user"))
    if (!user) {
      alert("Please login first")
      navigate("/login")
      return
    }
    const key = `appliedJobs_${user.email}`
    const appliedJobs =
      JSON.parse(localStorage.getItem(key)) || []
    const alreadyApplied = appliedJobs.some(
      (appliedJob) => appliedJob.id === job.id
    )

    if (alreadyApplied) {
      alert("You have already applied for this job")
      return
    }
    appliedJobs.push(job)
    localStorage.setItem(key,JSON.stringify(appliedJobs))

    alert("Application submitted successfully!")
  }


  if (!job) {
    return (
      <div className="no-jobs">

        <h2>Job not found</h2>

        <button onClick={() => navigate("/jobs")}>Back to Jobs</button>

      </div>
    )
  }


  return (
    <div className="job-details-page">

      <div className="job-details-container">

        <div className="job-details-header">

          <h1>{job.title}</h1>

          <h2>{job.company}</h2>

          <p>{job.location}</p>

        </div>


        <div className="job-info">

          <div>
            <span>Salary</span>
            <strong>
              ₹{Number(job.salary).toLocaleString("en-IN")}
            </strong>
          </div>

          <div>
            <span>Job Type</span>
            <strong>{job.type}</strong>
          </div>

          <div>
            <span>Experience</span>
            <strong>{job.experience}</strong>
          </div>

        </div>


        <div className="job-section">

          <h3>Job Description</h3>

          <p>{job.description}</p>

        </div>


        <div className="job-section">

          <h3>Required Skills</h3>

          <div className="skills">

            {Array.isArray(job.skills) &&
              job.skills.map((skill, index) => (

                <span key={index}>{skill}</span>

              ))
            }

          </div>

        </div>


        <div className="job-actions">

          <button className="apply-btn" onClick={handleApply}>Apply Now</button>

          <button className="back-btn" onClick={() => navigate("/jobs")} >Back to Jobs</button>

        </div>

      </div>

    </div>
  )
}

export default JobDetails
