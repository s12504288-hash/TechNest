import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { Product } from "../types/Product";

type Wishlists = Record<string, Product[]>;

const storageKey = "technest:wishlists";

const loadWishlists = (): Wishlists => {

    try {
        const saved = localStorage.getItem(storageKey);

        if (saved) {
            const data = JSON.parse(saved);

            if (data && typeof data === "object" && !Array.isArray(data)) {
                return data;
            }
        }

        return {};

    } catch {
        return {};
    }
};

const useWishlist = (userId: string | null = null) => {

    const [wishlists, setWishlists] =
        useState<Wishlists>(loadWishlists);

    const userKey = userId ? `user:${userId}` : "guest";

    const wishlistItems = wishlists[userKey] || [];

    useEffect(() => {

        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(wishlists)
            );
        } catch {
            toast.error("Unable to save wishlist on this device.");
        }

    }, [wishlists]);

    const updateWishlist = (items: Product[]) => {

        setWishlists(previous => ({
            ...previous,
            [userKey]: items
        }));
    };

    const toggleWishlist = (product: Product) => {

        const existingItem = wishlistItems.find(
            item => item.id === product.id
        );

        if (existingItem) {

            updateWishlist(
                wishlistItems.filter(item => item.id !== product.id)
            );

            toast.success("Removed from wishlist");

        } else {

            updateWishlist([...wishlistItems, product]);

            toast.success("Added to wishlist");
        }
    };

    const removeFromWishlist = (id: string) => {

        updateWishlist(
            wishlistItems.filter(item => item.id !== id)
        );

        toast.success("Removed from wishlist");
    };

    const clearWishlist = () => {

        updateWishlist([]);

        toast.success("Wishlist cleared");
    };

    return {
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist
    };
};

export default useWishlist;