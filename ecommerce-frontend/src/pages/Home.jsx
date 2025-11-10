import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get("/api/products");
        setFeatured(res.data.slice(0, 6));
      } catch (err) {
        console.error("Failed to load featured products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Welcome to <span className="brand">ShopEase</span>
          </h1>
          <p>
            Explore a world of top-quality products at unbeatable prices.
            Browse, shop, and checkout securely — all in one place.
          </p>
          <Link to="/products" className="shop-btn">
            🛒 Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <h2>Featured Products</h2>

        {loading ? (
          <p className="text-center">Loading products...</p>
        ) : featured.length === 0 ? (
          <p className="text-center">No products available yet.</p>
        ) : (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
