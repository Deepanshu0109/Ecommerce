import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import api from "../api/axios";
import "../styles/Checkout.css";

export default function Checkout() {
  const { items, total } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    try {
      const res = await api.post("/api/orders/checkout", { items });
      const { url } = res.data;
      if (url) {
        window.location.href = url;
      } else {
        alert("No checkout URL found.");
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed. Please try again.");
    }
  };

  if (!items.length) {
    return (
      <div className="checkout-page container fade-in">
        <h2 className="checkout-title">Checkout</h2>
        <p className="empty-checkout">
          Your cart is empty. Add some products first!
        </p>
        <button className="back-btn" onClick={() => navigate("/products")}>
          🛒 Go to Products
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page container fade-in">
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-summary">
        <div className="summary-details">
          <p className="summary-text">You have {items.length} items in your cart</p>
          <h3 className="summary-total">
            Total: <span>₹{total}</span>
          </h3>
        </div>

        <button className="pay-btn" onClick={handleCheckout}>
          💳 Pay with Card
        </button>
      </div>
    </div>
  );
}
