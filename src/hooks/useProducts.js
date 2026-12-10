import { useState, useEffect } from "react";
import { PRODUCTS_API } from "../services/api";

const useProducts = () => {
    const [products, setProducts] = useState([]);
    const fetchData = async () => {
        const response = await fetch(PRODUCTS_API);
        const data = await response.json();
        setProducts(data);
    }

    useEffect(() => { fetchData() }, []);

    return products;
};

export default useProducts;