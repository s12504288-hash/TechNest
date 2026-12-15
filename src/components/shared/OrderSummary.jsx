import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const subTotal = (cartItems) => {
    return cartItems.reduce((total, item) => total + item.quantity * item.price, 0);
};

export const shipping = (cartItems, deliveryMethod) => {
    if (cartItems.length === 0) {
        return 0;
    } else if (deliveryMethod === "express") {
        return subTotal(cartItems) > 1000 ? 15 : 30;
    } else {
        return subTotal(cartItems) > 1000 ? 0 : 15;
    }
};

export const calculateTotal = (cartItems, deliveryMethod, discountRate) => {
    const subtotal = subTotal(cartItems);
    const shippingCost = shipping(cartItems, deliveryMethod);
    const discount = discountRate * subtotal;

    return subtotal + shippingCost - discount;
};

const OrderSummary = (props) => {
    const navigate = useNavigate();

    const subtotal = subTotal(props.cartItems);
    const shippingCost = shipping(props.cartItems, props.deliveryMethod);
    const discount = props.discountRate * subtotal;
    const total = calculateTotal(props.cartItems, props.deliveryMethod, props.discountRate);

    return (
        <div className="w-full lg:flex-[2] gap-4 flex flex-col self-start">
            <section className="bg-gray-50 p-4 rounded-xl shadow-sm border-gray-300 border">
                <h2 className="font-bold text-lg text-gray-900 py-2">Order summary</h2>

                {props.cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                        <div className="w-13 h-13 lg:w-15 lg:h-15 shrink-0 bg-white rounded-lg flex items-center justify-center mt-2">
                            <img src={item.image} alt={item.name} className="w-10 h-10 lg:w-13 lg:h-13 object-contain" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <p className="text-sm">{item.name}</p>
                            <span className="text-gray-500 text-xs">{item.quantity} x {item.price.toFixed(2)}</span>
                        </div>

                        <span className="ml-auto text-sm lg:text-lg">${(item.quantity * item.price).toFixed(2)}</span>
                    </div>
                ))}

                <div className="flex flex-col mt-6 text-sm text-gray-500 gap-3">
                    <div className="flex justify-between">
                        <p>Subtotal</p>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                        <p>Shipping</p>
                        <span>${shippingCost.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                        <p>Discount</p>
                        <span>${discount.toFixed(2)}</span>
                    </div>
                </div>

                <hr className="border-gray-300 my-4" />

                <div className="flex justify-between mt-4 items-center">
                    <div className="text-sm lg:text-lg">
                        <p className="font-bold text-gray-900 inline">Total</p>
                        <p className="inline ml-2 text-gray-500">USD</p>
                    </div>

                    <div className="text-sm lg:text-lg font-bold mr-5">${total.toFixed(2)}</div>
                </div>
            </section>

            {props.showButton && (
                <button
                    type="button"
                    onClick={() => navigate("/checkout")}
                    className="w-full bg-black text-white py-3 px-4 text-sm lg:text-lg rounded shadow-sm cursor-pointer hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                >
                    Proceed to Checkout
                    <ArrowRight size={16} />
                </button>
            )}
        </div>
    );
};

export default OrderSummary;