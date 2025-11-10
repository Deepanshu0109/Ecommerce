import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../contexts/CartContext";
import "../styles/OrderSuccess.css";

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState("Verifying your order...");
  const { clearCart } = useCart();

  useEffect(() => {
    if (!sessionId) return setStatus("Missing session ID.");

    api
      .get(`/api/orders/verify-session/${sessionId}`)
      .then(() => {
        setStatus("✅ Payment confirmed! Your order has been created successfully.");
        clearCart();
      })
      .catch((err) => {
        console.error(err);
        setStatus("❌ Verification failed. Please contact support.");
      });
  }, [sessionId, clearCart]);

  return (
    <div className="order-success-page fade-in">
      <div className="order-card">
        <h2 className="order-title">Order Status</h2>
        <p className="order-status">{status}</p>

        <div className="order-actions">
          <Link to="/products" className="back-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
