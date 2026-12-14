import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";

import Auth from "./containers/Auth";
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
import useAuth from "./hooks/useAuth";

const App = () => {

    const {
        user,
        authLoading,
        login,
        signUp,
        logout,
        updateName
    } = useAuth();

    const products = useProducts();

    const {
        cartItems,
        setCartItems,
        discountRate,
        setDiscountRate,
        addToCart
    } = useCart(user?.uid ?? null, authLoading);

    const {
        compareItems,
        addToCompare,
        removeFromCompare
    } = useCompare(user?.uid ?? null);
    
    const { orders, addOrder } = useOrders(user?.uid ?? null);

    const {
        addresses,
        addAddress,
        deleteAddress,
        modifyAddress
    } = useAddresses(user?.uid ?? null);

    return (
        <div className="flex flex-col min-h-screen">
            <Toaster position="bottom-center" />

            <Header cartItems={cartItems} products={products} />

            <div className="flex-1">
                <Routes>
                    <Route path="/auth" element={
                        authLoading ? (
                            <p className="text-center py-16">Loading...</p>
                        ) : (
                            <Auth
                                onLogin={login}
                                onSignUp={signUp}
                                isAuthenticated={Boolean(user)} />
                        )} />

                    <Route path="/shopping-cart" element={
                        <ShoppingCart
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                            discountRate={discountRate}
                            setDiscountRate={setDiscountRate} />} />

                    <Route path="/checkout" element={
                        authLoading ? (
                            <p className="text-center py-16">Loading...</p>
                        ) : user ? (
                            <Checkout
                                key={user.uid}
                                user={user}
                                cartItems={cartItems}
                                discountRate={discountRate}
                                setCartItems={setCartItems}
                                setDiscountRate={setDiscountRate}
                                addOrder={addOrder}
                                addresses={addresses} />
                        ) : (
                            <Navigate
                                to="/auth"
                                state={{ from: "/checkout" }}
                                replace />
                        )} />

                    <Route path="/compare-products" element={
                        <CompareProducts
                            products={products}
                            compareItems={compareItems}
                            addToCompare={addToCompare}
                            removeFromCompare={removeFromCompare}
                            addToCart={addToCart} />} />

                    <Route path="/my-account" element={
                        authLoading ? (
                            <p className="text-center py-16">Loading account...</p>
                        ) : user ? (
                            <MyAccount
                                key={user.uid}
                                user={user}
                                onUpdateName={updateName}
                                onLogout={logout}
                                orders={orders}
                                addresses={addresses}
                                addAddress={addAddress}
                                deleteAddress={deleteAddress}
                                modifyAddress={modifyAddress} />
                        ) : (
                            <Navigate
                                to="/auth"
                                state={{ from: "/my-account" }}
                                replace />
                        )} />
                </Routes>
            </div>

            <Footer />
        </div>
    );
};

export default App;