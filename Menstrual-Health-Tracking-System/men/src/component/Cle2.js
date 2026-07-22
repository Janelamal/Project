import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import "./Sup.css"; // Import the CSS file for styling

import mainImageSrc from "./Images/cre.png"; // Default main image
import c1 from "./Images/csup1.png";
import c2 from "./Images/csup2.png";
import c3 from "./Images/csup3.png";


const ProductDetails = () => {
  const [mainImage, setMainImage] = useState(mainImageSrc);
  const [activeSection, setActiveSection] = useState(null);
  const navigate = useNavigate();

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const thumbnails = [c1, c2, mainImageSrc];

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
        <div className="logoe">Zoya</div>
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
          <h2>Playtex Clean Comfort™ Tampons, Regular Absorbency</h2>
          <p className="subtitle">Playtex Clean Comfort™ Organic Cotton Core Tampons with 40% Less Plastic¹</p>

          <button className="buy-button" onClick={() => navigate("/Buy")}>
  Where to Buy
</button>


          <p className="product-description">
          Playtex Clean Comfort™ organic cotton core tampons are taking a small step towards making a bigger impact than before. 
          The most effective way to combat plastic pollution is to reduce the amount being produced, so we’ve thoughtfully designed this tampon applicator with 40% less plastic1.
           Each applicator has a rounded plastic tip for comfortable insertion and cardboard for the rest, eliminating up to 140 plastic plungers a year2.
            Contains a 100% organic cotton core and string that’s free from chlorine, fragrances and dyes. 
          Featuring 360° PROTECTION® which is designed to fit and adjust to your body with every move.
           This is a great option for those who want to make an eco-friendly change without compromising on comfort.
          </p>

          {/* Collapsible Sections */}
          <div className="collapsible-section">
            <div className="section-header" onClick={() => toggleSection("benefits")}>
              Benefits <span>{activeSection === "benefits" ? "−" : "+"}</span>
            </div>
            {activeSection === "benefits" && (
  <ul className="section-content">
    <li>Comfortable Feel</li>
    <li>40% Less Plastic1</li>
    <li>100% Organic Cotton Core and String</li>
    <li>360° Protection®</li>
    
  </ul>
)}

          </div>

          <div className="collapsible-section">
            <div className="section-header" onClick={() => toggleSection("ingredients")}>
              Ingredients <span>{activeSection === "ingredients" ? "−" : "+"}</span>
            </div>
            {activeSection === "ingredients" && (
              <p className="section-content">Tampon: Organic Cotton Fiber, Organic Soap (Fiber Finish), Citric Acid (Naturally Derived Preservative)

String: Organic Cotton Fiber, Wax Blend (Paraffin, Butyl Stearate, Carnauba Wax, Acrylic Polymer and Acetic Acid)</p>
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
