import { Link, useSearchParams } from "react-router-dom";
import ProductGrid from "../components/shared/ProductGrid";
import ProductFilters from "../components/shared/ProductFilters";
import useProductFilters from "../hooks/useProductFilters";
import type { Product } from "../types/Product";

interface CategoriesProps {
    products: Product[];
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const categories = [
    { value: "All", label: "All" },
    { value: "Tablets", label: "iPad" },
    { value: "Smartwatches", label: "Apple Watch" },
    { value: "Headphones & Earbuds", label: "AirPods" },
    { value: "Accessories", label: "Accessories" }
];

const CategoryProducts = ({ products, ...actions }: CategoriesProps) => {
    const filters = useProductFilters(products);

    return (
        <>
            <ProductFilters {...filters} showCategory={false} />
            <p className="mb-5 text-sm text-gray-500" aria-live="polite">Showing {filters.filteredProducts.length} products</p>
            <ProductGrid products={filters.filteredProducts} {...actions} />
        </>
    );
};

const Categories = ({ products, ...actions }: CategoriesProps) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const requested = searchParams.get("category");
    const selected = categories.find(category => category.value === requested)?.value || "All";
    const accessories = products.filter(product => categories.some(category => category.value !== "All" && category.value === product.category));
    const visible = selected === "All" ? accessories : accessories.filter(product => product.category === selected);

    const selectCategory = (value: string) => {
        setSearchParams(value === "All" ? {} : { category: value });
    };

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 md:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <header className="mb-8">
                    <p className="mb-3 text-xs uppercase tracking-widest text-gray-500">The TechNest Collection</p>
                    <h1 className="mb-3 text-3xl font-bold md:text-4xl lg:text-5xl">iPad &amp; Accessories</h1>
                    <p className="text-sm text-gray-500 md:text-base">Made to work beautifully together. Explore iPad, Apple Watch, AirPods and accessories.</p>
                </header>
                <div className="mb-6 flex flex-wrap gap-2" aria-label="Product categories">
                    {categories.map(category => (
                        <button key={category.value} type="button" aria-pressed={selected === category.value} onClick={() => selectCategory(category.value)} className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${selected === category.value ? "border-black bg-black text-white" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"}`}>
                            {category.label}
                        </button>
                    ))}
                </div>
                <CategoryProducts key={selected} products={visible} {...actions} />
                <div className="mt-8 text-center"><Link to="/all-products" className="inline-flex rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium hover:bg-gray-100">Browse all products</Link></div>
            </div>
        </main>
    );
};

export default Categories;
