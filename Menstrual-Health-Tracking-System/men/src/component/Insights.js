import React, { useState,useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Insights.css";

const symptomDetails = {
  "Blood Pressure Low": "Stay hydrated and consume electrolytes.",
  "Weight Loss": "Monitor diet and ensure you are eating enough.",
  "Achy": "Rest and consider light stretches.",
  "Acne": "Maintain a good skincare routine and avoid oily foods.",
  "Bloated": "Reduce salty foods and stay active.",
  "Blood Pressure High": "Monitor levels and reduce caffeine intake.",
  "Breast Tenderness": "Apply warm compresses and wear comfortable bras.",
  "Constipation": "Increase fiber intake and stay hydrated.",
  "Cramps": "Use a heating pad and try gentle yoga.",
  "Diarrhea": "Stay hydrated and eat light meals.",
  "Dizzy": "Sit down and consume small snacks or sugary drinks.",
  "Fever": "Monitor temperature and rest.",
  "Gas": "Avoid carbonated drinks and eat slowly.",
  "Headache": "Get adequate rest and stay hydrated.",
  "Insomnia": "Create a relaxing bedtime routine.",
  "Itch": "Avoid scratching and use soothing creams.",
  "Mucus": "Stay hydrated and monitor changes.",
  "Nausea": "Eat small meals and sip ginger tea.",
  "PMS": "Practice mindfulness and eat balanced meals.",
  "Spotting": "Track occurrences and consult a doctor if needed.",
  "Sweaty": "Wear light clothing and stay cool.",
  "Tired": "Prioritize rest and eat nutrient-rich foods.",
  "Weight Gain": "Monitor diet and stay active.",
  "Weak": "Eat balanced meals and stay hydrated."
};

const moodDetails = {
  "Romantic": "You could try spending quality time with your partner to enhance your connection.",
  "Confident": "Remember to focus on your strengths and achievements!",
  "Calm": "Try practicing mindfulness or deep breathing exercises.",
  "Angry": "Take deep breaths and consider physical activity to release tension.",
  "Anxious": "Focus on grounding exercises or talk to someone you trust.",
  "Blue": "Sometimes talking about how you feel can lighten the mood.",
  "Cranky": "Consider some alone time or a calming activity like reading.",
  "Confused": "Take a moment to pause and gather your thoughts before acting.",
  "Craving": "Sometimes cravings can be satisfied by drinking water or healthy snacks.",
  "Depressed": "It's important to talk to someone or seek professional help.",
  "Emotional": "Acknowledge your feelings and try journaling or talking it out.",
  "Excited": "Enjoy the moment, and share your excitement with others!",
  "Frustrated": "Take a short break and engage in a relaxing activity.",
  "Forgetful": "Try using reminders or organizing tasks visually to help focus.",
  "Happy": "Embrace your happiness and spread positive energy around you!",
  "Naughty": "You could try playful activities or harmless pranks to channel this mood.",
  "Irritated": "Take a few deep breaths or engage in a hobby to relax.",
  "Jealous": "Remember that comparisons often don’t reflect the full picture of others’ lives.",
  "Lazy": "Try to do a small task to break the cycle and motivate yourself.",
  "Peaceful": "Enjoy the stillness and take time to relax and recharge.",
  "Sad": "Allow yourself to feel your emotions and seek support from others if needed.",
  "Sexy": "Confidence is key! Embrace and enjoy your body as it is.",
  "Sleepy": "Consider taking a nap or drinking a warm beverage to relax.",
  "Stressed": "Try some relaxation techniques like yoga or progressive muscle relaxation.",
  "Unfocused": "Consider creating a to-do list or breaking tasks into smaller steps."
};

const loveDetails = {
  "Intimacy": "Open communication with your partner is key.",
  "Cycle Phases": "Understand how hormonal changes influence emotions.",
  "Self-Care": "Prioritize your own well-being.",
  "Long-Distance": "Stay connected through regular calls and video chats.",
  "Trust": "Work on building mutual trust with your partner.",
  "Jealousy": "Acknowledge feelings of jealousy and discuss boundaries openly.",
  "Romantic Gestures": "Surprise your partner with thoughtful acts to show you care.",
  "Commitment": "Work together to build a strong foundation for the future.",
  "Communication": "Honest and open communication is crucial in a relationship."
};

const pillDetails = {
  "Consistency": "Take your pill at the same time daily.",
  "Missed Dose": "Follow instructions for missed pills carefully.",
  "Side Effects": "Monitor and consult a doctor if needed.",
  "Switching Pills": "Consult with your doctor before switching birth control pills.",
  "New Pill Start": "Begin the new pill as prescribed, and follow the instructions exactly.",
  "Effectiveness": "Remember that no pill is 100% effective; use additional protection if needed.",
  "Interaction with Other Medications": "Ensure your pill doesn't interact with other prescribed medications."
};

const flowDetails = {
  "Heavy Flow": "Ensure you stay hydrated and eat iron-rich foods.",
  "Light Flow": "Track it to detect any irregularities.",
  "Irregular Flow": "Consult a healthcare provider if it persists.",
  "Painful Flow": "Try using a heating pad or pain relievers as needed.",
  "Spotting Between Periods": "Monitor occurrences and discuss with a doctor if it continues.",
  "Clotting": "This can be normal but consult a doctor if clots are large or persistent.",
  "Missed Period": "Take a pregnancy test if applicable and consult a doctor if the problem persists."
};

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [details, setDetails] = useState({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  const navigate = useNavigate();
  const containerRef = useRef();

  const categories = [
    { name: "Symptoms", img: "symptoms.jpg", details: symptomDetails },
    { name: "Moods", img: "moods.jpg", details: moodDetails },
    { name: "Love", img: "love.jpg", details: loveDetails },
    { name: "Pill", img: "pill.jpg", details: pillDetails },
    { name: "Flow", img: "flow.jpg", details: flowDetails }
  ];
  const handleCheckboxChange = async(categoryName, checkbox) => {
    setSelectedCheckboxes((prev) => ({
      ...prev,
      [categoryName]: {
        ...prev[categoryName],
        [checkbox]: !prev[categoryName]?.[checkbox]
      }
    }));
  };
  const showCheckboxes = (categoryName, categoryDetails) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedCategory(categoryName);
      //setDetails(categoryDetails);
      setIsLoading(false);
    }, 1000); // Simulate loading
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setSelectedCategory(""); // Reset the selected category
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="app1">
    <header>
    <h1>Insights</h1>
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
    </header>
    <div className="arrow-container2">
    <button className="nav-arrow left-arrow2" onClick={() => navigate("/track")}> ←</button>
    <button className="nav-arrow right-arrow2" onClick={() => navigate("/bmi")}> →</button>

</div>
      <div className="container" ref={containerRef}>
        <div className="categories">
          {categories.map((category) => (
            <div
              key={category.name}
              className="category"
              onClick={(e) => {
                e.stopPropagation(); // Prevent click event from bubbling up to document
                showCheckboxes(category.name, category.details);
              }}            >
              <img src={category.img} alt={category.name} />
              <label>{category.name}</label>
            </div>
          ))}
            <button className="bmi-button" onClick={() => navigate("/Bmi")}>
  <img src="bmi.jpg" alt="BMI Icon" className="button-image" />
  Go to BMI Calculator
</button>
        </div>
        <div className="output">
          {isLoading ? (
            <div className="loader"></div>
          ) : selectedCategory ? (
            <>
              <h3>{selectedCategory}</h3>
              <div className="checkboxes">
              {Object.entries(
                  categories.find((category) => category.name === selectedCategory).details
                ).map(([key, value]) => (
                  <div className="checkbox-container" key={key}>
                    <input type="checkbox" id={key} 
                    checked={selectedCheckboxes[selectedCategory]?.[key] || false}
                      onChange={() => handleCheckboxChange(selectedCategory, key)}
                    />
                    <label htmlFor={key}>
                      {key}
                    </label>
                    {selectedCheckboxes[selectedCategory]?.[key] && (
                      <span className="tooltip">{value}</span>
                    )}
                   
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p>Select a category to dive deeper into personalized insights and suggestions.</p>
          )}
        </div>
      
      </div>
    </div>
  );
};

export default App;
