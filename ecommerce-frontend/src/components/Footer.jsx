import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer fade-in">
      <div className="footer-links">
        <Link to="/" className="footer-link">
          Home
        </Link>
        <span>|</span>
        <Link to="/products" className="footer-link">
          Shop
        </Link>
        <span>|</span>
        <Link to="/cart" className="footer-link">
          Cart
        </Link>
      </div>

      <p className="footer-text">
        © {year} <span className="brand">ShopEase</span> — Built with ❤️ using MERN Stack
      </p>
    </footer>
  );
}
