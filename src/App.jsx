import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";

import ShoppingCart from "./containers/ShoppingCart";
import MyAccount from "./containers/MyAccount";
import Checkout from "./containers/Checkout";
import CompareProducts from "./containers/CompareProducts";
import AllProducts from "./containers/AllProducts";
import Smartphones from "./containers/Smartphones";
import Wishlist from "./containers/Wishlist";
import ProductDetails from "./containers/ProductDetails";

import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";
import useCompare from "./hooks/useCompare";
import useOrders from "./hooks/useOrders";
import useAddresses from "./hooks/useAddresses";
import useWishlist from "./hooks/useWishlist";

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

    const {
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist
    } = useWishlist();

    return (
        <>
            <Toaster position="bottom-center" />

            <Routes>

                <Route path="/product/:id" element={
                    <ProductDetails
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

                <Route path="/smartphones" element={
                    <Smartphones
                         products={products}
                          wishlistItems={wishlistItems}
                          onAddToCart={addToCart}
                          onToggleWishlist={toggleWishlist}
                          onAddToCompare={addToCompare}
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
        </>
    );
};

export default App;