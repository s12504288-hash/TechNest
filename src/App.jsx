import { Toaster } from "react-hot-toast";
import { Routes, Route, useNavigate } from "react-router-dom";

import ShoppingCart from "./containers/ShoppingCart";
import MyAccount from "./containers/MyAccount";
import Checkout from "./containers/Checkout";
import CompareProducts from "./containers/CompareProducts";
import AllProducts from "./containers/AllProducts";
import Smartphones from "./containers/Smartphones";
import Wishlist from "./containers/Wishlist";
import ProductDetails from "./containers/ProductDetails";
import Auth from "./containers/Auth";

import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";

import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";
import useCompare from "./hooks/useCompare";
import useOrders from "./hooks/useOrders";
import useAddresses from "./hooks/useAddresses";
import useWishlist from "./hooks/useWishlist";
import useAuth from "./hooks/useAuth";

const App = () => {



    const navigate = useNavigate();

    const { login, signUp } = useAuth();const products = useProducts();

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

    const {
        wishlistItems,
        toggleWishlist,
        clearWishlist
    } = useWishlist();

    return (
        <div className="flex flex-col min-h-screen">

            <Toaster position="bottom-center" />

            <Header
                cartItems={cartItems}
                products={products}
            />

            <div className="flex-1">

                <Routes>

                    <Route path="/auth" element={
                        <Auth
                           onLogin={async (email, password, rememberMe) => {
                               await login(email, password, rememberMe);
                               navigate("/all-products", { replace: true });
                        }}
                           onSignUp={async (name, email, password) => {
                               await signUp(name, email, password);
                               navigate("/all-products", { replace: true });
                            }}
                        />
                    } />

                    <Route path="/all-products" element={
                        <AllProducts
                            products={products}
                            wishlistItems={wishlistItems}
                            onAddToCart={addToCart}
                            onToggleWishlist={toggleWishlist}
                            onAddToCompare={addToCompare}
                        />
                    } />

                    <Route path="/smartphones" element={
                        <Smartphones
                            products={products}
                            wishlistItems={wishlistItems}
                            onAddToCart={addToCart}
                            onToggleWishlist={toggleWishlist}
                            onAddToCompare={addToCompare}
                        />
                    } />

                    <Route path="/wishlist" element={
                        <Wishlist
                            wishlistItems={wishlistItems}
                            onAddToCart={addToCart}
                            onToggleWishlist={toggleWishlist}
                            onAddToCompare={addToCompare}
                            onClearWishlist={clearWishlist}
                        />
                    } />

                    <Route path="/product/:id" element={
                        <ProductDetails
                            products={products}
                            wishlistItems={wishlistItems}
                            onAddToCart={addToCart}
                            onToggleWishlist={toggleWishlist}
                            onAddToCompare={addToCompare}
                        />
                    } />

                    <Route path="/shopping-cart" element={
                        <ShoppingCart
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                            discountRate={discountRate}
                            setDiscountRate={setDiscountRate}
                        />
                    } />

                    <Route path="/checkout" element={
                        <Checkout
                            cartItems={cartItems}
                            discountRate={discountRate}
                            setCartItems={setCartItems}
                            setDiscountRate={setDiscountRate}
                            addOrder={addOrder}
                            addresses={addresses}
                        />
                    } />

                    <Route path="/compare-products" element={
                        <CompareProducts
                            products={products}
                            compareItems={compareItems}
                            addToCompare={addToCompare}
                            removeFromCompare={removeFromCompare}
                            addToCart={addToCart}
                        />
                    } />

                    <Route path="/my-account" element={
                        <MyAccount
                            orders={orders}
                            addresses={addresses}
                            addAddress={addAddress}
                            deleteAddress={deleteAddress}
                            modifyAddress={modifyAddress}
                        />
                    } />

                </Routes>

            </div>

            <Footer />

        </div>
    );
};

export default App;