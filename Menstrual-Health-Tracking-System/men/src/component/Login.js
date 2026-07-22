import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = async () => {
    let valid = true;

    // Validate email
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }

    // Validate password
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      try {
        const response = await axios.post("http://localhost:5000/Login", {
          email,
          password,
        });
        alert(response.data.message);
        localStorage.setItem("userEmail", email);

        navigate("/track"); // Redirect to home or dashboard after successful login
      } catch (error) {
        // Log the entire error response
        console.error(error.response || error);
        if (error.response && error.response.data && error.response.data.message) {
          alert(error.response.data.message); // Show error message if email or password is incorrect
        } else {
          alert("An unexpected error occurred.");
        }
      }
    }
  };

  return (
    <div className="login-page">
  <div className="login-container">
      <h1 className="login-title">Login</h1>
      
      {/* Email input */}
      <div className="login-input-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input-field"
        />
        {emailError && <p>{emailError}</p>}
      </div>

      {/* Password input */}
      <div className="login-input-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input-field"
        />
        {passwordError && <p>{passwordError}</p>}
      </div>

      {/* Login button */}
      <button onClick={handleLogin} className="login-next-button">
        Login
      </button>

      
      
     
    </div>
    </div>
  );
};

export default Login;