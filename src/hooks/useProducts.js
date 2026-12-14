import { useState, useEffect } from "react";
import { PRODUCTS_API } from "../services/api";

const useProducts = (includeStatus = false) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {

        const controller = new AbortController();

        const fetchData = async () => {

            try {

                const response = await fetch(PRODUCTS_API, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Failed to load products");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Invalid products data");
                }

                if (!controller.signal.aborted) {
                    setProducts(data);
                }

            } catch {

                if (!controller.signal.aborted) {
                    setError("Unable to load products. Please try again.");
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }
        };

        fetchData();

        return () => controller.abort();

    }, [attempt]);

    const retry = () => {

        setLoading(true);
        setError("");
        setAttempt(previous => previous + 1);

    };

    if (includeStatus) {
        return {
            products,
            loading,
            error,
            retry
        };
    }

    return products;
};

export default useProducts;