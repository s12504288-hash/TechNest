import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import CartItem from "./CartItem";
import OrderSummary from "../shared/OrderSummary";

const CartContent = (props) => {
    const [promoCode, setPromoCode] = useState("");

    const navigate = useNavigate();

    const { cartItems, setCartItems, discountRate, setDiscountRate } = props;

    const increaseQuantity = (id) => {
        const selectedItem = cartItems.find(item => item.id === id);

        if (!selectedItem) {
            return;
        } else if (selectedItem.quantity >= selectedItem.stock) {
            toast(`Only ${selectedItem.stock} items available in stock.`);
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.id === id && item.quantity < item.stock
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        }
    };

    const decreaseQuantity = (id) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            ).filter(item => item.quantity > 0)
        );
    };

    const deleteItem = (id) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    const applyCode = () => {
        if (promoCode.trim().toUpperCase() === "NEST10") {
            toast("Promo code applied! You got 10% off.");
            setDiscountRate(0.10);
        } else {
            toast("That code is not valid. Try NEST10.");
            setDiscountRate(0);
        }
    };

    return (
        <div className="flex gap-6 flex-col lg:flex-row">
            <section className="flex-[3] w-full min-w-0" aria-label="Shopping bag items">
                {cartItems.map(item => (
                    <CartItem
                        key={item.id}
                        id={item.id}
                        name={item.name}
                        specifications={item.specifications}
                        price={item.price}
                        image={item.image}
                        quantity={item.quantity}
                        onIncreaseQuantity={increaseQuantity}
                        onDecreaseQuantity={decreaseQuantity}
                        onDeleteItem={deleteItem}/>
                ))}

                <div className="flex gap-3 items-stretch">
                    <input
                        type="text"
                        aria-label="Promo code"
                        placeholder="Promo Code. Try NEST10"
                        className="p-1 lg:p-3 flex-[2] min-w-0 md:flex-[4] lg:flex-[5] text-xs lg:text-lg border border-gray-300 rounded-md px-4 focus:outline-none focus:ring-2 focus:ring-black"
                        value={promoCode}
                        onChange={e => setPromoCode(e.target.value)}/>

                    <button
                        type="button"
                        className="flex-[1] py-1 lg:py-4 bg-black text-white px-2 lg:px-4 text-xs lg:text-lg rounded shadow-md cursor-pointer hover:bg-gray-800"
                        onClick={applyCode}>
                        Apply Code
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/all-products")}
                    className="bg-black text-white py-2 lg:py-4 px-2 lg:px-4 text-xs lg:text-lg mt-7 rounded shadow-md cursor-pointer hover:bg-gray-800">
                    Continue Shopping
                </button>
            </section>

            <OrderSummary
                cartItems={cartItems}
                discountRate={discountRate}
                showButton={true}
            />
        </div>
    );
};

export default CartContent;