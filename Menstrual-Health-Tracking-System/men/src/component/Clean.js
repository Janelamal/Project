import React, { useState } from "react";
import { useNavigate } from "react-router-dom";import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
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
            <Link to="/Cleanbuy" className="dropdown-link">Buy clean comfort Tampons</Link>
            <Link to="/Buy" className="dropdown-link">Shop all</Link>
            </div>
           
          </div>
          <Link to="/Awareness" className="about-text1">About</Link> 
        </div>
        <div className="logo">Zoya</div>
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
          img="c1.png"
          title="360°® Protection®"
          description="Shapes to your body to protect against leaks"
        />
        <Feature
          img="c2.png"
          title="100% Organic Cotton Core and String"
          description="Free from chlorine,fragrances and dyes"
        />
        <Feature
          img="c3.png"
          title="Eco-Friendly Cardboard Plunger"
          description="Eliminates up to 140 plastic plungers a year"
        />
        <Feature
          img="c4.png"
          title="Plastic Where It matters"
          description="For comfortable insertion"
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
