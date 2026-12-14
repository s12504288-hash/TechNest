import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import About from "./components/About";
import Home from "./components/Home";
import Categories from "./components/Categories";
import Orders from "./components/Orders";
import NotFound from "./components/NotFound";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import useCart from "./hooks/useCart";

import "./index.css";

type Product = {
  id: string;
  name: string;
  image: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  description?: string;
  rating?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
};

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addItem , clearCart } = useCart();
  
  useEffect(() => {
    clearCart();
  }, []);

  useEffect(() => {
    fetch("https://6b0f242e9c7de9cee4073b69.mockapi.io/products")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        return response.json();
      })
      .then(data => {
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

  function addToCart(product: Product) {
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
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home
                products={products}
                addToCart={addToCart}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Categories
                products={products}
                addToCart={addToCart}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
