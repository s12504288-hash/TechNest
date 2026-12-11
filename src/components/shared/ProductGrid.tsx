import ProductCard from "./ProductCard";
import type { Product } from "../../types/Product";

interface ProductGridProps {
    products: Product[];
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const ProductGrid = ({
    products,
    wishlistItems,
    onAddToCart,
    onToggleWishlist,
    onAddToCompare
}: ProductGridProps) => {

    if (products.length === 0) {
        return (
            <div className="py-16 text-center">
                <h2 className="text-xl font-semibold text-gray-900">
                    No products found
                </h2>

                <p className="text-gray-500 mt-2">
                    Try changing your search or filters.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistItems.some(
                        item => item.id === product.id
                    )}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    onAddToCompare={onAddToCompare}
                />
            ))}

        </div>
    );
};

export default ProductGrid;