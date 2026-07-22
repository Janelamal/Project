import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Reminder.css";

const Reminder = () => {
  const [reminderType, setReminderType] = useState("Upcoming");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  // Get logged-in user email from local storage (from Login Page)
  const email = localStorage.getItem("userEmail");
  console.log("User Email:", email);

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
  
        alert(`You will get ${reminder.reminder_type} on ${localDate}`);
      }
    });
  }, [email]);
  

  const handleSetReminder = async () => {
    if (!date) {
      alert("Please select a date!");
      return;
    }
    
    try {
      console.log("Sending reminder:", email, reminderType, date); // Debugging logs
      await axios.post("http://localhost:5000/Reminder", {
        email,
        reminder_type: reminderType,
        date,
      });
      alert("Reminder set successfully!");
    } catch (error) {
      console.error("Axios Error:", error.response?.data || error);
      alert("Error setting reminder.");
    }
  };
  
  return (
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
  );
};

export default Reminder;