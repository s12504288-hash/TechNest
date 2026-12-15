import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Heart, ShoppingBag, UserRound, Menu, X, Scale } from "lucide-react";

import useSearch from "../../hooks/useSearch";
import EmptySearch from "./EmptySearch";
import SearchResults from "./SearchResults";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/all-products" },
    { name: "iPhone", path: "/smartphones" },
    { name: "iPad & Accessories", path: "/categories" },
    { name: "About us & Contact", path: "/about-contact" }
];

const Header = (props) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const { search, setSearch, filteredProducts } = useSearch(props.products);

    const cartCount = props.cartItems.reduce(
        (total, item) => total + item.quantity, 0
    );

    const handleMenuToggle = () => {
        setIsMenuOpen(prev => !prev);
        setIsSearchOpen(false);
    };

    const handleSearchToggle = () => {
        setIsSearchOpen(prev => !prev);
        setIsMenuOpen(false);
        setSearch("");
    };

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 flex justify-between lg:justify-start items-center px-4 md:px-6 lg:px-10 py-4">

            <button
                className="lg:hidden cursor-pointer"
                onClick={handleMenuToggle}
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
            >
                {isMenuOpen
                    ? <X className="size-[18px] lg:size-[22px]" />
                    : <Menu className="size-[18px] lg:size-[22px]" />
                }
            </button>

            <Link to="/" className="text-xl lg:text-2xl font-bold">
                Tech<span className="text-gray-500">Nest</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6 ml-10 text-sm font-medium text-gray-600">
                {navLinks.map(link => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className="hover:text-black transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            <div className="flex items-center gap-2 lg:gap-4 lg:ml-auto">

                <Link to="/my-account" aria-label="My account">
                    <UserRound className="size-[18px] lg:size-[22px]" />
                </Link>

                <Link
                    to="/shopping-cart"
                    aria-label="Shopping Cart"
                    className="relative"
                >
                    <ShoppingBag className="size-[18px] lg:size-[22px]" />

                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <Link to="/wishlist" aria-label="Wishlist">
                    <Heart className="size-[18px] lg:size-[22px]" />
                </Link>

                <Link to="/compare-products" aria-label="Compare products">
                    <Scale className="size-[18px] lg:size-[22px]" />
                </Link>

                <button
                    onClick={handleSearchToggle}
                    aria-label="Search"
                    aria-expanded={isSearchOpen}
                    className="cursor-pointer"
                >
                    {isSearchOpen
                        ? <X className="size-[18px] lg:size-[22px]" />
                        : <Search className="size-[18px] lg:size-[22px]" />
                    }
                </button>

            </div>

            {isMenuOpen && (
                <nav className="absolute top-full left-0 w-full bg-white border-b border-gray-200 flex flex-col gap-4 p-5 lg:hidden">
                    {navLinks.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className="hover:text-black transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
            )}

            {isSearchOpen && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 p-4 md:p-6">
                    <input
                        autoFocus
                        type="text"
                        placeholder="Search Apple products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
                    />

                    {search.trim() === "" ? (
                        <p className="text-sm text-gray-500 text-center py-5">
                            Start typing to search for products.
                        </p>
                    ) : filteredProducts.length === 0 ? (
                        <EmptySearch />
                    ) : (
                        <SearchResults
                            products={filteredProducts}
                            showAddButton={false}
                            onSelectProduct={handleSearchToggle}
                        />
                    )}
                </div>
            )}

        </header>
    );
};

export default Header;
