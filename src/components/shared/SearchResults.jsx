const SearchResults = (props) => {
    return (
        <div className="max-h-80 overflow-y-auto">
            {
                props.products.map(product => (
                    <div key={product.id} className="flex items-center gap-4 py-4 border-b last:border-b-0 border-gray-200">
                        <img src={product.image} alt={product.name} className="size-18 object-contain shrink-0 rounded-lg" />
                        <div className="flex flex-1 flex-col gap-1">
                            <h2 className="text-sm font-bold">
                                {product.name}
                            </h2>
                            <p className="text-xs text-gray-500">
                                {product.category}
                            </p>
                            <h3 className="text-sm font-bold">
                                ${product.price.toFixed(2)}
                            </h3>
                        </div>

                        {props.showAddButton && (
                            <button
                                onClick={() => props.onAddProduct(product)} className="bg-[#1D1D1F] text-white text-sm font-medium py-2 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-700 transition-colors shrink-0">
                                Add +
                            </button>
                        )}
                    </div>
                ))
            }
        </div>
    );
}
export default SearchResults;