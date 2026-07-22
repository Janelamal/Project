import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import sportsImg1 from "./Images/sports1.png";
import sportsImg2 from "./Images/sports2.png";
import sportsImg3 from "./Images/sports3.png";
import sportsImg4 from "./Images/sports4.png";
import sportsImgback from "./Images/sportflip.png";
import "./Protection.css";

const Protection = () => {
  const navigate = useNavigate();
      const [menuOpen, setMenuOpen] = useState(false);

  const handleDoubleClick = () => {
    navigate("/Sup");
  };
  const handleDoubleClick1 = () => {
    navigate("/Sup1");
  };
  const handleDoubleClick2 = () => {
    navigate("/Sup2");
  };
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="containeri">
      {/* Navbar */}
       <nav className="navbare">
              <div className="nav-linkse">
                <div className="nav-iteme">
                  <span>Products</span>
                  <div className="dropdowne">
                    <Link to="/Product" className="dropdown-linke">About our Tampons</Link>
                    <Link to="/Clean" className="dropdown-linke">Clean Comfort Tampons</Link>
                    <Link to="/Buy" className="dropdown-linke">Shop all</Link>
                    
                   </div>
                </div>
              
              </div>
              <div className="logoe">Here our sports Tampons</div>
              <div className="nav-linkse">
          <span className="about-text" onClick={() => navigate("/Awareness")}>About</span>
          </div>
            </nav>
            <div className="hamburger-menu1">
        <button onClick={toggleMenu} className="menu-button1">☰</button>
        {menuOpen && (
          <div className="menu-dropdown1">
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/signup")}>Signup</li>
              <li onClick={() => navigate("/track")}>Track Your Cycle</li>
              <li onClick={() => navigate("/insights")}>Symptoms</li>
              <li onClick={() => navigate("/bmi")}>BMI</li>
              <li onClick={() => navigate("/reminder")}>Reminder</li>
              <li onClick={() => navigate("/product")}>Buy</li>
              <li onClick={() => navigate("/orders")}>My Orders</li>
              <li onClick={() => navigate("/cancel")}>Canceled Orders</li>


            </ul>
          </div>
        )}
      </div>
      {/* Product Section */}
      <div className="product-container">
        <div className="product-card" onDoubleClick={handleDoubleClick}>
          <img src={sportsImg1} className="default-img" alt="Sport Tampons" />
          <img src={sportsImgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex Sport Tampons, Multipack (Super Absorbency)</h3>
          
        </div>
        <div className="product-card" onDoubleClick={handleDoubleClick1}>
          <img src={sportsImg2} className="default-img" alt="Sport Tampons" />
          <img src={sportsImgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex Sport Tampons, Multipack (Super Plus Absorbency)</h3>
          
        </div>
        <div className="product-card" onDoubleClick={handleDoubleClick2}>
          <img src={sportsImg3} className="default-img" alt="Sport Tampons" />
          <img src={sportsImgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex Sport Tampons, Regular Absorbency</h3>
          
        </div>
        
      </div>
    </div>
  );
};

export default Protection;
