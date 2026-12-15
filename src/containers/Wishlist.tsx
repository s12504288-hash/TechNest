import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import ProductGrid from "../components/shared/ProductGrid";
import type { Product } from "../types/Product";

interface WishlistProps {
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
    onClearWishlist: () => void;
}

const Wishlist = ({
    wishlistItems,
    onAddToCart,
    onToggleWishlist,
    onAddToCompare,
    onClearWishlist
}: WishlistProps) => {

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8 lg:px-12">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <p className="text-gray-500 text-xs tracking-widest uppercase mb-3">
                        The TechNest Collection
                    </p>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                        Your wishlist
                    </h1>

                    <p className="text-gray-500 text-sm md:text-base">
                        All your favorites, in one place.
                    </p>
                </div>

                {wishlistItems.length === 0 ? (

                    <section className="bg-white border border-gray-200 rounded-3xl py-16 px-6 flex flex-col items-center text-center gap-4">

                        <div className="bg-gray-100 size-24 rounded-full flex items-center justify-center">
                            <Heart size={40} className="text-gray-500" />
                        </div>

                        <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                            Your wishlist is empty
                        </h2>

                        <p className="text-gray-500 text-sm md:text-base">
                            Save the products you love and find them here anytime.
                        </p>

                        <Link
                            to="/all-products"
                            className="bg-black text-white px-8 py-3 mt-4 rounded-xl hover:bg-gray-800 transition-colors"
                        >
                            Explore Products
                        </Link>

                    </section>

                ) : (

                    <section>

                        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

                            <p className="text-sm text-gray-500">
                                {wishlistItems.length} saved products
                            </p>

                            <button
                                type="button"
                                onClick={onClearWishlist}
                                className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                            >
                                <Trash2 size={16} />
                                Clear wishlist
                            </button>

                        </div>

                        <ProductGrid
                            products={wishlistItems}
                            wishlistItems={wishlistItems}
                            onAddToCart={onAddToCart}
                            onToggleWishlist={onToggleWishlist}
                            onAddToCompare={onAddToCompare}
                        />

                        <div className="mt-8 text-center">
                            <Link
                                to="/all-products"
                                className="inline-block bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>

                    </section>

                )}

            </div>

        </main>
    );
};

export default Wishlist;