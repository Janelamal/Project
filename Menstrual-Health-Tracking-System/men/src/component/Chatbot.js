import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getChatbotResponse } from "../service/chatbot";

import "./Chatbot.css";

const GynecologistChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  
  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    
    setIsLoading(true);
    
    try {
      const botReply = await getChatbotResponse(input);
      
      // Parse the JSON string if needed
      let responseText;
      try {
        const parsedResponse = JSON.parse(botReply.response);
        responseText = parsedResponse.response;
      } catch (e) {
        // If parsing fails, use the response as is
        responseText = botReply.response;
      }
      
      const botMessage = { text: responseText, sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } catch (error) {
      const errorMessage = { text: "Sorry, I'm having trouble connecting. Please try again later.", sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
      setInput("");
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
    <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/cancel")}>←</button>
      </div>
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

    <div className="chat-wrapper">
      <div className="chat-container">
      <div className="chat-header">
            <span className="chat-avatar">🩺</span>
            <h2>I'm Your Gynecologist 👩‍⚕️</h2>
          </div>
        <div className="chat-card">
          <div className="chat-content">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="message bot typing-indicator">
                <span></span><span></span><span></span>
              </div>
            )}
          </div>
        </div>
        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about gynecology..."
            className="chat-input enhanced-input"
            disabled={isLoading}
          />
          <button 
            onClick={handleSendMessage} 
            className="send-button enhanced-button"
            disabled={isLoading || !input.trim()}
          >
            Send
          </button>
        </div>
      </div>
      </div>
    </>
  );
};

export default GynecologistChatbot;