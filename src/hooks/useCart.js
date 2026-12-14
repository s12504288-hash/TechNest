import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const emptyCart = {
    items: [],
    discountRate: 0
};

const useCart = (userId = null, authLoading = false) => {

    const [carts, setCarts] = useState({});

    const userKey = userId ? `user:${userId}` : "guest";

    const currentCart = carts[userKey] || emptyCart;

    const cartItems = currentCart.items;
    const discountRate = currentCart.discountRate;

    useEffect(() => {

        if (authLoading || !userId) return;

        setCarts(previous => {

            const guestCart = previous.guest;

            if (!guestCart || guestCart.items.length === 0) {
                return previous;
            }

            const accountCart = previous[userKey] || emptyCart;

            let mergedItems = [...accountCart.items];

            guestCart.items.forEach(product => {

                const existingItem = mergedItems.find(
                    item => item.id === product.id
                );

                if (existingItem) {

                    mergedItems = mergedItems.map(item =>
                        item.id === product.id
                            ? {
                                ...item,
                                quantity: Math.min(
                                    item.quantity + product.quantity,
                                    product.stock
                                )
                            }
                            : item
                    );

                } else {

                    mergedItems.push({
                        ...product,
                        quantity: Math.min(
                            product.quantity,
                            product.stock
                        )
                    });
                }

            });

            return {
                ...previous,
                [userKey]: {
                    items: mergedItems,
                    discountRate: Math.max(
                        accountCart.discountRate,
                        guestCart.discountRate
                    )
                },
                guest: {
                    items: [],
                    discountRate: 0
                }
            };

        });

    }, [userId, userKey, authLoading]);

    const setCartItems = (value) => {

        setCarts(previous => {

            const cart = previous[userKey] || emptyCart;

            return {
                ...previous,
                [userKey]: {
                    ...cart,
                    items: typeof value === "function"
                        ? value(cart.items)
                        : value
                }
            };

        });
    };

    const setDiscountRate = (value) => {

        setCarts(previous => {

            const cart = previous[userKey] || emptyCart;

            return {
                ...previous,
                [userKey]: {
                    ...cart,
                    discountRate: typeof value === "function"
                        ? value(cart.discountRate)
                        : value
                }
            };

        });
    };

    const addToCart = (product) => {

        const selectedItem = cartItems.find(
            item => item.id === product.id
        );

        if (product.stock <= 0) {
            toast("This product is out of stock.");
            return;
        }

        if (
            selectedItem &&
            selectedItem.quantity >= product.stock
        ) {
            toast(`Only ${product.stock} items available in stock.`);
            return;
        }

        setCartItems(previousItems => {

            const existingItem = previousItems.find(
                item => item.id === product.id
            );

            if (existingItem) {

                return previousItems.map(item =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: Math.min(
                                item.quantity + 1,
                                product.stock
                            )
                        }
                        : item
                );

            }

            return [
                ...previousItems,
                { ...product, quantity: 1 }
            ];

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