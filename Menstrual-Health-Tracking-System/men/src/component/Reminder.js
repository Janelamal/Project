import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Reminder.css";

const Reminder = () => {
  const [reminderType, setReminderType] = useState("Upcoming");
  const [date, setDate] = useState("");
  const [reminderMessage, setReminderMessage] = useState(""); // State for moving message
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Get logged-in user email from local storage (from Login Page)
  const email = localStorage.getItem("userEmail");

  useEffect(() => {
    axios.get(`http://localhost:5000/Reminder/${email}`).then((response) => {
      if (response.data.length > 0) {
        const reminder = response.data[0];

        // Ensure the date is displayed correctly
        const localDate = new Date(reminder.date).toLocaleDateString("en-GB", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });

        // Set the moving reminder message
        setReminderMessage(`Reminder: You have ${reminder.reminder_type} on ${localDate}`);
      }
    });
  }, [email]);

  const handleSetReminder = async () => {
    if (!date) {
      alert("Please select a date!");
      return;
    }
  
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Remove time part to compare only dates
  
    if (selectedDate < today) {
      alert("Please select a future date!");
      return;
    }
  
    try {
      await axios.post("http://localhost:5000/Reminder", {
        email,
        reminder_type: reminderType,
        date,
      });
      setReminderMessage(`Reminder: You have ${reminderType} on ${date}`);
    } catch (error) {
      console.error("Axios Error:", error.response?.data || error);
      alert("Error setting reminder.");
    }
  };
  
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Moving note section */}
      {reminderMessage && (
        <div className="moving-note">
          <marquee behavior="scroll" direction="left">{reminderMessage}</marquee>
        </div>
      )}
      <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/bmi")}>←</button>
        <button className="nav-arrow right-arrow" onClick={() => navigate("/product")}>→</button>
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
              <li onClick={() => navigate("/remainder")}>Remainder</li>
              <li onClick={() => navigate("/product")}>Buy</li>
              <li onClick={() => navigate("/orders")}>My Orders</li>
              <li onClick={() => navigate("/cancel")}>Canceled Orders</li>
              <li onClick={() => navigate("/chatbot")}>Gynecologist</li>
              <li onClick={() => navigate("/")}>Logout</li>
            </ul>
          </div>
        )}
      </div>

      <div className="reminder-container">
        <h2>Set a Reminder</h2>
        <label>Reminder Type:</label>
        <select value={reminderType} onChange={(e) => setReminderType(e.target.value)}>
          <option value="Upcoming">Upcoming</option>
          <option value="Ovulation">Ovulation</option>
        </select>

        <label>Select Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        <button onClick={handleSetReminder}>Set Reminder</button>
      </div>
    </>
  );
};

export default Reminder;
