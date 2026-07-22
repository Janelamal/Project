import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import "./Sup.css"; // Import the CSS file for styling

import mainImageSrc from "./Images/sports.png"; // Default main image
import t1 from "./Images/t1.png";
import t2 from "./Images/t2.png";
import t3 from "./Images/t3.png";
import t4 from "./Images/t4.png";
import t5 from "./Images/t5.png";

const ProductDetails = () => {
  const [mainImage, setMainImage] = useState(mainImageSrc);
  const [activeSection, setActiveSection] = useState(null);
  const navigate = useNavigate();

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const thumbnails = [t1, t2, t3, t4, t5, mainImageSrc];

  return (
    <div className="product-container">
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
        <div className="logoe">Zoya's Tampons </div>
        <div className="nav-linkse">
        <span onClick={() => navigate("/Awareness")} className="about-text">About</span>
         
         
        </div>
      </nav>

      {/* Product Display */}
      <div className="product-content">
        {/* Left Side - Image Gallery */}
        <div className="product-images">
          <img src={mainImage} alt="Main Product" className="main-image" />
          <div className="thumbnail-gallery">
            {thumbnails.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="thumbnail"
                onClick={() => setMainImage(image)}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Product Info */}
        <div className="product-info">
          <h2>Playtex Sport Tampons, Multipack (Regular Absorbency)</h2>
          <p className="subtitle">Protection for Bodies in Motion</p>

          <button className="buy-button" onClick={() => navigate("/Buy")}>
  Where to Buy
</button>


          <p className="product-description">
            Playtex® Sport® Tampons are the #1 sport tampon. They are the <b>ONLY</b> tampons with a tapered tip and a <b>NO-SLIP GRIP</b> for gentle, smooth insertion. Our <b>360° SPORT LEVEL PROTECTION®</b> tampons provide a protective leakage barrier designed to fit your body and its every move...
          </p>

          {/* Collapsible Sections */}
          <div className="collapsible-section">
            <div className="section-header" onClick={() => toggleSection("benefits")}>
              Benefits <span>{activeSection === "benefits" ? "−" : "+"}</span>
            </div>
            {activeSection === "benefits" && (
  <ul className="section-content">
    <li>The only applicator with a tapered tip</li>
    <li>No-Slip Grip: easy to hold in place</li>
    <li>360°® Sport Level Protection®</li>
    <li>FlexFit® Technology: absorbs quickly</li>
    <li>Leak Defense: anti-leak backup layer</li>
    <li>Long-lasting comfort, freshness, and all-around protection</li>
    <li>Fragrance-free</li>
    <li>FSA, HSA, and HRA-eligible</li>
  </ul>
)}

          </div>

          <div className="collapsible-section">
            <div className="section-header" onClick={() => toggleSection("ingredients")}>
              Ingredients <span>{activeSection === "ingredients" ? "−" : "+"}</span>
            </div>
            {activeSection === "ingredients" && (
              <p className="section-content">- Rayon and/ or Cotton Fiber, Polyester, Polysorbate 20, Wax Blend (Paraffin, Butyl Stearate, and Carnauba Wax) and Polymer Wax Dispersion</p>
            )}
          </div>

          <div className="collapsible-section">
            <div className="section-header" onClick={() => toggleSection("instructions")}>
              Instructions <span>{activeSection === "instructions" ? "−" : "+"}</span>
            </div>
            {activeSection === "instructions" && (
  <ul className="section-content">
    <li>Wash your hands and unwrap the tampon.</li>
    <li>Ensure the applicator tip is rounded and strings are hanging out the bottom of the applicator.</li>
    <li>Get in a comfortable position; try sitting on the toilet with knees apart or standing with one foot on the toilet seat.</li>
    <li>Hold the applicator at the finger grip (in the middle of the applicator) using your thumb and middle finger.</li>
    <li>Place the applicator tip into your vagina at a 45˚ angle.</li>
    <li>Gently slide the applicator all the way into your vagina until your fingers touch your vaginal opening.</li>
    <li>Push the plunger all the way into the barrel with your pointer finger to release the tampon into your body.</li>
    <li>Still holding the finger grip, gently pull out the two-piece applicator.</li>
    <li>The tampon should now be comfortably inside you with the strings outside your body.</li>
    <li>Place the used applicator back into the wrapper and throw it away. <b>DO NOT FLUSH THE APPLICATOR.</b></li>
    <li>When ready to remove the tampon, relax your muscles and gently pull down on the strings.</li>
    <li>Discard the tampon in an appropriate waste container.</li>
  </ul>
)}

          </div>

          <div className="collapsible-section">
            <div className="section-header" onClick={() => navigate("/Review")}>
              Reviews <span>→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
