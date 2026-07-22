import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Orders.css";

const CanceledOrders = () => {
  const [canceledOrders, setCanceledOrders] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCanceledOrders = JSON.parse(localStorage.getItem("canceledOrders")) || [];
    setCanceledOrders(savedCanceledOrders);
  }, []);

  return (
    <>
      {/* Navigation Arrows */}
      <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/orders")}>
          ←
        </button>
        <button className="nav-arrow right-arrow" onClick={() => navigate("/chatbot")}>
          →
        </button>
      </div>

      {/* Hamburger Menu */}
      <div className="hamburger-menu">
        <button onClick={() => setMenuOpen(!menuOpen)} className="menu-button">☰</button>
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

      {/* Canceled Orders Section */}
      <div className="orders-container">
        <h1>Canceled Orders</h1>
        {canceledOrders.length === 0 ? (
          <p>No canceled orders found.</p>
        ) : (
          <ul>
            {canceledOrders.map((order, index) => (
              <li key={index}>
                <p><strong>Order Date:</strong> {new Date(order.date).toLocaleDateString()}</p>
                <p><strong>Canceled Date:</strong> {order.canceledDate ? new Date(order.canceledDate).toLocaleDateString() : "N/A"}</p>
                <p><strong>Name:</strong> {order.name}</p>
                <p><strong>Email:</strong> {order.email}</p>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Total:</strong> ₹{order.total.toFixed(2)}</p>
                <p><strong>Products:</strong></p>
                <ul className="product-list">
                  {order.cart.map((item, idx) => (
                    <li key={idx}>
                      {item.name} - {item.quantity} pcs - ₹{item.price * item.quantity}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </>
  );
};

export default CanceledOrders;
