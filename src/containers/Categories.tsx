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
                    ))}import { ArrowRight, Headphones, Package, ShieldCheck, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import ProductGrid from "../components/shared/ProductGrid";
import type { Product } from "../types/Product";

interface HomeProps {
    products: Product[];
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onToggleWishlist: (product: Product) => void;
    onAddToCompare: (product: Product) => void;
}

const categories = [
    { name: "Smartphones", label: "iPhone", path: "/smartphones" },
    { name: "Laptops", label: "Mac", path: "/all-products?category=Laptops" },
    { name: "Tablets", label: "iPad", path: "/iPad-accessories?category=Tablets" },
    { name: "Smartwatches", label: "Apple Watch", path: "/iPad-accessories?category=Smartwatches" },
    { name: "Headphones & Earbuds", label: "AirPods", path: "/iPad-accessories?category=Headphones%20%26%20Earbuds" },
    { name: "Accessories", label: "Accessories", path: "/iPad-accessories?category=Accessories" }
];

const features = [
    { icon: ShoppingBag, title: "Thoughtfully selected", description: "Explore Apple devices and accessories." },
    { icon: ShieldCheck, title: "Compare with confidence", description: "Find specifications in one place." },
    { icon: Package, title: "Simple checkout", description: "A convenient demo shopping experience." },
    { icon: Headphones, title: "Here to help", description: "Find out more about TechNest." }
];

const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D1D1F] px-6 py-3 text-sm font-medium text-white hover:bg-gray-700 transition-colors";
const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition-colors";

const Home = ({ products, ...actions }: HomeProps) => {
    const bestSellers = products.filter(product => product.isBestSeller).slice(0, 4);
    const newArrivals = products.filter(product => product.isNew).slice(0, 4);
    const featured = products.find(product => product.category === "Smartphones" && product.isNew)
        || products.find(product => product.category === "Smartphones")
        || products[0];
    const offer = products.find(product => product.isOnSale && product.oldPrice > product.price);

    const sections = [
        { title: "Best Sellers", subtitle: "Discover popular choices from our collection.", items: bestSellers },
        { title: "New Arrivals", subtitle: "Meet the latest additions to TechNest.", items: newArrivals }
    ];

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-6 text-gray-900 md:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-12 md:space-y-16">
                <section className="grid items-center gap-8 rounded-3xl bg-[#F0F0F2] p-6 md:grid-cols-2 md:p-12 lg:p-16">
                    <div className="min-w-0 space-y-5">
                        <p className="text-xs font-medium uppercase tracking-widest text-gray-500">A better way to Apple</p>
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Discover Apple.<span className="block text-gray-500">Experience more.</span></h1>
                        <p className="max-w-md text-sm leading-relaxed text-gray-600 md:text-base">Extraordinary devices. Endless possibilities. Explore a thoughtfully selected world of Apple, all in one place.</p>
                        <div className="flex flex-wrap gap-3">
                            <Link to="/all-products" className={primary}>Explore products <ArrowRight size={16} /></Link>
                            <Link to="/about-contact" className={secondary}>About TechNest</Link>
                        </div>
                    </div>
                    {featured && (
                        <Link to={`/product/${featured.id}`} className="flex min-w-0 flex-col items-center gap-3 rounded-2xl bg-white p-5 md:p-8">
                            <img src={featured.image} alt={featured.name} className="h-52 w-full object-contain sm:h-72 lg:h-80" />
                            <span className="text-center text-sm font-medium">{featured.name}</span>
                            <span className="text-xs text-gray-500">View product details</span>
                        </Link>
                    )}
                </section>

                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map(({ icon: Icon, title, description }) => (
                        <article key={title} className="rounded-2xl border border-gray-200 bg-white p-5">
                            <Icon size={24} className="mb-3 text-gray-700" />
                            <h2 className="font-semibold">{title}</h2>
                            <p className="mt-1 text-sm text-gray-500">{description}</p>
                        </article>
                    ))}
                </section>

                <section>
                    <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">Shop by category</p>
                    <h2 className="mb-6 text-2xl font-bold md:text-3xl">Find your kind of extraordinary.</h2>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {categories.map(category => {
                            const product = products.find(item => item.category === category.name);
                            return (
                                <Link key={category.name} to={category.path} className="flex min-w-0 flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-center transition-shadow hover:shadow-md">
                                    {product ? <img src={product.image} alt="" loading="lazy" className="h-24 w-full object-contain md:h-32" /> : <ShoppingBag size={40} className="my-7 text-gray-400" />}
                                    <span className="text-sm font-semibold">{category.label}</span>
                                    <span className="flex items-center gap-1 text-xs text-gray-500">Explore <ArrowRight size={13} /></span>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {sections.map((section, index) => (
                    <div key={section.title} className="space-y-12 md:space-y-16">
                        {index === 1 && offer && (
                            <section className="grid items-center gap-6 rounded-3xl bg-[#EDEDF0] p-6 md:grid-cols-2 md:p-10">
                                <div className="space-y-4">
                                    <p className="text-xs uppercase tracking-widest text-gray-500">Featured offer</p>
                                    <h2 className="text-3xl font-bold md:text-4xl">Great things. Better prices.</h2>
                                    <p className="text-gray-600">{offer.name}</p>
                                    <p className="flex flex-wrap items-center gap-3"><span className="text-2xl font-bold">${offer.price.toFixed(2)}</span><span className="text-gray-500 line-through">${offer.oldPrice.toFixed(2)}</span></p>
                                    <Link to={`/product/${offer.id}`} className={primary}>View offer <ArrowRight size={16} /></Link>
                                </div>
                                <img src={offer.image} alt={offer.name} loading="lazy" className="h-48 w-full object-contain md:h-64" />
                            </section>
                        )}
                        <section>
                            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                                <div><h2 className="text-2xl font-bold md:text-3xl">{section.title}</h2><p className="mt-1 text-sm text-gray-500">{section.subtitle}</p></div>
                                <Link to="/all-products" className="flex items-center gap-1 text-sm font-medium hover:underline">View all products <ArrowRight size={15} /></Link>
                            </div>
                            {section.items.length ? <ProductGrid products={section.items} {...actions} /> : <p className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">No {section.title.toLowerCase()} available right now.</p>}
                        </section>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Home;

export default Categories;
