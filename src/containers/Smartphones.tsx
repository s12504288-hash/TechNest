import ProductGrid from "../components/shared/ProductGrid";
import ProductFilters from "../components/shared/ProductFilters";
import useProductFilters from "../hooks/useProductFilters";
import type { Product } from "../types/Product";

interface SmartphonesProps {
    products: Product[];
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const Smartphones = ({
    products,
    wishlistItems,
    onAddToCart,
    onToggleWishlist,
    onAddToCompare
}: SmartphonesProps) => {

    const smartphones = products.filter(
        product => product.category === "Smartphones"
    );

    const filters = useProductFilters(smartphones);

    const featuredProduct = smartphones.find(
        product => product.isNew
    ) || smartphones[0];

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8 lg:px-12">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <p className="text-gray-500 text-xs tracking-widest uppercase mb-3">
                        The TechNest Collection
                    </p>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                        Smartphones
                    </h1>

                    <p className="text-gray-500 text-sm md:text-base">
                        Explore our collection of Apple iPhones.
                    </p>
                </div>

                <section className="bg-gray-100 rounded-3xl p-6 md:p-12 mb-8 flex flex-col md:flex-row items-center gap-8">

                    <div className="flex-1">
                        <p className="text-xs tracking-widest uppercase text-gray-500 mb-4">
                            Discover iPhone
                        </p>

                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                            Powerful by nature.
                        </h2>

                        <p className="text-gray-600 mb-6">
                            Find the perfect iPhone for your everyday life.
                        </p>

                        <a
                            href="#smartphone-products"
                            className="inline-block bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors"
                        >
                            Explore iPhones
                        </a>
                    </div>

                    {featuredProduct && (
                        <div className="flex-1 flex justify-center w-full">
                            <img
                                src={featuredProduct.image}
                                alt={featuredProduct.name}
                                className="w-full max-w-sm h-64 md:h-80 object-contain"
                            />
                        </div>
                    )}

                </section>

                <section id="smartphone-products">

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
                        showCategory={false}
                    />

                    <p className="text-sm text-gray-500 mb-5">
                        Showing {filters.filteredProducts.length} of {smartphones.length} smartphones
                    </p>

                    <ProductGrid
                        products={filters.filteredProducts}
                        wishlistItems={wishlistItems}
                        onAddToCart={onAddToCart}
                        onToggleWishlist={onToggleWishlist}
                        onAddToCompare={onAddToCompare}
                    />

                </section>

            </div>

        </main>
    );
};

export default Smartphones;