import { Search, SlidersHorizontal } from "lucide-react";

interface ProductFiltersProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    category: string;
    setCategory: (value: string) => void;
    categories: string[];
    minPrice: string;
    setMinPrice: (value: string) => void;
    maxPrice: string;
    setMaxPrice: (value: string) => void;
    sortBy: string;
    setSortBy: (value: string) => void;
    resetFilters: () => void;
    showCategory?: boolean;
}

const ProductFilters = ({
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    categories,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    resetFilters,
    showCategory = true
}: ProductFiltersProps) => {

    const inputStyle =
        "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-black";

    return (
        <section className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 mb-8">

            {/* Filters heading */}
            <div className="flex items-center justify-between mb-5">

                <h2 className="flex items-center gap-2 font-semibold text-gray-900">
                    <SlidersHorizontal size={20} />
                    Filters
                </h2>

                <button
                    type="button"
                    onClick={resetFilters}
                    className="text-sm text-gray-500 hover:text-black underline cursor-pointer"
                >
                    Clear filters
                </button>

            </div>

            {/* Search */}
            <div className="relative mb-5">

                <Search
                    size={20}
                    className="absolute left-3 top-3 text-gray-400"
                />

                <input
                    type="search"
                    aria-label="Search products"
                    placeholder="Search by name, brand or category..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className={`${inputStyle} pl-10`}
                />

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {/* Category filter */}
                {showCategory && (
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium mb-2">
                            Category
                        </label>

                        <select
                            id="category"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className={inputStyle}
                        >
                            {categories.map(item => (
                                <option key={item} value={item}>
                                    {item === "All" ? "All categories" : item}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* Minimum price */}
                <div>
                    <label htmlFor="minPrice" className="block text-sm font-medium mb-2">
                        Min. price ($)
                    </label>

                    <input
                        id="minPrice"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="Min"
                        value={minPrice}
                        onChange={e => setMinPrice(e.target.value)}
                        className={inputStyle}
                    />
                </div>

                {/* Maximum price */}
                <div>
                    <label htmlFor="maxPrice" className="block text-sm font-medium mb-2">
                        Max. price ($)
                    </label>

                    <input
                        id="maxPrice"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={e => setMaxPrice(e.target.value)}
                        className={inputStyle}
                    />
                </div>

                {/* Sort products */}
                <div>
                    <label htmlFor="sortBy" className="block text-sm font-medium mb-2">
                        Sort by
                    </label>

                    <select
                        id="sortBy"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                        className={inputStyle}
                    >
                        <option value="default">Default</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                        <option value="name">Name: A-Z</option>
                    </select>
                </div>

            </div>

        </section>
    );
};

export default ProductFilters;