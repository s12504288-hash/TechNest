import { useState, useEffect } from "react";

const useAddresses = (userId = null) => {
    const [allAddresses, setAllAddresses] = useState(() => {
        try {
            const savedAddresses = localStorage.getItem("allAddresses");
            return savedAddresses ? JSON.parse(savedAddresses) : {};
        } catch (error) {
            console.error("Failed to load addresses:", error);
            return {};
        }
    });

    const userKey = `user:${userId}`;

    const addresses = userId ? allAddresses[userKey] || [] : [];

    useEffect(() => {
        try {
            localStorage.setItem("allAddresses", JSON.stringify(allAddresses));
        } catch (error) {
            console.error("Failed to save addresses:", error);
        }
    }, [allAddresses]);

    const setAddresses = (value) => {
        if (!userId) return;

        setAllAddresses(previous => {
            const userAddresses = previous[userKey] || [];

            return {
                ...previous,
                [userKey]: typeof value === "function"
                    ? value(userAddresses)
                    : value
            };
        });
    };

    const addAddress = (address) => {
        setAddresses(prevAddresses => [...prevAddresses, address]);
    };

    const deleteAddress = (id) => {
        setAddresses(prevAddresses =>
            prevAddresses.filter(address => address.id !== id)
        );
    };

    const modifyAddress = (id, updatedAddress) => {
        setAddresses(prevAddresses =>
            prevAddresses.map(address =>
                address.id === id
                    ? { ...address, ...updatedAddress }
                    : address
            )
        );
    };

    return {
        addresses,
        addAddress,
        deleteAddress,
        modifyAddress
    };
};

export default useAddresses;