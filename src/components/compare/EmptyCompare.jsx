import { Columns3, Plus } from "lucide-react";

const EmptyCompare = (props) => {
    return (
        <section className="flex flex-col items-center gap-3 bg-gray-50 py-15 rounded-3xl shadow-sm text-center px-6 border border-gray-200">
            <div className="bg-gray-100 size-24 flex items-center justify-center rounded-full">
                <Columns3 size={40} className="text-gray-500" />
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Nothing to compare yet</h2>
            <p className="text-gray-500">Select up to three products from the same category to see how they compare.</p>

            <button
                onClick={props.onAdd}
                className="flex items-center justify-center gap-2 bg-black text-white py-3 px-8 mt-7 rounded-lg shadow-sm cursor-pointer hover:bg-gray-800 transition-colors">
                Add products <Plus size={18} />
            </button>
        </section>
    );
};

export default EmptyCompare;