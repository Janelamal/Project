import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
    
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6; // Password must be at least 6 characters
  };

  const handleNext = async () => {
    let valid = true;

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters long.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (confirmPassword !== password) {
      setConfirmPasswordError("Passwords do not match.");
      valid = false;
    } else {
      setConfirmPasswordError("");
    }

    if (!isAgreed) {
      alert("Please agree to the terms and conditions to proceed.");
      valid = false;
    }

    if (valid) {
      try {
        const response = await axios.post("http://localhost:5000/Signup", {
          email,
          password,
        });
        alert(response.data.message);
        navigate("/");
      } catch (error) {
        console.error(error.response || error);
        if (error.response && error.response.data && error.response.data.message) {
          alert(error.response.data.message);
        } else {
          alert("An unexpected error occurred. Please try again.");
        }
      }
    }
  };
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="container21">
    <div className="hamburger-menu">
        <button onClick={toggleMenu} className="menu-button">
          ☰
        </button>
        {menuOpen && (
          <div className="menu-dropdown">
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/signup")}>Signup</li>
              <li onClick={() => navigate("/login")}>Login</li>
 </ul>
          </div>
        )}
      </div>
      <h1 className="headerrr">Sign Up</h1>
      <div className="formContainerrrr">
        {/* Email Input */}
        <label className="label">
          Enter email
          <span className="tooltipp">Use your active email to receive updates.</span>
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          className={`input ${emailError ? "errorInput" : ""}`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <p className="helperText">{emailError}</p>}

        {/* Password Input */}
        <label className="label">Enter password</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className={`input ${passwordError ? "errorInput" : ""}`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "🙅‍♀️" : "👁"}
          </span>
        </div>
        {passwordError && <p className="helperText">{passwordError}</p>}

        {/* Confirm Password Input */}
        <label className="label">Confirm password</label>
        <div className="password-wrapper">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            className={`input ${confirmPasswordError ? "errorInput" : ""}`}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <span className="eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? "🙅‍♀️" : "👁"}
          </span>
        </div>
        {confirmPasswordError && <p className="helperText">{confirmPasswordError}</p>}

        {/* Terms and Conditions */}
        <p className="terms">
          By submitting, you agree to our{" "}
          <a
            href="#"
            className="link"
            onClick={(e) => {
              e.preventDefault();
              setShowModal(true);
            }}
          >
            terms and conditions
          </a>
        </p>

        {/* Next Button */}
        <button className="nextButton" onClick={handleNext}>
          Next
        </button>
      </div>

      {/* Modal for Terms and Conditions */}
      {showModal && (
        <div className="modal">
          <div className="modalContent">
            <h2>Terms and Conditions</h2>
            <p>
              1. By signing up, you agree to share your information with us.<br />
              2. You must use a valid email address for communication purposes.<br />
              3. We ensure data privacy and security according to our policies.<br />
              4. Users are expected to abide by the community guidelines.
            </p>
            <div className="checkboxContainerrr">
              <input
                type="checkbox"
                id="agreeCheckbox"
                onChange={(e) => setIsAgreed(e.target.checked)}
              />
              <label htmlFor="agreeCheckbox">I agree to the terms and conditions.</label>
            </div>
            <button
              className="closeButton"
              onClick={() => setShowModal(false)}
              disabled={!isAgreed}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUp;
