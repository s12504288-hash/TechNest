import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const useCompare = (userId = null) => {
    const [comparisons, setComparisons] = useState(() => {
        try {
            const savedComparisons = localStorage.getItem("comparisons");
            return savedComparisons ? JSON.parse(savedComparisons) : {};
        } catch (error) {
            console.error("Failed to load comparisons:", error);
            return {};
        }
    });

    const userKey = userId ? `user:${userId}` : "guest";

    const compareItems = comparisons[userKey] || [];

    useEffect(() => {
        try {
            localStorage.setItem("comparisons", JSON.stringify(comparisons));
        } catch (error) {
            console.error("Failed to save comparisons:", error);
        }
    }, [comparisons]);

    const setCompareItems = (value) => {
        setComparisons(previous => {
            const items = previous[userKey] || [];

            return {
                ...previous,
                [userKey]: typeof value === "function"
                    ? value(items)
                    : value
            };
        });
    };

    const addToCompare = (product) => {
       const selectedItem = compareItems.find(item => item.id === product.id);

        if (selectedItem) {
            return toast("This product is already in your comparison list.");
        }

        if (compareItems.length >= 3) {
            return toast("You can compare up to 3 products only.");
        }

        if (compareItems.length > 0 && product.category !== compareItems[0].category) {
            return toast("You can only compare products from the same category.");
        }

        setCompareItems(prevItems => [...prevItems, product]);
        return toast.success("Product added to comparison.");
    };

    const removeFromCompare = (id) => {
        setCompareItems(prevItems =>
            prevItems.filter(item => item.id !== id)
        );

        toast("Product removed from comparison.");
    };

    return {
        compareItems,
        addToCompare,
        removeFromCompare
    };
};

export default useCompare;