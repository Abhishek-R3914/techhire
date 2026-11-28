
import React, { useState } from 'react'
import './login.css'
import { Link, useNavigate } from 'react-router-dom'

function Login({ setIsLoggedIn }) {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  function handleSubmit(e) {

    e.preventDefault()

    const users =
      JSON.parse(localStorage.getItem("users")) || []

    const user = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    )

    if (!user) {
      alert("Invalid email or password")
      return
    }

    localStorage.setItem("user",JSON.stringify(user))
    localStorage.setItem("isLoggedIn","true")
    setIsLoggedIn(true)

    alert("Login Successful")

    navigate("/")
  }

  return (

    <div className='login-page'>

      <form className='login-form' onSubmit={handleSubmit}>

        <h2>Welcome Back</h2>

        <p>Login to continue to TechHire</p>


        <label htmlFor="email">Email:</label>

        <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        <br />
        <br />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value) }required/>
        <br />
        <br />
        <button type="submit">Login</button>
        <span className="signup-text">Don't have an account?<Link to="/signup">Signup</Link></span>

      </form>

    </div>
  )
}

export default Login