import { ArrowRight } from "lucide-react";
import ContactInformation from "../components/ContactInformation";
import OrderSummary from "../components/OrderSummary";
import ShippingAddress from "../components/ShippingAddress";
import PaymentMethod from "../components/PaymentMethod";
import { useState } from "react";
import toast from "react-hot-toast";

const Checkout = (props) => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        streetAddress: "",
        city: "",
        country: "",
        deliveryMethod: "standard",
        paymentMethod: "credit"
    });

    const handleFormChanges = (e) => {
        setFormData(
            prev => ({ ...prev, [e.target.name]: e.target.value })
        )

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (props.cartItems.length === 0) {
            toast("Your shopping bag is empty.");
            return;
        }
        else if (formData.fullName.trim() === "" || formData.email.trim() === "" || formData.phone.trim() === "" || formData.streetAddress.trim() === "" || formData.city.trim() === "" || formData.country.trim() === "") {
            toast("Please fill in all required fields.");
            return;
        }
        toast.success("Your demo order has been placed successfully!");
        props.setCartItems([]);
        props.setDiscountRate(0);
        setFormData({fullName: "", email: "", phone: "", streetAddress: "", city: "", country: "", deliveryMethod: "standard", paymentMethod: "credit"})

    };

    return (
        <main className="bg-white p-4 md:p-6 lg:p-10">
            <header>
            <p className="text-gray-500 text-xs tracking-widest uppercase mb-2 mt-3">The TechNest Collection</p>
            <h1 className="text-gray-900 font-bold text-2xl md:text-3xl lg:text-4xl mb-2">The final touch</h1>
            <p className="text-gray-500 text-xs mb-8">A simple, simulated checkout. Please use demo information only.</p>
            </header>
            <div className="flex flex-col lg:flex-row gap-6">
                <form onSubmit={handleSubmit} className="flex flex-col w-full lg:flex-[3] gap-3">
                    <ContactInformation formData={formData} handleFormChanges={handleFormChanges} />
                    <ShippingAddress formData={formData} handleFormChanges={handleFormChanges} />
                    <PaymentMethod formData={formData} handleFormChanges={handleFormChanges} />
                    <button className="w-full bg-black text-white py-3 px-4 text-sm lg:text-lg rounded shadow-sm cursor-pointer hover:bg-gray-700 transition-colors flex items-center justify-center gap-2">
                        Place demo order
                        <ArrowRight size={16} />
                    </button>
                    <p className="text-xs text-gray-500 mt-2">No charges. No real payment information. This is a frontend demonstration.</p>
                </form>
                <OrderSummary cartItems={props.cartItems} discountRate={props.discountRate} showButton={false} deliveryMethod={formData.deliveryMethod} />

            </div>

        </main>
    );
};

export default Checkout;

