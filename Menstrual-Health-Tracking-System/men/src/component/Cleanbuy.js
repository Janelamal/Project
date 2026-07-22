import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";
import cimg from "./Images/cre.png";
import cimg1 from "./Images/csup.png";
import cimgback from "./Images/csup3.png";
import "./Protection.css";

const Protection = () => {
  const navigate = useNavigate();

  const handleDoubleClick = () => {
    navigate("/Cle");
  };
  const handleDoubleClick1 = () => {
    navigate("/Cle2");
  };
 
  return (
    <div className="containeri">
      {/* Navbar */}
      <div className="containeril">
      {/* Navbar */}
      <nav className="navbare">
        <div className="nav-linkse">
          <div className="nav-iteme">
            <span>Products</span>
            <div className="dropdowne">
              <Link to="/Protection" className="dropdown-linke">Sports Tampons</Link>
              <Link to="/Clean" className="dropdown-linke">Clean Comfort</Link>
              <Link to="/Buy" className="dropdown-linke">Shop all</Link>
            
              
              
            </div>
          </div>
          
        </div>
        <div className="logoe">Zoya</div>
        <div className="nav-linkse">
        <span onClick={() => navigate("/Awareness")} className="about-text">About</span>

          
        </div>
      </nav>
</div>
      {/* Product Section */}
      <div className="product-container">
        <div className="product-card" onDoubleClick={handleDoubleClick}>
          <img src={cimg1} className="default-img" alt="Sport Tampons" />
          <img src={cimgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex Clean ComfortTM Tampons, Super Absorbency</h3>
          
        </div>
        <div className="product-card" onDoubleClick={handleDoubleClick1}>
          <img src={cimg} className="default-img" alt="Sport Tampons" />
          <img src={cimgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex Clean ComfortTM Tampons, Regular Absorbency</h3>
          
        </div>
        {/* <div className="product-card" onDoubleClick={handleDoubleClick2}>
          <img src={cimg2} className="default-img" alt="Sport Tampons" />
          <img src={cimgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex Clean ComfortTM Tampons, Multipack (Regular/Super Absorbency)</h3>
          
        </div> */}
        {/* <div className="product-card" onDoubleClick={handleDoubleClick}>
          <img src={sportsImg4} className="default-img" alt="Sport Tampons" />
          <img src={sportsImgback} className="hover-img" alt="Sport Tampons Hover" />
          <h3>Playtex® Sport® Tampons, Super Absorbency</h3>
          
        </div> */}
      </div>
    </div>
  );
};

export default Protection;
