import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // Sort orders by date (latest first)
    const sortedOrders = savedOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

    setOrders(sortedOrders);
  }, [location]);

  // Function to cancel an order with canceledDate
  const handleCancelOrder = (index) => {
    const confirmDelete = window.confirm("Do you want to cancel this order?");
    if (confirmDelete) {
      const canceledOrder = {
        ...orders[index],
        canceledDate: new Date().toISOString(), // Store the current date
      };

      // Save canceled order to localStorage
      const canceledOrders = JSON.parse(localStorage.getItem("canceledOrders")) || [];
      localStorage.setItem("canceledOrders", JSON.stringify([...canceledOrders, canceledOrder]));

      // Update active orders
      const updatedOrders = orders.filter((_, i) => i !== index);
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders));

      alert("Your order has been canceled.");
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/buy")}>←</button>
        <button className="nav-arrow right-arrow" onClick={() => navigate("/cancel")}>→</button>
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

      <div className="orders-container">
        <h1>Your Orders</h1>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <ul>
            {orders.map((order, index) => (
              <li key={index}>
                <p><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</p>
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
                <button 
                  className="cancel-btn" 
                  onClick={() => handleCancelOrder(index)}
                >
                  Cancel Order
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default Orders;
