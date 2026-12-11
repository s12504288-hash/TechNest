import { useState } from "react";

const useSearch = (products) => {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    return { search, setSearch, filteredProducts };
}

export default useSearch;