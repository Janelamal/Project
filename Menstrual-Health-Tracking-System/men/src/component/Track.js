import React, { useState } from "react";
import Calendar from "react-calendar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "react-calendar/dist/Calendar.css";
import "./web.css";

const App = () => {
    const navigate = useNavigate();
      const [menuOpen, setMenuOpen] = useState(false);
  const [trackerData, setTrackerData] = useState({
    lastPeriod: "",
    duration: 0,
    cycleLength: 0,
  });

  const [trackerResults, setTrackerResults] = useState({
    periodDates: [],
    ovulationDates: [],
  });

  const [monthOffset, setMonthOffset] = useState(0); // Controls current set of calendars displayed
  const [showCalendars, setShowCalendars] = useState(false); // Determines if calendars should display

  const handleInputChange = (e) => {
    setTrackerData({
      ...trackerData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateCycle = () => {
    const { lastPeriod, cycleLength,duration } = trackerData;

    if (!lastPeriod || cycleLength <= 0|| duration <= 0) {
      alert("Please fill all the fields with valid data.");
      return;
    }

    const periodDates = [];
    const ovulationDates = [];
    const startDate = new Date(lastPeriod);

    // Calculate dates for 12 months in the future
    let currentDate = new Date(startDate);
    for (let i = 0; i < 60; i++) {
      const nextPeriodDate = new Date(
        currentDate.getTime() + cycleLength * 24 * 60 * 60 * 1000
      );
      const ovulationStartDate = new Date(
        nextPeriodDate.getTime() - 14 * 24 * 60 * 60 * 1000
      );
      const ovulationEndDate = new Date(
        ovulationStartDate.getTime() + 4 * 24 * 60 * 60 * 1000
      );
      // Add all dates within the period duration
    for (let j = 0; j < duration; j++) {
        const periodDay = new Date(nextPeriodDate.getTime() + j * 24 * 60 * 60 * 1000);
        periodDates.push(periodDay);
      }

     
      ovulationDates.push(ovulationStartDate, ovulationEndDate);

      currentDate = nextPeriodDate; // Move to next period
    }

    // Calculate dates for 12 months in the past
    currentDate = new Date(startDate);
    for (let i = 0; i < 60; i++) {
      const prevPeriodDate = new Date(
        currentDate.getTime() - cycleLength * 24 * 60 * 60 * 1000
      );
      const ovulationStartDate = new Date(
        prevPeriodDate.getTime() - 14 * 24 * 60 * 60 * 1000
      );
      const ovulationEndDate = new Date(
        ovulationStartDate.getTime() + 4 * 24 * 60 * 60 * 1000
      );
       // Add all dates within the period duration
    for (let j = 0; j < duration; j++) {
        const periodDay = new Date(prevPeriodDate.getTime() + j * 24 * 60 * 60 * 1000);
        periodDates.unshift(periodDay);
      }
      
      ovulationDates.unshift(ovulationStartDate, ovulationEndDate);

      currentDate = prevPeriodDate; // Move to previous period
    }

    setTrackerResults({
      periodDates,
      ovulationDates,
    });

    
    axios
    .post("http://localhost:5000/Track", {
      userId: 1, // Assuming you have a user ID, you need to pass this too
      lastPeriodDate: trackerData.lastPeriod,
      periodLength: trackerData.duration,
      cycleLength: trackerData.cycleLength,
    })
    .then((response) => {
      console.log(response.data.message); // Successful data save
    })
    .catch((error) => {
      console.error("Error saving data:", error);
    });
  

    setShowCalendars(true); // Display calendars after tracking
  };

  const getTileClassName = ({ date, view }) => {
    if (view === "month") {
      const isPeriod = trackerResults.periodDates.some(
        (d) => d.toDateString() === date.toDateString()
      );
      const isOvulation = trackerResults.ovulationDates.some(
        (d) => d.toDateString() === date.toDateString()
      );

      if (isPeriod) return "period-date";
      if (isOvulation) return "ovulation-date";
    }
    return null;
  };
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    
    <div className="tracker-container1">
    <header className="you">
    <h1>Track Your Cycle</h1>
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
    <div className="arrow-container1">
    <button className="nav-arrow left-arrow1" onClick={() => navigate("/")}> ←</button>
    <button className="nav-arrow right-arrow1" onClick={() => navigate("/insights")}> →</button>

</div>
      <h1>Answer three easy questions and get a customized period tracker!</h1>
      <form>
      <form className="tracker-form">
  <div className="form-group">
    <label htmlFor="lastPeriod">Date of your last period?</label>
    <input
      type="date"
      id="lastPeriod"
      name="lastPeriod"
      value={trackerData.lastPeriod}
      onChange={handleInputChange}
    />
  </div>
  <div className="form-group">
    <label htmlFor="duration">How long did it last?</label>
    <input
      type="number"
      id="duration"
      name="duration"
      value={trackerData.duration}
      onChange={handleInputChange}
      min="1"
    />
  </div>
  <div className="form-group">
    <label htmlFor="cycleLength">What's your usual cycle length?</label>
    <input
      type="number"
      id="cycleLength"
      name="cycleLength"
      value={trackerData.cycleLength}
      onChange={handleInputChange}
      min="1"
    />
  </div>
  <div className="button-group">
  <button type="button" onClick={calculateCycle}>
    Track Now
  </button>
  <button type="button" onClick={() => navigate("/insights")}>
    Go To
  </button>
</div>

</form>

      </form>

      {showCalendars && (
        <div>
          <div className="calendar-container">
            <button
              className="arrow-button"
              onClick={() => setMonthOffset(monthOffset - 3)}
            >
              ◀ Prev
            </button>
            <div className="calendars">
            {[0, 1, 2].map((offset) => (
  <Calendar
    key={offset}
    tileClassName={getTileClassName}
    activeStartDate={new Date(new Date().setMonth(new Date().getMonth() + monthOffset + offset, 1))}
  />
))}




            </div>
            <button
              className="arrow-button"
              onClick={() => setMonthOffset(monthOffset + 3)}
            >
              Next ▶
            </button>
          </div>
          <div className="legend">
            <p>
              <span className="legend-period"></span> Period Dates
            </p>
            <p>
              <span className="legend-ovulation"></span> Ovulation Dates
            </p>
          </div>
        </div>
      )}
    </div>
    
  );
};

export default App;
