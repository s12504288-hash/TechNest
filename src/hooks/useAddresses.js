import { useState } from "react";

const useAddresses = () => {
    const [addresses, setAddresses] = useState([]);
    const addAddress = (address) => {
        setAddresses(prev => [...prev, address]);
    }

    const deleteAddress = (id) => {
        setAddresses(prev => prev.filter(address => (address.id !== id)));
    }

    const modifyAddress = (id, updatedAddress) => {
        setAddresses(prev => (prev.map(address => address.id === id ? { ...address, ...updatedAddress } : address)));
    }
    return { addresses, addAddress, deleteAddress, modifyAddress };

}
export default useAddresses;