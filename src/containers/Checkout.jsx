import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import ContactInformation from "../components/checkout/ContactInformation";
import ShippingAddress from "../components/checkout/ShippingAddress";
import PaymentMethod from "../components/checkout/PaymentMethod";
import OrderSummary, {
    calculateTotal,
    subTotal,
    shipping
} from "../components/shared/OrderSummary";
import useForm from "../hooks/useForm";

const initialValues = {
    fullName: "",
    email: "",
    phone: "",
    streetAddress: "",
    city: "",
    country: "",
    deliveryMethod: "standard",
    paymentMethod: "credit",
    savedAddressId: ""
};

const Checkout = (props) => {

    const navigate = useNavigate();

    const { formData, setFormData, handleFormChanges } = useForm({
        ...initialValues,
        fullName: props.user.displayName || "",
        email: props.user.email || ""
    });

    const handleSelectAddress = (id) => {

        const selectedAddress = props.addresses.find(
            address => String(address.id) === id
        );

        if (!selectedAddress) return;

        setFormData(prevFormData => ({
            ...prevFormData,
            fullName: selectedAddress.fullName,
            phone: selectedAddress.phone,
            streetAddress: selectedAddress.streetAddress,
            city: selectedAddress.city,
            country: selectedAddress.country,
            savedAddressId: id
        }));
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (props.cartItems.length === 0) {
            toast("Your shopping bag is empty.");
            return;
        }

        if (
            formData.fullName.trim() === "" ||
            formData.email.trim() === "" ||
            formData.phone.trim() === "" ||
            formData.streetAddress.trim() === "" ||
            formData.city.trim() === "" ||
            formData.country.trim() === ""
        ) {
            toast("Please fill in all required fields.");
            return;
        }

        const subtotal = subTotal(props.cartItems);

        const shippingCost = shipping(
            props.cartItems,
            formData.deliveryMethod
        );

        const discount = props.discountRate * subtotal;

        const total = calculateTotal(
            props.cartItems,
            formData.deliveryMethod,
            props.discountRate
        );

        const newOrder = {
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            status: "Pending",
            items: props.cartItems.map(item => ({ ...item })),
            subtotal,
            shippingCost,
            discount,
            total,
            shippingDestination: {
                city: formData.city.trim(),
                country: formData.country.trim()
            },
            deliveryMethod: formData.deliveryMethod,
            paymentMethod: formData.paymentMethod
        };

        props.addOrder(newOrder);

        props.setCartItems([]);
        props.setDiscountRate(0);

        toast.success("Your demo order has been placed successfully!");

        navigate(`/order-confirmation/${newOrder.id}`, {
            replace: true
        });
    };

    return (
        <main className="bg-white p-4 md:p-6 lg:p-10">

            <header>
                <p className="text-gray-500 text-xs tracking-widest uppercase mb-2 mt-3">
                    The TechNest Collection
                </p>

                <h1 className="text-gray-900 font-bold text-2xl md:text-3xl lg:text-4xl mb-2">
                    The final touch
                </h1>

                <p className="text-gray-500 text-xs mb-8">
                    A simple, simulated checkout. Please use demo information only.
                </p>
            </header>

            <div className="flex flex-col lg:flex-row gap-6">

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col w-full lg:flex-[3] gap-3"
                >

                    <ContactInformation
                        formData={formData}
                        handleFormChanges={handleFormChanges}
                    />

                    <ShippingAddress
                        formData={formData}
                        handleFormChanges={handleFormChanges}
                        addresses={props.addresses}
                        handleSelectAddress={handleSelectAddress}
                    />

                    <PaymentMethod
                        formData={formData}
                        handleFormChanges={handleFormChanges}
                    />

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 px-4 text-sm lg:text-lg rounded shadow-sm cursor-pointer hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                    >
                        Place demo order
                        <ArrowRight size={16} />
                    </button>

                    <p className="text-xs text-gray-500 mt-2">
                        No charges. No real payment information. This is a frontend demonstration.
                    </p>

                </form>

                <OrderSummary
                    cartItems={props.cartItems}
                    discountRate={props.discountRate}
                    showButton={false}
                    deliveryMethod={formData.deliveryMethod}
                />

            </div>

        </main>
    );
};

export default Checkout;