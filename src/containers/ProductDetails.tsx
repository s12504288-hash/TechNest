import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    Heart,
    ShoppingCart,
    Scale,
    Star,
    Package
} from "lucide-react";
import type { Product } from "../types/Product";

interface ProductDetailsProps {
    products: Product[];
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const ProductDetails = ({
    products,
    wishlistItems,
    onAddToCart,
    onToggleWishlist,
    onAddToCompare
}: ProductDetailsProps) => {

    const { id } = useParams();

    const product = products.find(
        item => item.id === id
    );

    if (!product) {
        return (
            <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-4">

                <Package size={60} className="text-gray-400" />

                <h1 className="text-2xl font-bold text-gray-900">
                    {products.length === 0
                        ? "No product data available yet"
                        : "Product not found"}
                </h1>

                <Link
                    to="/all-products"
                    className="bg-black text-white px-6 py-3 rounded-xl"
                >
                    Back to Products
                </Link>

            </main>
        );
    }

    const isWishlisted = wishlistItems.some(
        item => item.id === product.id
    );

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8 lg:px-12">

            <div className="max-w-7xl mx-auto">

                <Link
                    to="/all-products"
                    className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-black mb-8"
                >
                    <ArrowLeft size={18} />
                    Back to Products
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    <div className="bg-white border border-gray-200 rounded-3xl p-8 flex items-center justify-center">

                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-80 md:h-112 object-contain"
                        />

                    </div>

                    <div className="flex flex-col gap-4">

                        <div className="flex flex-wrap gap-2">

                            {product.isNew && (
                                <span className="bg-black text-white text-xs px-3 py-1 rounded-md">
                                    New
                                </span>
                            )}

                            {product.isBestSeller && (
                                <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-md">
                                    Best Seller
                                </span>
                            )}

                            {product.isOnSale && (
                                <span className="bg-red-50 text-red-600 text-xs px-3 py-1 rounded-md">
                                    Sale
                                </span>
                            )}

                        </div>

                        <p className="text-sm text-gray-500">
                            {product.brand} · {product.category}
                        </p>

                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-2">

                            <Star
                                size={20}
                                className="fill-yellow-400 text-yellow-400"
                            />

                            <span className="text-gray-600">
                                {product.rating} / 5
                            </span>

                        </div>

                        <div className="flex flex-wrap items-center gap-3">

                            <span className="text-3xl font-bold text-gray-900">
                                ${product.price.toFixed(2)}
                            </span>

                            {product.oldPrice > product.price && (
                                <span className="text-xl text-gray-400 line-through">
                                    ${product.oldPrice.toFixed(2)}
                                </span>
                            )}

                        </div>

                        <p className={`text-sm font-medium ${
                            product.stock > 0
                                ? "text-green-600"
                                : "text-red-600"
                        }`}>
                            {product.stock > 0
                                ? `In Stock (${product.stock} available)`
                                : "Out of Stock"}
                        </p>

                        <hr className="border-gray-200" />

                        <h2 className="text-lg font-semibold text-gray-900">
                            Product Description
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            {product.description}
                        </p>

                        <button
                            type="button"
                            disabled={product.stock <= 0}
                            onClick={() => onAddToCart(product)}
                            className="w-full bg-[#1D1D1F] text-white py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ShoppingCart size={20} />
                            Add to Cart
                        </button>

                        <div className="grid grid-cols-2 gap-3">

                            <button
                                type="button"
                                aria-pressed={isWishlisted}
                                onClick={() => onToggleWishlist(product)}
                                className="border border-gray-300 rounded-xl py-3 px-2 flex items-center justify-center gap-2 text-sm hover:bg-gray-100 cursor-pointer transition-colors"
                            >
                                <Heart
                                    size={20}
                                    className={
                                        isWishlisted
                                            ? "fill-red-500 text-red-500"
                                            : "text-gray-600"
                                    }
                                />

                                {isWishlisted
                                    ? "Saved"
                                    : "Wishlist"}

                            </button>

                            <button
                                type="button"
                                onClick={() => onAddToCompare(product)}
                                className="border border-gray-300 rounded-xl py-3 px-2 flex items-center justify-center gap-2 text-sm hover:bg-gray-100 cursor-pointer transition-colors"
                            >
                                <Scale size={20} />
                                Compare
                            </button>

                        </div>

                    </div>

                </div>

                <section className="mt-12 bg-white border border-gray-200 rounded-3xl p-6 md:p-8">

                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Technical Specifications
                    </h2>

                    {Object.entries(product.specifications).map(
                        ([key, value]) => (

                            <div
                                key={key}
                                className="flex flex-wrap justify-between items-center gap-3 py-4 border-b border-gray-100"
                            >

                                <span className="text-gray-500 capitalize">
                                    {key.replace(/([A-Z])/g, " $1")}
                                </span>

                                <span className="font-medium text-gray-900">
                                    {value}
                                </span>

                            </div>

                        )
                    )}

                </section>

            </div>

        </main>
    );
};

export default ProductDetails;