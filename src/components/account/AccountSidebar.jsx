import { useNavigate } from "react-router-dom";

const AccountSidebar = (props) => {
    const navigate = useNavigate();
    const sections = ["Overview", "Personal Details", "My Orders", "Saved Addresses"];

    return (
        <aside className="flex flex-col gap-2 md:gap-3 bg-gray-50 border border-gray-200 p-3 md:p-5 rounded-xl w-full md:flex-1">
            {sections.map(section => (
                <button
                    key={section}
                    onClick={() => props.setActiveSection(section)}
                    className={`py-2 md:py-3 px-4 md:px-8 text-sm md:text-base rounded-lg cursor-pointer transition-colors ${props.activeSection === section
                            ? "bg-black text-white"
                            : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-100"
                        }`}>
                    {section}
                </button>
            ))}

            <button
                onClick={() => navigate("/wishlist")}
                className="py-2 md:py-3 px-4 md:px-8 text-sm md:text-base rounded-lg bg-white text-gray-900 border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer">
                My Wishlist
            </button>

            <button className="py-2 md:py-3 px-4 md:px-8 text-sm md:text-base rounded-lg bg-white text-gray-900 border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer">
                Logout
            </button>
        </aside>
    );
};

export default AccountSidebar;