import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../contexts/CartContext";
import "../styles/ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    api
      .get(`/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <div className="loading-text">Loading...</div>;

  return (
    <div className="product-details-page fade-in">
      <div className="product-details-container">
        <div className="product-image-section">
          <img
            src={product.image || "/placeholder.png"}
            alt={product.title}
            className="product-details-image"
          />
        </div>

        <div className="product-info-section">
          <h2 className="product-title">{product.title}</h2>
          <p className="product-description">{product.description}</p>

          <p className="product-stock">
            <strong>Stock:</strong>{" "}
            {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
          </p>

          <p className="product-price">₹{product.price}</p>

          <div className="product-actions">
            <input
              type="number"
              value={qty}
              min={1}
              max={product.stock}
              onChange={(e) => setQty(Number(e.target.value))}
              className="qty-input"
            />
            <button
              className="add-btn"
              onClick={() => addToCart(product, qty)}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
