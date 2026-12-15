import { useState } from "react";

const useSearch = (products) => {
    const [search, setSearch] = useState("");

    const searchTerm = search.trim().toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    return { search, setSearch, filteredProducts };
};

export default useSearch;