import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    const totalAmount = storedCart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(totalAmount);
  }, []);


  const handleConfirmPurchase = async () => {
  if (!name || !email || !address) {
    alert("Please fill all details before confirming the purchase.");
    return;
  }

  const orderDetails = {
    name,
    email,
    address,
    cart, // This contains product names, quantities, and prices
    total,
    date: new Date().toISOString(),
  };

  try {
    const response = await fetch("http://localhost:5000/Checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderDetails),
    });

    const data = await response.json();
    if (response.ok) {
      alert(`Thank you, ${name}! Your order has been confirmed.`);

      // Store the order details in localStorage for the Orders page
      const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
      localStorage.setItem("orders", JSON.stringify([...existingOrders, orderDetails]));

      // Clear the cart after successful purchase
      localStorage.removeItem("cart");

      // Navigate to Orders page with order details
      navigate("/Orders", { state: { orderDetails } });
    } else {
      alert("Failed to send confirmation: " + data.error);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong. Please try again.");
  }
};
const toggleMenu = () => setMenuOpen(!menuOpen);


  return (
    <>
    <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/buy")}>←</button>
        <button className="nav-arrow right-arrow" onClick={() => navigate("/orders")}>→</button>
      </div>
      <div className="hamburger-menu">
        <button onClick={() => setMenuOpen(!menuOpen)} className="menu-button">☰</button>
        {menuOpen && (
          <div className="menu-dropdown">
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/signup")}>Signup</li>
              <li onClick={() => navigate("/track")}>Track Your Cycle</li>
              <li onClick={() => navigate("/insights")}>Symptoms</li>
              <li onClick={() => navigate("/bmi")}>BMI</li>
              <li onClick={() => navigate("/reminder")}>Reminder</li>
              <li onClick={() => navigate("/product")}>Buy</li>
              <li onClick={() => navigate("/orders")}>My Orders</li>
              <li onClick={() => navigate("/chatbot")}>Gynecologist</li>
            </ul>
          </div>
        )}
      </div>

    
    <div className="container9">
      <h1>Checkout Summary</h1>

      <div className="cart-summary">
        {cart.length === 0 ? <p>Your cart is empty. Please add products first.</p> : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>{item.name} * {item.quantity} - ₹{item.price * item.quantity}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="total">Total: ₹{total.toFixed(2)}</p>

      <input type="text" placeholder="Enter Your Name" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
      <input type="email" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
      <textarea placeholder="Enter Your Address" value={address} onChange={(e) => setAddress(e.target.value)} className="input-field textarea" required />

      <button className="button" onClick={handleConfirmPurchase}>Confirm Purchase</button>
    </div>
    </>
  );
  
};

export default Checkout;
