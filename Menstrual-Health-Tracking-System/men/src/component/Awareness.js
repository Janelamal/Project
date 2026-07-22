import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';


import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./Awareness.css";

const PeriodAwareness = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
   const navigate = useNavigate();

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const toggleFaq = (index) => {
    setFaqOpen((prevIndex) => (prevIndex === index ? null : index));
  };
  

  const shareOnWhatsApp = () => {
    const customMessage = encodeURIComponent(
      "Track your period and stay informed about your health! Check this out using Zoya!!: "
    );
    window.open(`https://api.whatsapp.com/send?text=${customMessage}`, "_blank");
  };

  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
  };
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    
    <div className={darkMode ? "dark-mode" : ""}>
      <button id="themeToggle" onClick={toggleTheme}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        
      </button>

      <div className="container">
      <div className="hamburger-menu1">
    <button onClick={toggleMenu} className="menu-button1">
      ☰
    </button>
    {menuOpen && (
      <div className="menu-dropdown1">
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
        <h1>Why Track Your Period?</h1>
        <p>
          Tracking your period helps you understand your cycle, predict symptoms, and manage your
          health better.
        </p>

        <div className="info-box-container">
          <div className="info-box">
            <h2>Why Track Your Cycle?</h2>

            <Link to="/Track" className="feature cycle">              ✨ Predict Your Cycle
              <p>Know when your period will start and plan ahead.</p>
            </Link>

            <Link to="/Insights" className="feature symptoms">              🩸 Monitor Symptoms
              <p>Track cramps, mood swings & PMS to stay in control.</p>
            </Link>

            <Link to="/Chatbot" className="feature health">              🩺 Improve Health
              <p>Spot irregularities early & take care of your body.</p>
            </Link>

            <Link to="/Reminder" className="feature plan">
              📅 Plan Better
              <p>Be ready for trips, workouts & important events.</p>
            </Link>
          </div>
        </div>

        {/* Video Section */}
        <div className="video-container">
          <h2>Watch to Learn More</h2>
          <iframe
            src="https://www.youtube.com/embed/T6UWnYE-Gkk"
            title="Tampons Awareness Video"
            allowFullScreen
          ></iframe>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
  <h2>Frequently Asked Questions</h2>
  {[
    { question: "What is a normal cycle length?", answer: "A typical cycle lasts 21-35 days, but it varies from person to person." },
    { question: "Why should I track my period?", answer: "Tracking helps in understanding your cycle, identifying health concerns, and planning ahead." },
  ].map((faq, index) => (
    <div className={`faq ${faqOpen === index ? "open" : ""}`} key={index}>
      <button className="faq-question" onClick={() => toggleFaq(index)}>
        {faq.question} ⬇
      </button>
      <p className="faq-answer">{faq.answer}</p>
    </div>
  ))}
</div>


        {/* Cycle Length Table */}
        {/* Cycle Length Table */}
<div className="table-container">
  <h2>Average Cycle Length Data</h2>
  <table>
    <thead>
      <tr>
        <th>Cycle Length (Days)</th>
        <th>Percentage of Women</th>
      </tr>
    </thead>
    <tbody>
      {[
        ["21-24", "20%"],
        ["25-28", "50%"],
        ["29-32", "25%"],
        ["33+", "5%"],
      ].map(([length, percentage], index) => (
        <tr key={index}>
          <td>{length}</td>
          <td>{percentage}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


        {/* Social Share Buttons */}
        <div className="social-share">
          <p>Share this with friends:</p>
          <button className="share-btn" id="shareWhatsApp" onClick={shareOnWhatsApp}>
            📢 Share on WhatsApp
          </button>
         
        </div>
      </div>
    </div>
    
);
};

export default PeriodAwareness;