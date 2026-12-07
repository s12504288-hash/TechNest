import { useState, useEffect } from "react";
import { PRODUCTS_API } from "./services/api";
import toast, { Toaster } from "react-hot-toast";
import ShoppingCart from "./containers/ShoppingCart";
import { Routes, Route } from "react-router-dom";
import Checkout from "./containers/Checkout";

const App = () => {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [discountRate, setDiscountRate] = useState(0);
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
            <Routes>
                <Route path="/shopping-cart" element={<ShoppingCart cartItems={cartItems} setCartItems={setCartItems} discountRate={discountRate} setDiscountRate={setDiscountRate} />} />

                <Route path="/checkout" element={<Checkout cartItems={cartItems} discountRate={discountRate} setCartItems={setCartItems} setDiscountRate={setDiscountRate}></Checkout>} />
            </Routes>
        </>
    );
};

export default App;