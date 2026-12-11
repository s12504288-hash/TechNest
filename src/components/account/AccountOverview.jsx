import { UserRound } from "lucide-react"
const AccountOverview = (props) => {
    return (
        <div className="bg-gray-50 p-5 flex flex-col gap-3 rounded-xl border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold">Overview</h2>
            <p className="text-sm md:text-lg text-gray-500">Manage your profile, revisit your favorites, and keep track of your next upgrade.</p>
            <div className="bg-white flex gap-3 items-center p-3 rounded-xl">
                <div className="bg-gray-100 w-12 h-12 md:w-20 md:h-20 shrink-0 flex items-center justify-center rounded-full">
                    <UserRound size={60}></UserRound>
                </div>
                <div className="flex flex-col gap-3">
                    <h2 className="text-lg md:text-xl font-bold">{props.user.name}</h2>
                    <p className="text-gray-500 text-sm md:text-lg">{props.user.email}</p>
                </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-3 mt-4">
                <button className="bg-black text-white py-3 px-8 w-full text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">Discover products</button>
                <button className="bg-white text-black py-3 px-8 w-full text-sm md:text-lg rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">Login / Sign Up</button>
            </div>
        </div>
    );
}
export default AccountOverview;