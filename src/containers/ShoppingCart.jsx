import EmptyCart from "../components/cart/EmptyCart";
import CartContent from "../components/cart/CartContent";

const ShoppingCart = (props) => {
    return (
        <main className="bg-white p-4 md:p-6 lg:p-10">
            <header>
                <p className="text-gray-500 text-xs tracking-widest uppercase mb-2 mt-3">The TechNest Collection</p>
                <h1 className="text-gray-900 font-bold text-2xl md:text-3xl lg:text-4xl mb-2">Your shopping bag</h1>
                <p className="text-gray-500 text-xs mb-8">A few great choices. One effortless checkout.</p>
            </header>

            {props.cartItems.length > 0 ? (
                <CartContent
                    cartItems={props.cartItems}
                    setCartItems={props.setCartItems}
                    discountRate={props.discountRate}
                    setDiscountRate={props.setDiscountRate} />
            ) : (
                <EmptyCart />
            )}
        </main>
    );
};

export default ShoppingCart;