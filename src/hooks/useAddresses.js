import { useState, useEffect } from "react";

const useAddresses = () => {
    const [addresses, setAddresses] = useState(() => {
        try {
            const savedAddresses = localStorage.getItem("addresses");

            return savedAddresses ? JSON.parse(savedAddresses) : [];
        } catch (error) {
            console.error("Failed to load addresses:", error);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem("addresses", JSON.stringify(addresses));
        } catch (error) {
            console.error("Failed to save addresses:", error);
        }
    }, [addresses]);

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