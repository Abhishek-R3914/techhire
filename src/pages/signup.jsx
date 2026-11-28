
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './signup.css'

function Signup() {

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  })

  const navigate = useNavigate()


  function handleChange(e) {

    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value
    })

  }


  function handleSubmit(e) {

    e.preventDefault()

    if (signupData.confirmPassword !== signupData.password) {

      alert("Passwords do not match")

      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []

    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() === signupData.email.toLowerCase()
    )


    if (existingUser) {

      alert("An account with this email already exists")

      return
    }

    const newUser = {
      name: signupData.name,
      email: signupData.email,
      phone: signupData.phone,
      password: signupData.password
    }

    users.push(newUser)

    localStorage.setItem("users",JSON.stringify(users))


    alert("Account Created Successfully")

    navigate("/login")

  }


  return (

    <div className="signup-page">

      <div className="signup-header">

        <h2>Create Account</h2>

        <p>Welcome to TechHire</p>

      </div>


      <form className="signup-form" onSubmit={handleSubmit}>


        <label htmlFor="name">Name:</label>

        <input type="text" id="name" name="name" value={signupData.name} onChange={handleChange} required/>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" value={signupData.email} onChange={handleChange} required/>
        <label htmlFor="phone">Phone:</label>
        <input type="tel" id="phone" name="phone" value={signupData.phone} onChange={handleChange} required/>
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" value={signupData.password} onChange={handleChange}required/>
        <label htmlFor="confirmPassword">Confirm Password:</label>
        <input type="password" id="confirmPassword" name="confirmPassword" value={signupData.confirmPassword} onChange={handleChange} required/>
        <button type="submit">Signup</button>
        <button type="reset">Reset</button>
      </form>

    </div>
  )
}

export default Signup
