import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./Product.css";

const App = () => {
          const navigate = useNavigate();
      
        const [menuOpen, setMenuOpen] = useState(false);
        const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="containerp">
    <nav className="navbar">
    <div className="nav-links">
      {/* Dropdown for Products */}
      <div className="nav-item">
        <span>Products</span>
        <div className="dropdown">
        <Link to="/Protection" className="dropdown-link">Sports Tampons</Link>
        <Link to="/Clean" className="dropdown-link">Clean comfort  Tampons</Link>
        <Link to="/Buy" className="dropdown-link">Shop all</Link>
        </div>
       
      </div>
      <Link to="/Awareness" className="about-text1">About</Link> 
    </div>
    <div className="logo">Zoya's Tampons For You</div>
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
              <li onClick={() => navigate("/track")}>Track Your Cycle</li>
              <li onClick={() => navigate("/insights")}>Symptoms</li>
              <li onClick={() => navigate("/bmi")}>BMI</li>
              <li onClick={() => navigate("/reminder")}>Reminder</li>
              <li onClick={() => navigate("/product")}>Buy</li>
              <li onClick={() => navigate("/orders")}>My Orders</li>
              <li onClick={() => navigate("/cancel")}>Canceled Orders</li>
              <li onClick={() => navigate("/chatbot")}>Gynecologist</li>
              <li onClick={() => navigate("/")}>Logout</li>




            </ul>
          </div>
        )}
      </div>
    <div className="nav-links">
      {/* <span>Explore Playtex®</span>
      <span>About</span> */}
    </div>
  </nav>
      
        
      <div className="features">
        <Feature
          img="f1.png"
          title="360°® Sport Level Protection®"
          description="Designed to fit your body and its every move"
        />
        <Feature
          img="f2.png"
          title="Tapered Tip"
          description="Gentle and smooth insertion"
        />
        <Feature
          img="f3.png"
          title="FlexFit® Technology"
          description="Absorbs quickly to trap leaks"
        />
        <Feature
          img="f4.png"
          title="Leak Defense"
          description="Anti-leak backup layer"
        />
      </div>
    </div>
  );
};

const Feature = ({ img, title, description }) => {
  return (
    <div className="feature-card">
      <div className="feature-image">
        <img src={require(`./Images/${img}`)} alt={title} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </div>
  );
};

export default App;
