import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Buy.css";

const products = [
  { id: 1, name: "Playtex Sport Tampons, Multipack (Super Absorbency)", price: 100, description: "Pack of 36 (16 Regular & 16 Super)" },
  { id: 2, name: "Playtex Sport Tampons, Multipack (Super Plus Absorbency)", price: 150, description: "Pack of 32 (16 Super+ & 16 Super)" },
  { id: 3, name: "Playtex Sport Tampons, Regular Absorbency", price: 70, description: "Pack of 36" },
  { id: 4, name: "Playtex Clean Comfort™ Tampons, Super Absorbency", price: 200, description: "Pack of 16" },
  { id: 5, name: "Playtex Clean Comfort™ Tampons, Regular Absorbency", price: 150, description: "Pack of 16" },
  { id: 6, name: "Playtex Clean Comfort™ Tampons, Regular/Super Absorbency", price: 300, description: "Pack of 28" },
];

const BuyPage = () => {
  const [cart, setCart] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/Review")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error(err));
  }, []);

  const updateQuantity = (productId, amount) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      const newQuantity = (updatedCart[productId] || 0) + amount;
      if (newQuantity > 0) {
        updatedCart[productId] = newQuantity;
      } else {
        delete updatedCart[productId];
      }
      return updatedCart;
    });
  };
  const removeItem = (productId) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      delete updatedCart[productId];
      return updatedCart;
    });
  };
  const handleCheckout = () => {
    const cartItems = Object.entries(cart).map(([id, quantity]) => {
      const product = products.find((p) => p.id === Number(id));
      return { ...product, quantity };
    });

    localStorage.setItem("cart", JSON.stringify(cartItems));
    navigate("/checkout");
    setCart({});
  };

  return (
    <div className="container5">
    <div className="arrow-container">
        <button className="nav-arrow left-arrow" onClick={() => navigate("/product")}>←</button>
        <button className="nav-arrow right-arrow" onClick={() => navigate("/checkout")}>→</button>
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
              <li onClick={() => navigate("/cancel")}>Canceled Orders</li>
              <li onClick={() => navigate("/chatbot")}>Gynecologist</li>
              <li onClick={() => navigate("/")}>Logout</li>

            </ul>
          </div>
        )}
      </div>

      <h1>🌸 Period Tracker & Shop 🌸</h1>

      <div className="grid">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Price: ₹{product.price}</p>
            <div className="quantity-box">
              <span className="qty-label">Qty</span>
              <button className="qty-btn" onClick={() => updateQuantity(product.id, -1)}>-</button>
              <span className="qty-value">{cart[product.id] || 0}</span>
              <button className="qty-btn" onClick={() => updateQuantity(product.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Your Cart 🛒</h2>
        {Object.keys(cart).length === 0 ? <p>Your cart is empty. Add some products to get started!</p> : (
          <ul>
            {Object.entries(cart).map(([productId, quantity]) => {
              const product = products.find((p) => p.id === Number(productId));
              return (
                <li key={productId}>
                  {product.name} * {quantity} - ₹{product.price * quantity}
                  <button className="remove-btn" onClick={() => removeItem(productId)}>❌ Remove</button>

                </li>
              );
            })}
          </ul>
        )}
        <button className="button" onClick={handleCheckout} disabled={Object.keys(cart).length === 0}>
          Checkout
        </button>
      </div>

      {/* Review Section */}
     {/* Reviews Section (Placed Below Products & Cart) */}
     <div className="reviews-section">
        <h2>Recent Reviews</h2>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <p key={review.id}>
              <strong>{review.nickname}:</strong> {review.review_text}
            </p>
          ))
        ) : (
          <p>No reviews yet. Be the first to review!</p>
        )}
      </div>
    </div>

  );
};

export default BuyPage;
