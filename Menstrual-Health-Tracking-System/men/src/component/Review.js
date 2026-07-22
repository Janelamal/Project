import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import sportsImage from "./Images/sports.png";
import "./Review.css";

const Review = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [nickname, setNickname] = useState("");
  const [reviews, setReviews] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const fetchReviews = async () => {
    try {
      const response = await fetch("http://localhost:5000/Review");
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const submitReview = async () => {
    if (!rating || !reviewText || !reviewTitle || !nickname) {
      alert("Please fill out all fields!");
      return;
    }

    const newReview = { rating, review_text: reviewText, review_title: reviewTitle, nickname };

    try {
      const response = await fetch("http://localhost:5000/Review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReview),
      });

      if (response.ok) {
        fetchReviews();
        setRating(0);
        setReviewText("");
        setReviewTitle("");
        setNickname("");

        navigate("/Buy");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Hamburger Menu Outside the Container */}
      <div className="hamburger-menu">
        <button onClick={toggleMenu} className="menu-button">☰</button>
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

      {/* Main Review Container */}
      <div className="review-container">
        <div className="review-header">
          <img src={sportsImage} alt="Playtex Sport Tampons" className="product-image" />
          <div>
            <h2>My Review</h2>
            <h3 className="product-title">
              Playtex Tampons, All packs (Regular/Super/Super plus Absorbency)
            </h3>
          </div>
        </div>

        <div className="review-section">
          <h4>Give Your Review Here</h4>

          {/* Star Rating */}
          <div className="rating-container">
            <label>Overall Rating</label>
            <div className="stars">
              {[...Array(5)].map((_, index) => {
                const starValue = index + 1;
                return (
                  <span
                    key={index}
                    className={`star ${starValue <= (hover || rating) ? "filled" : ""}`}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHover(starValue)}
                    onMouseLeave={() => setHover(rating)}
                  >
                    ★
                  </span>
                );
              })}
            </div>
            <p>
              {rating} out of 5 stars selected. Product is{" "}
              {rating === 1
                ? "Poor"
                : rating === 5
                ? "Excellent"
                : rating > 1
                ? "Good"
                : ""}
              .
            </p>
          </div>

          {/* Review Textarea */}
          <label>Review</label>
          <textarea
            placeholder="Example: I bought this a month ago and am so happy that I did..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          ></textarea>

          {/* Review Title */}
          <label>Review Title</label>
          <input
            type="text"
            placeholder="Example: Great features!"
            value={reviewTitle}
            onChange={(e) => setReviewTitle(e.target.value)}
          />

          {/* Nickname Input */}
          <label>Nickname</label>
          <input
            type="text"
            placeholder="Example: justine27"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
        </div>
        <button onClick={submitReview} className="submit-button">
          Submit Review
        </button>
      </div>
    </>
  );
};

export default Review;
