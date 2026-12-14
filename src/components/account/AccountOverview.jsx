import { UserRound } from "lucide-react";
import { Link } from "react-router-dom";

const AccountOverview = (props) => {

    return (
        <div className="bg-gray-50 p-5 flex flex-col gap-3 rounded-xl border border-gray-200">

            <h2 className="text-2xl md:text-3xl font-bold">
                Overview
            </h2>

            <p className="text-sm md:text-lg text-gray-500">
                Manage your profile, revisit your favorites, and keep track of your next upgrade.
            </p>

            <div className="bg-white flex gap-3 items-center p-3 rounded-xl">

                <div className="bg-gray-100 w-12 h-12 md:w-20 md:h-20 shrink-0 flex items-center justify-center rounded-full">
                    <UserRound className="size-8 md:size-14" />
                </div>

                <div className="flex flex-col gap-3">

                    <h2 className="text-lg md:text-xl font-bold">
                        {props.user.name}
                    </h2>

                    <p className="text-gray-500 text-sm md:text-lg break-all">
                        {props.user.email}
                    </p>

                </div>

            </div>

            <div className="flex flex-col lg:flex-row gap-3 mt-4">

                <Link
                    to="/all-products"
                    className="bg-black text-white py-3 px-8 w-full text-center text-sm md:text-lg rounded-lg hover:bg-gray-800 transition-colors"
                >
                    Discover products
                </Link>

                <button
                    type="button"
                    onClick={() => props.setActiveSection("Personal Details")}
                    className="bg-white text-black py-3 px-8 w-full text-sm md:text-lg rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
                >
                    Edit Profile
                </button>

            </div>

        </div>
    );
};

export default AccountOverview;