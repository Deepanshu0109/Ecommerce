import React from "react";
import { Link } from "react-router-dom";
import formatCurrency from "../utils/formatCurrency";
import "../styles/ProductCard.css";

export default function ProductCard({ product }) {
  // Safely resolve image path
  const imageSrc = product.image
    ? import.meta.env.BASE_URL + product.image // for local assets like /assets/products/...
    : "/placeholder.png"; // fallback if missing

  return (
    <div className="product-card fade-in">
      <Link to={`/products/${product._id}`} className="product-link">
        <div className="product-image-wrapper">
          <img
            src={product.image || "/placeholder.png"}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
        </div>
        <h3 className="product-title">{product.title}</h3>
      </Link>
      <p className="product-price">{formatCurrency(product.price)}</p>
    </div>
  );
}
