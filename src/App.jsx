import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./containers/Home";
import Categories from "./containers/Categories";
import AboutContact from "./containers/AboutContact";
import OrderConfirmation from "./containers/OrdersConfirmation";

import NotFound from "./components/NotFound";

import useCart from "./hooks/useCart";

import "./index.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addItem } = useCart();

  useEffect(() => {
    fetch("https://6b0f242e9c7de9cee4073b69.mockapi.io/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setError("");
      })
      .catch(() => {
        setError("Could not load products. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  function addToCart(product) {
    const item = "API:" + JSON.stringify(product);

    addItem(item);

    alert("Product added to cart!");
  }

  return (
    <>
      <Navbar />

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/categories"
          element={
            <Categories
              products={products}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/about-contact"
          element={<AboutContact />}
        />

        <Route
          path="/order-confirmation/:orderId"
          element={<OrderConfirmation orders={[]} />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;