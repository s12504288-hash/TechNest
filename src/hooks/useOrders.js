import { useState } from "react";

const useOrders = () => {
    const [orders, setOrders] = useState([]);

    const addOrder = (order) => {
        setOrders(prev => [...prev, order]);
    }

    return { orders, addOrder };
}

export default useOrders;