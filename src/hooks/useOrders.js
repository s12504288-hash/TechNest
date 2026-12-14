import { useState, useEffect } from "react";

const useOrders = () => {
    const [orders, setOrders] = useState(() => {
        try {
            const savedOrders = localStorage.getItem("orders");
            const parsedOrders = savedOrders ? JSON.parse(savedOrders) : [];

            return Array.isArray(parsedOrders) ? parsedOrders : [];
        } catch (error) {
            console.error("Failed to load orders:", error);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem("orders", JSON.stringify(orders));
        } catch (error) {
            console.error("Failed to save orders:", error);
        }
    }, [orders]);

    const addOrder = (order) => {
        setOrders(prevOrders => [...prevOrders, order]);
    };

    return { orders, addOrder };
};

export default useOrders;