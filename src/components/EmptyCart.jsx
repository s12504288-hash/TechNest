import { ShoppingBag } from "lucide-react";

const EmptyCart = () => {
    return (
        <div className="flex flex-col items-center gap-3 bg-gray-50 py-15 rounded-3xl shadow-sm text-center px-6 border border-gray-200">
            <div className="bg-gray-100 w-24 h-24  flex items-center justify-center rounded-full" >
                 <ShoppingBag size={40} className="text-gray-500"/>
            </div>
           
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 font-bold">Your shopping bag is empty</h2>
            <p className="text-gray-500">Explore our collection and find something you love.</p>
            <button className="bg-black text-white py-3 px-8 mt-7 rounded-lg shadow-sm cursor-pointer hover:bg-gray-800 transition-colors">Continue Shopping</button>

        </div>
    );
};

export default EmptyCart;

