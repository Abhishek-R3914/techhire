import React, { useEffect, useState } from 'react'
import "./profile.css"

function Profile() {
    const [user,setUser] = useState(null)
    const [resume,setResume] = useState("")
    useEffect(()=>{
        const storedUser = JSON.parse(localStorage.getItem("user"))
        const storedResume = localStorage.getItem("resume")
        setUser(storedUser)
        setResume(storedResume || "")
    },[])
    function handleResumeUpload(e){
        const file = e.target.files[0]
        if(!file){
            return;
        }
         if (file.type !== "application/pdf") {
            alert("Please upload a PDF file")
            return
        }
        const reader = new FileReader()
        reader.onload = () => {
                localStorage.setItem("resume",reader.result)
                setResume(reader.result)
                alert("Resume uploaded successfully!")
        }
        reader.readAsDataURL(file)
    }
     function removeResume() {

        localStorage.removeItem("resume")
        setResume("")
         alert("Resume removed")
    }
     if (!user) {
        return (
            <div className="profile-page">
                <div className="profile-card">
                    <h2>No Profile Found</h2>
                    <p>Please create an account first.</p>
                </div>
            </div>
        )
    }
    
  return (
    <div className="profile-page">

            <div className="profile-card">

                <div className="profile-header">

                    <div className="profile-avatar">
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <h1>{user.name}</h1>
                    <p>TechHire User</p>

                </div>

                <div className="profile-info">

                    <div className="info-item">
                        <span>Name</span>
                        <strong>{user.name}</strong>
                    </div>

                    <div className="info-item">
                        <span>Email</span>
                        <strong>{user.email}</strong>
                    </div>

                    <div className="info-item">
                        <span>Phone</span>
                        <strong>{user.phone}</strong>
                    </div>

                </div>

                <div className="resume-section">

                    <h2>Resume</h2>

                    {!resume ? (

                        <>
                            <p>Upload your resume in PDF format.</p>

                            <label className="upload-btn">
                                Upload Resume

                                <input type="file" accept=".pdf" onChange={handleResumeUpload} hidden/>
                            </label>
                        </>

                    ) : (

                        <div className="resume-uploaded">

                            <p>Resume uploaded</p>

                            <div className="resume-buttons">

                                <a href={resume} target="_blank" rel="noopener noreferrer" className="view-resume-btn" >View Resume</a>

                                <button className="remove-resume-btn" onClick={removeResume}>Remove</button>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </div>
  )
}

export default Profile
