﻿import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home({ products = [], addToCart }) {
  const navigate = useNavigate();

  const bestSellers = products
    .filter((p) => p.isBestSeller)
    .slice(0, 4);

  const newArrivals = products
    .filter((p) => p.isNew)
    .slice(0, 4);

  const categories = [...new Set(products.map((p) => p.category))];

  function showProducts(items) {
    return items.map((product) => (
      <div className="product-card" key={product.id}>
        <img src={product.image} alt={product.name} />

        <h3>{product.name}</h3>

        <p>{product.brand}</p>

        <strong>${product.price}</strong>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    ));
  }

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <p>WELCOME TO TECHNEST</p>

          <h1>
            Discover The Future Of Technology
          </h1>

          <p>
            Explore the latest technology and find the perfect
            devices for your lifestyle.
          </p>

          <button onClick={() => navigate("/categories")}>
            Shop Now
          </button>
        </div>

        {products[0] && (
          <img
            className="hero-image"
            src={products[0].image}
            alt={products[0].name}
          />
        )}
      </section>

      {/* CATEGORIES SECTION */}
      <section className="home-section">
        <h2>Shop By Category</h2>

        <p>Explore our product categories</p>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category}>
              <h3>{category}</h3>

              <button onClick={() => navigate("/categories")}>
                Explore
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="home-section">
        <h2>Best Sellers</h2>

        <p>Our most popular products</p>

        <div className="product-grid">
          {showProducts(
            bestSellers.length
              ? bestSellers
              : products.slice(0, 4)
          )}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="home-section">
        <h2>New Arrivals</h2>

        <p>Discover our latest products</p>

        <div className="product-grid">
          {showProducts(
            newArrivals.length
              ? newArrivals
              : products.slice(4, 8)
          )}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="home-about">
        <h2>Why Choose TechNest?</h2>

        <p>
          We provide quality technology products, great prices,
          and an excellent shopping experience.
        </p>

        <div className="features">
          <div>Free Shipping</div>
          <div>Quality Products</div>
          <div>Customer Support</div>
        </div>
      </section>

    </div>
  );
}

export default Home;