import { X, Search } from "lucide-react";

import useSearch from "../../hooks/useSearch";
import EmptySearch from "../shared/EmptySearch";
import SearchResults from "../shared/SearchResults";

const ProductSelector = (props) => {
    const availableProducts = props.products.filter(product =>
        (props.compareItems.length === 0 ||
            product.category === props.compareItems[0].category) &&
        !props.compareItems.find(item => item.id === product.id)
    );

    const { search, setSearch, filteredProducts } = useSearch(availableProducts);

    const handleAddProduct = (product) => {
        props.addToCompare(product);

        if (props.compareItems.length === 2) {
            props.onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4">
            <div className="bg-white rounded-2xl shadow-xl flex flex-col gap-3 w-full p-6 max-w-lg">
                <div className="flex justify-between items-center">
                    <h2 className="font-bold text-xl">Add a product</h2>

                    <button
                        onClick={props.onClose}
                        aria-label="Close product selector"
                        className="p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors"
                    >
                        <X size={20} className="text-gray-500 hover:text-red-500" />
                    </button>
                </div>

                <p className="text-gray-500 text-xs">Select a product to add to your comparison.</p>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-gray-500">
                    <Search size={18} className="text-gray-500" />

                    <input
                        type="text"
                        placeholder="Search products..."
                        aria-label="Search products"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="outline-none text-sm w-full"
                    />
                </div>

                {filteredProducts.length === 0 ? (
                    <EmptySearch />
                ) : (
                    <SearchResults
                        products={filteredProducts}
                        showAddButton={true}
                        onAddProduct={handleAddProduct}
                    />
                )}
            </div>
        </div>
    );
};

export default ProductSelector;