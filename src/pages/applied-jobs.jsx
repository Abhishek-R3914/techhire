
import React, { useEffect, useState } from 'react'
import "./applied-jobs.css"

function AppliedJobs() {

    const [appliedJobs, setAppliedJobs] = useState([])

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"))
        if (!user) {
            setAppliedJobs([])
            return
        }
        const key = `appliedJobs_${user.email}`
        const jobs = JSON.parse(localStorage.getItem(key)) || []
        setAppliedJobs(jobs)
    }, [])

    return (
        <div className="jobs-page">
            <div className="jobs-header">
                <h1>Applied Jobs</h1>
                <p>Jobs you have applied for</p>
            </div>
            {appliedJobs.length > 0 ? (
                <div className="jobs-container">
                    {appliedJobs.map((job) => (
                        <div className="job-card" key={job.id}>
                            <h2>{job.title}</h2>
                            <h3>{job.company}</h3>
                            <p>{job.location}</p>
                            <p>₹{Number(job.salary).toLocaleString("en-IN")}</p>
                            <p>{job.type}</p>
                            <p>{job.experience}</p>
                            <p className="description">{job.description}</p>
                            <div className="skills">

                                {Array.isArray(job.skills) &&
                                    job.skills.map((skill, index) => (
                                        <span key={index}>{skill}</span>
                                    ))
                                }

                            </div>

                            <button className="applied-btn" disabled>Applied</button>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="no-jobs">

                    <h3>No applications yet</h3>

                    <p>You haven't applied for any jobs yet.</p>

                </div>

            )}

        </div>
    )
}

export default AppliedJobs