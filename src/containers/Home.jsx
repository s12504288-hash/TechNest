﻿import { useNavigate } from "react-router-dom";
import ProductCard from "../components/shared/ProductCard";

function Home({ products = [], wishlistItems = [], onAddToCart, onToggleWishlist, onAddToCompare }) {

    const navigate = useNavigate();

    const bestSellers = products
        .filter((p) => p.isBestSeller)
        .slice(0, 4);

    const newArrivals = products
        .filter((p) => p.isNew)
        .slice(0, 4);

    const categories = [...new Set(products.map((p) => p.category))];

    const featuredProduct = products.find(product => product.oldPrice > product.price);

    const categoryNames = {
        "Smartphones": "iPhone",
        "Laptops": "Mac",
        "Tablets": "iPad",
        "Smartwatches": "Apple Watch",
        "Headphones & Earbuds": "AirPods",
        "Accessories": "Accessories"
    };

    const categoryRoutes = {
        "Smartphones": "/smartphones",
        "Laptops": "/all-products",
        "Tablets": "/categories",
        "Smartwatches": "/categories",
        "Headphones & Earbuds": "/categories",
        "Accessories": "/categories"
    };

    function showProducts(items) {
        return items.map((product) => (
            <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistItems.some(item => item.id === product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onAddToCompare={onAddToCompare}
            />
        ));
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 px-4 py-8 md:px-8 lg:px-12">

            {/* HERO SECTION */}

            <section className="flex flex-col md:flex-row items-center gap-6 md:gap-10 py-8 md:py-12">

                <div className="flex-1 w-full">
                    <p className="text-xs tracking-widest uppercase text-gray-500 mb-6">A Better Way to Apple.</p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        Discover Apple.
                        <span className="block text-gray-500">Experience more.</span>
                    </h1>

                    <p className="text-sm md:text-base text-gray-600 max-w-md mb-6">Extraordinary devices. Endless possibilities. Explore a thoughtfully selected world of Apple, all in one place.</p>

                    <div className="flex flex-wrap gap-3">
                        <button onClick={() => navigate("/all-products")} className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 cursor-pointer">Explore Products</button>

                        <button onClick={() => navigate("/all-products")} className="bg-white border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 cursor-pointer">Shop Now</button>
                    </div>

                    <p className="text-sm text-gray-500 mt-6">Independent store. Exceptional Apple.</p>
                </div>

                {products[0] && (
                    <div className="flex-1 w-full">
                        <img
                            src={products[0].image}
                            alt={products[0].name}
                            className="w-full h-56 sm:h-72 md:h-96 object-contain bg-gray-100 rounded-2xl"
                        />

                        <p className="text-center text-sm text-gray-500 mt-3">Designed for your everyday.</p>
                    </div>
                )}

            </section>


            {/* FEATURES SECTION */}

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-y border-gray-200 py-6 mb-12">

                <div>
                    <h3 className="font-semibold text-sm">Authentic Apple Products</h3>
                    <p className="text-sm text-gray-500 mt-1">Quality you can count on</p>
                </div>

                <div>
                    <h3 className="font-semibold text-sm">Free Standard Shipping</h3>
                    <p className="text-sm text-gray-500 mt-1">On orders over $1,000</p>
                </div>

                <div>
                    <h3 className="font-semibold text-sm">Quality Products</h3>
                    <p className="text-sm text-gray-500 mt-1">Thoughtfully selected</p>
                </div>

                <div>
                    <h3 className="font-semibold text-sm">Here to Help</h3>
                    <p className="text-sm text-gray-500 mt-1">Customer support</p>
                </div>

            </section>


            {/* CATEGORIES SECTION */}

            <section className="mb-12">

                <h2 className="text-2xl md:text-3xl font-bold mb-6">Find your kind of extraordinary.</h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">

                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => navigate(categoryRoutes[category])}
                            className="bg-white border border-gray-200 rounded-2xl p-3 md:p-4 hover:shadow-md transition-shadow cursor-pointer"
                        >
                            <img
                                src={products.find(product => product.category === category)?.image}
                                alt={categoryNames[category]}
                                className="w-full h-24 sm:h-28 md:h-36 object-contain mb-4"
                            />

                            <h3 className="text-sm md:text-base font-semibold">{categoryNames[category]}</h3>
                        </button>
                    ))}

                </div>

            </section>


            {/* BEST SELLERS */}

            <section className="mb-12">

                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold">Best Sellers</h2>

                    <button onClick={() => navigate("/all-products")} className="text-sm text-gray-500 hover:text-gray-900 hover:underline cursor-pointer">View all products</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {showProducts(bestSellers.length ? bestSellers : products.slice(0, 4))}
                </div>

            </section>


            {/* PROMOTIONAL BANNER */}

            <section className="bg-gray-100 rounded-3xl p-6 md:p-10 mb-12 flex flex-col md:flex-row items-center gap-8">

                <div className="flex-1 w-full">
                    <p className="text-xs tracking-widest uppercase text-gray-500 mb-4">A little more. For a little less.</p>

                    <h2 className="text-2xl md:text-4xl font-bold mb-4">Great things. Better prices.</h2>

                    <p className="text-sm md:text-base text-gray-600 mb-6">Explore our collection of Apple favorites.</p>

                    <button onClick={() => navigate("/all-products")} className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 cursor-pointer">Discover Products</button>
                </div>

                {featuredProduct && (
                    <div className="flex-1 w-full">
                        <img
                            src={featuredProduct.image}
                            alt={featuredProduct.name}
                            className="w-full h-48 md:h-64 object-contain"
                        />
                    </div>
                )}

            </section>


            {/* NEW ARRIVALS */}

            <section className="mb-12">

                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold">New Arrivals</h2>

                    <button onClick={() => navigate("/all-products")} className="text-sm text-gray-500 hover:text-gray-900 hover:underline cursor-pointer">View all products</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {showProducts(newArrivals.length ? newArrivals : products.slice(4, 8))}
                </div>

            </section>

        </div>
    );
}

export default Home;