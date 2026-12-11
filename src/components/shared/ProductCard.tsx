import { Heart, ShoppingCart, Scale, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/Product";

interface ProductCardProps {
    product: Product;
    isWishlisted: boolean;
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const ProductCard = ({
    product,
    isWishlisted,
    onAddToCart,
    onToggleWishlist,
    onAddToCompare
}: ProductCardProps) => {

    return (
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">

            <div className="flex items-center justify-between gap-2">

                <div className="flex flex-wrap gap-1">

                    {product.isNew && (
                        <span className="bg-black text-white text-xs px-2 py-1 rounded-md">
                            New
                        </span>
                    )}

                    {product.isBestSeller && (
                        <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md">
                            Best Seller
                        </span>
                    )}

                    {product.isOnSale && (
                        <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-md">
                            Sale
                        </span>
                    )}

                </div>

                <button
                    type="button"
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={isWishlisted}
                    onClick={() => onToggleWishlist(product)}
                    className="p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors"
                >
                    <Heart
                        size={22}
                        className={
                            isWishlisted
                                ? "fill-red-500 text-red-500"
                                : "text-gray-500"
                        }
                    />
                </button>

            </div>

            <Link
                to={`/product/${product.id}`}
                className="h-48 md:h-56 flex items-center justify-center p-4 overflow-hidden"
            >
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain hover:scale-105 transition-transform"
                />
            </Link>

            <div className="flex flex-col gap-2 flex-1">

                <p className="text-xs text-gray-500">
                    {product.brand} · {product.category}
                </p>

                <Link
                    to={`/product/${product.id}`}
                    className="text-lg font-semibold text-gray-900 hover:underline"
                >
                    {product.name}
                </Link>

                <p className="text-sm text-gray-500">
                    {Object.values(product.specifications).join(" · ")}
                </p>

                <div className="flex items-center gap-1 text-sm">

                    <Star
                        size={16}
                        className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-gray-600">
                        {product.rating}
                    </span>

                </div>

                <div className="flex items-center flex-wrap gap-2 mt-auto pt-2">

                    <span className="text-xl font-bold text-gray-900">
                        ${product.price.toFixed(2)}
                    </span>

                    {product.oldPrice > product.price && (
                        <span className="text-sm text-gray-400 line-through">
                            ${product.oldPrice.toFixed(2)}
                        </span>
                    )}

                </div>

                <p className={`text-xs font-medium ${
                    product.stock > 0
                        ? "text-green-600"
                        : "text-red-600"
                }`}>
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </p>

            </div>

            <button
                type="button"
                onClick={() => onAddToCart(product)}
                disabled={product.stock <= 0}
                className="w-full bg-[#1D1D1F] text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <ShoppingCart size={18} />
                Add to Cart
            </button>

            <button
                type="button"
                onClick={() => onAddToCompare(product)}
                className="w-full border border-gray-300 text-gray-700 py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors cursor-pointer"
            >
                <Scale size={17} />
                Compare
            </button>

        </div>
    );
};

export default ProductCard;