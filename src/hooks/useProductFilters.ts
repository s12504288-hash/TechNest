import { useState } from "react";
import type { Product } from "../types/Product";

const useProductFilters = (products: Product[]) => {

    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("default");

    // Get available categories
    const categories = [
        "All",
        ...new Set(products.map(product => product.category))
    ];

    // Search and filter products
    const filteredProducts = products.filter(product => {

        const search = searchTerm.trim().toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesMinPrice =
            minPrice === "" || product.price >= Number(minPrice);

        const matchesMaxPrice =
            maxPrice === "" || product.price <= Number(maxPrice);

        return matchesSearch &&
            matchesCategory &&
            matchesMinPrice &&
            matchesMaxPrice;
    });

    // Sort products
    if (sortBy === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }
    else if (sortBy === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    else if (sortBy === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }
    else if (sortBy === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    // Reset all filters
    const resetFilters = () => {
        setSearchTerm("");
        setCategory("All");
        setMinPrice("");
        setMaxPrice("");
        setSortBy("default");
    };

    return {
        searchTerm,
        setSearchTerm,
        category,
        setCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        sortBy,
        setSortBy,
        categories,
        filteredProducts,
        resetFilters
    };
};

export default useProductFilters;