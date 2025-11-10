import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import "../styles/Cart.css";

export default function Cart() {
  const { items, updateQty, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-page container fade-in">
      <h2 className="cart-title">Your Cart</h2>

      {items.length === 0 ? (
        <p className="empty-cart">
          Your cart is empty —{" "}
          <Link to="/products" className="browse-link">
            browse products
          </Link>
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((it) => {
              // ✅ fix: ensure image path is absolute and safe
              let imgPath = it.image || "/placeholder.png";
              if (!imgPath.startsWith("/")) imgPath = "/" + imgPath;

              return (
                <li className="cart-item" key={it._id}>
                  <img
                    className="cart-image"
                    src={imgPath}
                    alt={it.title || "Product image"}
                    loading="lazy"
                  />
                  <div className="cart-details">
                    <h4 className="cart-title-item">{it.title}</h4>
                    <div className="cart-actions">
                      <input
                        type="number"
                        className="cart-qty"
                        value={it.qty}
                        min={1}
                        onChange={(e) =>
                          updateQty(it._id, Number(e.target.value))
                        }
                      />
                      <span className="cart-price">₹{it.price}</span>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(it._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="cart-summary">
            <div className="cart-total">
              <strong>Total:</strong> ₹{total}
            </div>
            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
