import { useState } from "react";
import { X, Search, SearchX } from "lucide-react"
const ProductSelector = (props) => {

    const availableProducts = props.products.filter(product => (props.compareItems.length === 0 || product.category === props.compareItems[0].category) && !props.compareItems.find(item => item.id === product.id))

    const [search, setSearch] = useState("");

    const filteredProducts = availableProducts.filter(product => (product.name.toLowerCase().includes(search.toLowerCase())))

    const ShowProducts = () => {
        return (
            <div className="max-h-80 overflow-y-auto">
                {
                    filteredProducts.map(product => (
                        <div key={product.id} className="flex items-center gap-4 py-4 border-b last:border-b-0 border-gray-200">
                            <img src={product.image} alt={product.name} className="size-18 object-contain shrink-0 rounded-lg" />
                            <div className="flex flex-1 flex-col gap-1">
                                <h2 className="text-sm font-bold">{product.name}</h2>
                                <p className="text-xs text-gray-500">{product.category}</p>
                                <h3 className="text-sm font-bold">${product.price.toFixed(2)}</h3>
                            </div>
                            <button onClick={() => handleAddProduct(product)} className="bg-[#1D1D1F] text-white text-sm font-medium py-2 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-700 transition-colors shrink-0">Add +</button>
                        </div>
                    ))
                }
            </div>
        );
    }

    const EmptySearch = () => {
        return (
            <div className="flex flex-col items-center gap-3 py-10">
                <div className="size-20 rounded-full bg-gray-100 flex items-center justify-center"><SearchX size={40} className="text-gray-400"></SearchX></div>
                <h2 className="text-lg font-bold text-gray-900">No products found</h2>
                <p className="text-sm text-gray-500">Try a different search</p>
            </div>
        );
    }

    const handleAddProduct = (product) => {

        props.addToCompare(product);
        if (props.compareItems.length === 2)
            props.onClose()
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl flex flex-col gap-3 w-full p-6 max-w-lg ">
                <div className="flex justify-between items-center">
                    <h2 className="font-bold text-xl ">Add a product</h2>
                    <button onClick={props.onClose} className="p-2 rounded-full hover:bg-gray-100 cursor-pointer transition-colors">
                        <X size={20} className="text-gray-500 hover:text-red-500"></X>
                    </button>
                </div>

                <p className="text-gray-500 text-xs">Select a product to add to your comparison.</p>
                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-gray-500">
                    <Search size={18} className="text-gray-500"></Search>
                    <input placeholder="Search products..." type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="outline-none text-sm w-full" />
                </div>
                {filteredProducts.length === 0 ? <EmptySearch /> : <ShowProducts />}
            </div>
        </div>
    );
};

export default ProductSelector;