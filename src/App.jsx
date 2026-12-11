import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";

import ShoppingCart from "./containers/ShoppingCart";
import MyAccount from "./containers/MyAccount";
import Checkout from "./containers/Checkout";
import CompareProducts from "./containers/CompareProducts";
import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";

import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";
import useCompare from "./hooks/useCompare";
import useOrders from "./hooks/useOrders";
import useAddresses from "./hooks/useAddresses";

const App = () => {

    const products = useProducts();
    const {
        cartItems,
        setCartItems,
        discountRate,
        setDiscountRate,
        addToCart
    } = useCart();

    const {
        compareItems,
        addToCompare,
        removeFromCompare
    } = useCompare();

    const { orders, addOrder } = useOrders();

    const {
        addresses,
        addAddress,
        deleteAddress,
        modifyAddress
    } = useAddresses();

    return (
        <div className="flex flex-col min-h-screen">
            <Toaster position="bottom-center" />

            <Header cartItems={cartItems} products={products} />

            <div className="flex-1">
                <Routes>
                    <Route path="/shopping-cart" element={
                        <ShoppingCart
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                            discountRate={discountRate}
                            setDiscountRate={setDiscountRate} />} />

                    <Route path="/checkout" element={
                        <Checkout
                            cartItems={cartItems}
                            discountRate={discountRate}
                            setCartItems={setCartItems}
                            setDiscountRate={setDiscountRate}
                            addOrder={addOrder}
                            addresses={addresses} />} />

                    <Route path="/compare-products" element={
                        <CompareProducts
                            products={products}
                            compareItems={compareItems}
                            addToCompare={addToCompare}
                            removeFromCompare={removeFromCompare}
                            addToCart={addToCart} />} />

                    <Route path="/my-account" element={
                        <MyAccount
                            orders={orders}
                            addresses={addresses}
                            addAddress={addAddress}
                            deleteAddress={deleteAddress}
                            modifyAddress={modifyAddress} />} />
                </Routes>
            </div>

            <Footer />
        </div>
    );
};

export default App;