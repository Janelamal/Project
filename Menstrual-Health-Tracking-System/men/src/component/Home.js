import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech synthesis is not supported in this browser.");
      return;
    }

    const synth = window.speechSynthesis;

    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const voices = synth.getVoices();
    const femaleVoice = voices.find((voice) =>
      voice.name.toLowerCase().includes("female") || voice.gender === "female"
    );

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = femaleVoice || voices[0];
    utterance.pitch = 1;
    utterance.rate = 1;

    synth.speak(utterance);
    setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
  };

  return (
    <div className="container">
      {/* Moving Disclaimer */}
      <div className="movingNote">
  <span>
    Note: Content provided here is not to be taken as medical advice, diagnosis, or treatment.
  </span>
</div>


      {/* Avatar Section */}
      <div className="avatarContainer">
        <div
          className="avatar"
          onClick={() =>
            speak(
              "Hello! I am Zoya. I am here to help you track your cycles and give insights about your health."
            )
          }
          style={{ cursor: "pointer" }}
        >
          <div className="avatarImage">👩‍🦰</div>
        </div>
      </div>

      {/* Greeting and Description */}
      <h1 className="greeting">Hello!</h1>
      <p className="description">
        I am Zoya. I am here to help you track your cycles and give insights
        about your health :)
      </p>

      {/* Buttons */}
      <div className="buttonsContainer">
        <button className="signUpButton" onClick={() => navigate("/Signup")}>
          Sign Up
        </button>
        <button className="loginButton" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </div>
  );
};

export default Home;