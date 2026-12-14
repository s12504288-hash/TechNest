import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const useCart = () => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem("cartItems");

            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Failed to load cart:", error);
            return [];
        }
    });

    const [discountRate, setDiscountRate] = useState(() => {
        try {
            const savedDiscount = localStorage.getItem("discountRate");

            return savedDiscount ? JSON.parse(savedDiscount) : 0;
        } catch (error) {
            console.error("Failed to load discount:", error);
            return 0;
        }
    });


    useEffect(() => {
        try {
            localStorage.setItem("cartItems", JSON.stringify(cartItems));
        } catch (error) {
            console.error("Failed to save cart:", error);
        }
    }, [cartItems]);


    useEffect(() => {
        try {
            localStorage.setItem("discountRate", JSON.stringify(discountRate));
        } catch (error) {
            console.error("Failed to save discount:", error);
        }
    }, [discountRate]);


    const addToCart = (product) => {
        const selectedItem = cartItems.find(
            item => item.id === product.id
        );

        if (product.stock <= 0) {
            toast("This product is out of stock.");
            return;
        } else if (selectedItem && selectedItem.quantity >= selectedItem.stock) {
            toast(`Only ${selectedItem.stock} items available in stock.`);
            return;
        }

        setCartItems(prevItems => {
            const existingItem = prevItems.find(
                item => item.id === product.id
            );

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id && existingItem.quantity < existingItem.stock
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else if (product.stock > 0) {
                return [...prevItems, { ...product, quantity: 1 }];
            } else {
                return prevItems;
            }
        });

        toast.success(`${product.name} added to your bag!`);
    };

    return {
        cartItems,
        setCartItems,
        discountRate,
        setDiscountRate,
        addToCart
    };
};

export default useCart;