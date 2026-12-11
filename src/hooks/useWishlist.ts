import { useState } from "react";
import toast from "react-hot-toast";
import type { Product } from "../types/Product";

const useWishlist = () => {

    const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

    // Add or remove a product from the wishlist
    const toggleWishlist = (product: Product) => {

        const existingItem = wishlistItems.find(
            item => item.id === product.id
        );

        if (existingItem) {

            setWishlistItems(previousItems =>
                previousItems.filter(item => item.id !== product.id)
            );

            toast.success("Removed from wishlist");

        } else {

            setWishlistItems(previousItems =>
                [...previousItems, product]
            );

            toast.success("Added to wishlist");

        }
    };

    // Remove a specific product
    const removeFromWishlist = (id: string) => {

        setWishlistItems(previousItems =>
            previousItems.filter(item => item.id !== id)
        );

        toast.success("Removed from wishlist");
    };

    // Remove all products
    const clearWishlist = () => {

        setWishlistItems([]);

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