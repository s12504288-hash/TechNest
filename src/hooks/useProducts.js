import { useState, useEffect } from "react";
import { PRODUCTS_API } from "../services/api";

const useProducts = () => {
    const [products, setProducts] = useState([]);

    const fetchData = async () => {
        try {
            const response = await fetch(PRODUCTS_API);

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Failed to load products:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return products;
};

export default useProducts;