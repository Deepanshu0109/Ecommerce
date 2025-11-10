import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";
import { useCart } from "../contexts/CartContext";
import "../styles/Header.css";

export default function Header() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const cartCount = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header className="header">
      <Link to="/" className="logo">
        🛍️ ShopEase
      </Link>

      <nav className="nav">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/products" className="nav-link">
          Explore
        </Link>
        <Link to="/cart" className="nav-link">
          Cart ({cartCount})
        </Link>

        {user && user.role === "admin" && (
          <Link to="/admin" className="nav-link">
            Admin
          </Link>
        )}

        {!user ? (
          <Link to="/login" className="auth-btn">
            Login
          </Link>
        ) : (
          <button onClick={handleLogout} className="auth-btn logout-btn">
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}
