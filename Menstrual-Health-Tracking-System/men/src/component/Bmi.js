import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Bmi.css';

function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState('');
  const [dietSectionVisible, setDietSectionVisible] = useState(false);
  const [dietContent, setDietContent] = useState('');
  const [animation, setAnimation] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  
  const navigate = useNavigate();
  const calculateBMI = () => {
    const heightValue = parseFloat(height);
    const weightValue = parseFloat(weight);

    if (!heightValue || !weightValue || heightValue <= 0 || weightValue <= 0) {
      setResult(<span style={{ color: 'red' }}>Please enter valid values for height and weight.</span>);
      setDietSectionVisible(false);
      return;
    }

    const heightInMeters = heightValue / 100;
    const bmi = (weightValue / (heightInMeters ** 2)).toFixed(1);

    let category = '';
    let dietHTML = '';
    let animationHTML = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      dietHTML = (
        <>
          <p>Include calorie-dense foods like nuts, avocados, and whole grains. Eat protein-rich meals.</p>
          <img src="Nuts.jpeg" alt="Nuts" />
          <img src="gc.jpeg" alt="Grilled Chicken" />
        </>
      );
      animationHTML = <img src="vegetables.jpeg" alt="Underweight Animation" />;
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = 'Normal weight';
      dietHTML = <p>Maintain your healthy weight with a balanced diet and regular exercise!</p>;
      animationHTML = <img src="normal.jpeg" alt="Normal Weight Animation" />;
    } else if (bmi >= 25 && bmi < 29.9) {
      category = 'Overweight';
      dietHTML = (
        <>
          <p>Focus on high-fiber foods like vegetables and lean proteins. Avoid sugary drinks.</p>
          <img src="alad.jpg" alt="Salad" />
          <img src="oats.jpeg" alt="Oatmeal" />
        </>
      );
      animationHTML = <img src="ow.jpeg" alt="Overweight Animation" />;
    } else {
      category = 'Obese';
      dietHTML = (
        <>
          <p>Choose low-calorie, nutrient-dense foods. Incorporate more vegetables and lean proteins.</p>
          <img src="vege.jpg" alt="Vegetables" />
          <img src="leanprotein.jpg" alt="Lean Protein" />
        </>
      );
      animationHTML = <img src="Obese.jpeg" alt="Obese Animation" />;
    }

    setResult(
      <>
        Your BMI is <strong>{bmi}</strong>.<br />
        You are classified as <span className="category">{category}</span>.
      </>
    );
    setDietContent(dietHTML);
    setAnimation(animationHTML);
    setDietSectionVisible(true);
  };

  const closeDietSection = () => {
    setDietSectionVisible(false);
  };
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    
    <div className="containerr">
    <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/insights")}>←</button>
        <button className="nav-arrow right-arrow" onClick={() => navigate("/reminder")}>→</button>
      </div>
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
      <h1 className="bmi-heading">Are you eagerly waiting to see your BMI??</h1>

      {/* <h1>BMI Calculator</h1> */}
      <div className="input-group">
        <label htmlFor="height">Height (cm):</label>
        <input
          type="number"
          id="height"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>
      <div className="input-group">
        <label htmlFor="weight">Weight (kg):</label>
        <input
          type="number"
          id="weight"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>
      <button className="btn" onClick={calculateBMI}>Calculate BMI</button>
      <button className="btn" onClick={() => navigate('/Reminder')}>Set Your Reminder</button>
      

      <div className="result">{result}</div>

      {dietSectionVisible && (
        <div className="diet-section">
          <div className="animation">{animation}</div>
          <h2>Diet Suggestions</h2>
          <div>{dietContent}</div>
          <button className="close-btn" onClick={closeDietSection}>Close</button>
        </div>
      )}
    </div>
  );
}

export default BMICalculator;