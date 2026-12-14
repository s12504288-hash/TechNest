import { useState, useEffect } from "react";

const useOrders = (userId = null) => {
    const [allOrders, setAllOrders] = useState(() => {
        try {
            const savedOrders = localStorage.getItem("allOrders");
            return savedOrders ? JSON.parse(savedOrders) : {};
        } catch (error) {
            console.error("Failed to load orders:", error);
            return {};
        }
    });

    const userKey = `user:${userId}`;

    const orders = userId ? allOrders[userKey] || [] : [];

    useEffect(() => {
        try {
            localStorage.setItem("allOrders", JSON.stringify(allOrders));
        } catch (error) {
            console.error("Failed to save orders:", error);
        }
    }, [allOrders]);

    const addOrder = (order) => {
        if (!userId) return;

        setAllOrders(previous => {
            const userOrders = previous[userKey] || [];

            return {
                ...previous,
                [userKey]: [...userOrders, order]
            };
        });
    };

    return { orders, addOrder };
};

export default useOrders;