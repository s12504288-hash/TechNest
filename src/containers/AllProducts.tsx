import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/shared/ProductGrid";
import ProductFilters from "../components/shared/ProductFilters";
import useProductFilters from "../hooks/useProductFilters";
import type { Product } from "../types/Product";

interface AllProductsProps {
    products: Product[];
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const AllProducts = ({
    products,
    wishlistItems,
    onAddToCart,
    onToggleWishlist,
    onAddToCompare
}: AllProductsProps) => {

    const filters = useProductFilters(products);

    const [searchParams] = useSearchParams();

    const requestedCategory = searchParams.get("category") || "All";

    const { setCategory } = filters;

    useEffect(() => {
        setCategory(requestedCategory);
    }, [requestedCategory, setCategory]);

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8 lg:px-12">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">

                    <p className="text-gray-500 text-xs tracking-widest uppercase mb-3">
                        The TechNest Collection
                    </p>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                        All Products
                    </h1>

                    <p className="text-gray-500 text-sm md:text-base">
                        Discover our complete collection of Apple products.
                    </p>

                </div>

                <ProductFilters
                    searchTerm={filters.searchTerm}
                    setSearchTerm={filters.setSearchTerm}
                    category={filters.category}
                    setCategory={filters.setCategory}
                    categories={filters.categories}
                    minPrice={filters.minPrice}
                    setMinPrice={filters.setMinPrice}
                    maxPrice={filters.maxPrice}
                    setMaxPrice={filters.setMaxPrice}
                    sortBy={filters.sortBy}
                    setSortBy={filters.setSortBy}
                    resetFilters={filters.resetFilters}
                />

                <p className="text-sm text-gray-500 mb-5">
                    Showing {filters.filteredProducts.length} of {products.length} products
                </p>

                <ProductGrid
                    products={filters.filteredProducts}
                    wishlistItems={wishlistItems}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    onAddToCompare={onAddToCompare}
                />

            </div>

        </main>
    );
};

export default AllProducts;