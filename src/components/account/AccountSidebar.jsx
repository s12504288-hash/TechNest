import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const AccountSidebar = (props) => {

    const sections = [
        "Overview",
        "Personal Details",
        "My Orders",
        "Saved Addresses"
    ];

    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {

        setLoggingOut(true);

        try {

            await props.onLogout();

            toast.success("Logged out successfully");

        } catch {

            toast.error("Unable to log out. Please try again.");
            setLoggingOut(false);

        }
    };

    return (
        <aside className="flex flex-col gap-2 md:gap-3 bg-gray-50 border border-gray-200 p-3 md:p-5 rounded-xl w-full md:flex-1">

            {sections.map(section => (
                <button
                    key={section}
                    type="button"
                    onClick={() => props.setActiveSection(section)}
                    className={`py-2 md:py-3 px-4 md:px-8 text-sm md:text-base rounded-lg cursor-pointer transition-colors ${
                        props.activeSection === section
                            ? "bg-black text-white"
                            : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-100"
                    }`}
                >
                    {section}
                </button>
            ))}

            <Link
                to="/wishlist"
                className="py-2 md:py-3 px-4 md:px-8 text-sm md:text-base text-center rounded-lg bg-white text-gray-900 border border-gray-200 hover:bg-gray-100 transition-colors"
            >
                My Wishlist
            </Link>

            <button
                type="button"
                disabled={loggingOut}
                onClick={handleLogout}
                className="py-2 md:py-3 px-4 md:px-8 text-sm md:text-base rounded-lg bg-white text-gray-900 border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50"
            >
                {loggingOut ? "Logging out..." : "Logout"}
            </button>

        </aside>
    );
};

export default AccountSidebar;