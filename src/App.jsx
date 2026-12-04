import { useState, useEffect } from "react";
import { PRODUCTS_API } from "./services/api";
import toast, { Toaster } from "react-hot-toast";
import ShoppingCart from "./containers/ShoppingCart";
import Checkout from "./containers/Checkout";

const App = () => {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const fetchData = async () => {
        const response = await fetch(PRODUCTS_API);
        const data = await response.json();
        setProducts(data);
    }

    useEffect(() => { fetchData() }, []);

    const addToCart = (product) => {
        const selectedItem = cartItems.find(item => item.id === product.id);
        if (product.stock <= 0) {
            toast(`This product is out of stock.`);
            return;
        }
        else if (selectedItem && selectedItem.quantity >= selectedItem.stock) {
            toast(`Only ${selectedItem.stock} items available in stock.`);
            return;
        }
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem)
                return prevItems.map(item => item.id === product.id && existingItem.quantity < existingItem.stock ? { ...item, quantity: item.quantity + 1 } : item);
            else if (product.stock > 0)
                return [...prevItems, { ...product, quantity: 1 }];
            else
                return prevItems;
        })
    };


    return (
        <>
            <Toaster position="bottom-center" />
            <ShoppingCart cartItems={cartItems} setCartItems={setCartItems} />
            <Checkout></Checkout>
        </>
    );
};

export default App;