﻿// @ts-nocheck
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/shared/ProductCard";


    function Categories({ products = [], wishlistItems = [], onAddToCart, onToggleWishlist, onAddToCompare }) {
const categories = ["Tablets", "Smartwatches", "Headphones & Earbuds", "Accessories"];

const categoryNames = {
  "Tablets": "iPad",
  "Smartwatches": "Apple Watch",
  "Headphones & Earbuds": "AirPods",
  "Accessories": "Accessories"
};
const navigate = useNavigate();



  return (
    <div className="min-h-screen bg-gray-50 text-[#1D1D1F] px-4 py-8 md:px-8 lg:px-12">

     <section className="mb-8">
  <p className="text-gray-500 text-xs tracking-widest uppercase mb-3">The TechNest Collection</p>
  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">iPad & Accessories</h1>
  <p className="text-gray-500 text-sm md:text-base">Made to work beautifully together.</p>
</section>

    <section className="mb-10">
  <div className="flex flex-wrap gap-3">
    {categories.map(category => (
      <button
        key={category}
        onClick={() =>
          document.getElementById(category)?.scrollIntoView({
            behavior: "smooth"
          })
        }
        className="bg-white border border-gray-300 rounded-lg px-5 py-3 text-sm font-medium hover:bg-[#1D1D1F] hover:text-white transition-colors cursor-pointer"
      >
        {categoryNames[category]}
      </button>
    ))}
  </div>
</section>

      {categories.map(category => (
<section className="mb-12 scroll-mt-28" id={category} key={category}>
  <h2 className="text-2xl md:text-3xl font-bold mb-6">{categoryNames[category]}</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products
              .filter(product => product.category === category)
              .map(product => (
                <ProductCard
  key={product.id}
  product={product}
  isWishlisted={wishlistItems.some(item => item.id === product.id)}
  onAddToCart={onAddToCart}
  onToggleWishlist={onToggleWishlist}
  onAddToCompare={onAddToCompare}
/>
              ))}
          </div>
        </section>
      ))}

     <div className="flex flex-wrap gap-4 justify-center mt-6">

  <button
    className="bg-white border border-gray-300 text-[#1D1D1F] px-6 py-3 rounded-lg hover:bg-gray-100 cursor-pointer"
    onClick={() => navigate("/")}
  >
    Back to Home
  </button>

  <button
    className="bg-[#1D1D1F] text-white px-6 py-3 rounded-lg hover:bg-gray-800 cursor-pointer"
    onClick={() => navigate("/orders")}
  >
    View Orders
  </button>

</div>

    </div>
  );
}

export default Categories;