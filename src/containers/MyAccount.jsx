import { useState } from "react";
import AccountSidebar from "../components/account/AccountSidebar";
import AccountOverview from "../components/account/AccountOverview";
import PersonalDetails from "../components/account/PersonalDetails";
import MyOrders from "../components/account/MyOrders";
import SavedAddresses from "../components/account/SavedAddresses";
import { useLocation } from "react-router-dom";

const MyAccount = (props) => {

    const user = {
        name: props.user.displayName || "TechNest User",
        email: props.user.email || ""
    };

    const location = useLocation();

const [activeSection, setActiveSection] = useState(
    location.state?.section === "My Orders"
        ? "My Orders"
        : "Overview"
);

    return (
        <main className="bg-white p-4 md:p-6 lg:p-10">

            <header>
                <p className="text-gray-500 text-xs tracking-widest uppercase mb-2 mt-3">The TechNest Collection</p>

                <h1 className="text-gray-900 font-bold text-2xl md:text-3xl lg:text-4xl mb-2">Welcome, {user.name}</h1>

                <p className="text-gray-500 text-xs mb-8">Your TechNest. Everything you need, all in one place.</p>
            </header>

            <div className="flex flex-col md:flex-row gap-6 w-full items-start">

                <AccountSidebar
                    activeSection={activeSection}
                    setActiveSection={setActiveSection}
                    onLogout={props.onLogout} />

                <div className="flex-[2] w-full">

                    {activeSection === "Overview" && (
                        <AccountOverview
                            user={user}
                            setActiveSection={setActiveSection} />
                    )}

                    {activeSection === "Personal Details" && (
                        <PersonalDetails
                            user={user}
                            onUpdateName={props.onUpdateName} />
                    )}

                    {activeSection === "My Orders" && (
                        <MyOrders orders={props.orders} />
                    )}

                    {activeSection === "Saved Addresses" && (
                        <SavedAddresses
                            addresses={props.addresses}
                            addAddress={props.addAddress}
                            deleteAddress={props.deleteAddress}
                            modifyAddress={props.modifyAddress} />
                    )}

                </div>

            </div>

        </main>
    );
};

export default MyAccount;