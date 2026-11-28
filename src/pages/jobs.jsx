
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./jobs.css"

function Jobs() {

    const [jobs, setJobs] = useState([])
    const [filteredJobs, setFilteredJobs] = useState([])

    const [title, setTitle] = useState("")
    const [location, setLocation] = useState("")
    const [type, setType] = useState("")
    const [salary, setSalary] = useState("")

    const navigate = useNavigate()

    useEffect(() => {

        const storedJobs =
            JSON.parse(localStorage.getItem("jobs")) || []

        setJobs(storedJobs)
        setFilteredJobs(storedJobs)

    }, [])

    function handleFilter() {

        const results = jobs.filter((job) => {

            const titleMatch = title === "" || job.title.toLowerCase().includes(title.toLowerCase())

            const locationMatch = location === "" || job.location.toLowerCase().includes(location.toLowerCase())

            const typeMatch = type === "" || job.type === type

            const salaryMatch = salary === "" || Number(job.salary) >= Number(salary)

            return ( titleMatch && locationMatch && typeMatch && salaryMatch )
        })

        setFilteredJobs(results)
    }

    function handleReset() {

        setTitle("")
        setLocation("")
        setType("")
        setSalary("")

        setFilteredJobs(jobs)
    }

    function handleApply(job) {

        const user = JSON.parse(localStorage.getItem("user"))

        if (!user) {

            alert("Please login first")

            navigate("/login")

            return
        }

        const key = `appliedJobs_${user.email}`

        const appliedJobs = JSON.parse(localStorage.getItem(key)) || []

        const alreadyApplied = appliedJobs.some(
            (appliedJob) => String(appliedJob.id) === String(job.id) )


        if (alreadyApplied) {

            alert("You have already applied for this job")

            return
        }

        appliedJobs.push(job)

        localStorage.setItem(key,JSON.stringify(appliedJobs))
        alert("Application submitted successfully!")
    }


    return (

        <div className='jobs-page'>

            <div className="jobs-header">

                <h1>Find Your Next Job</h1>

                <p>Search and filter the latest job opportunities</p>

            </div>

            <div className="filter-section">

                <input type="text" placeholder="Job Title" value={title} onChange={(e) => setTitle(e.target.value) }/>

                <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value) }/>

                <select value={type} onChange={(e) => setType(e.target.value) }>

                    <option value="">All Job Types</option>
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                </select>


                <select value={salary} onChange={(e) => setSalary(e.target.value) }>
                    <option value="">All Salaries</option>
                    <option value="20000">₹20,000+</option>
                    <option value="30000">₹30,000+</option>
                    <option value="40000">₹40,000+</option>
                    <option value="50000">₹50,000+</option>
                    <option value="60000">₹60,000+</option>
                    <option value="70000">₹70,000+</option>
                    <option value="80000">₹80,000+</option>
                </select>

                <button onClick={handleFilter}>Apply Filter</button>
 
                <button className="reset-btn" onClick={handleReset}>Reset</button>

            </div>

            {filteredJobs.length > 0 ? (

                <div className="jobs-container">

                    {filteredJobs.map((job) => (

                        <div
                            className="job-card"
                            key={job.id}
                        >

                            <h2>{job.title}</h2>
                            <h3>{job.company}</h3>
                            <p>{job.location}</p>
                            <p>{job.salary}</p>
                            <p>{job.type}</p>
                            <p>{job.experience}</p>
                            <p className="description">{job.description}</p>

                            <div className="skills">

                                {Array.isArray(job.skills) &&
                                    job.skills.map(
                                        (skill, index) => (

                                            <span key={index}>{skill}</span>

                                        )
                                    )
                                }

                            </div>


                            <button className="apply-btn" onClick={() => handleApply(job)}>Apply Now</button>

                            <button className="details-btn" onClick={() => navigate(`/job-details/${job.id}`)}>View Details</button>

                        </div>

                    ))}


                </div>

            ) : (


                <div className="no-jobs">

                    <h3>No jobs found</h3>
                    <p>Try changing your filters.</p>

                </div>

            )}


        </div>
    )
}

export default Jobs