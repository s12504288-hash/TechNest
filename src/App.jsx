import { Toaster } from "react-hot-toast";
import ShoppingCart from "./containers/ShoppingCart";
import { Routes, Route} from "react-router-dom";
import Checkout from "./containers/Checkout";
import CompareProducts from "./containers/CompareProducts";
import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";
import useCompare from "./hooks/useCompare";


const App = () => {

    const products = useProducts();
    const { cartItems, setCartItems, discountRate, setDiscountRate, addToCart } = useCart();
    const { compareItems, addToCompare, removeFromCompare } = useCompare();

    return (
        <>
            <Toaster position="bottom-center" />
            <Routes>
                <Route path="/shopping-cart" element={<ShoppingCart cartItems={cartItems} setCartItems={setCartItems} discountRate={discountRate} setDiscountRate={setDiscountRate} />} />

                <Route path="/checkout" element={<Checkout cartItems={cartItems} discountRate={discountRate} setCartItems={setCartItems} setDiscountRate={setDiscountRate}></Checkout>} />

                <Route path="/compare-products" element={<CompareProducts products={products} compareItems={compareItems} addToCompare={addToCompare} removeFromCompare={removeFromCompare} addToCart={addToCart} />} />
            </Routes>
        </>
    );
};

export default App;