import { SearchX } from "lucide-react";

const EmptySearch = () => {
    return (
        <div className="flex flex-col items-center gap-3 py-10">
            <div className="size-20 rounded-full bg-gray-100 flex items-center justify-center">
                <SearchX size={40} className="text-gray-400" />
            </div>

            <h2 className="text-lg font-bold text-gray-900">No products found</h2>
            <p className="text-sm text-gray-500">Try a different search</p>
        </div>
    );
};

export default EmptySearch;