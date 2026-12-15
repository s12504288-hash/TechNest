import { useState } from "react";

import EmptyCompare from "../components/compare/EmptyCompare";
import CompareTable from "../components/compare/CompareTable";
import ProductSelector from "../components/compare/ProductSelector";

const CompareProducts = (props) => {
    const [showSelector, setShowSelector] = useState(false);

    const compareCount = props.compareItems.length;

    return (
        <main className="p-4 md:p-6 lg:p-10">
            <header>
                <p className="text-gray-500 text-xs tracking-widest uppercase mb-2 mt-3">The TechNest Collection</p>
                <h1 className="text-gray-900 font-bold text-2xl md:text-3xl lg:text-4xl mb-2">A closer look. Side by side.</h1>
                <p className="text-gray-500 text-xs mb-8">Compare your favorite Apple products and find the perfect fit for you.</p>
            </header>

            <div className="flex justify-between items-center gap-2 mb-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-gray-900 text-xl font-bold">Compare products</h2>
                    <p className="text-gray-500 text-sm">{compareCount} of 3 products selected</p>
                </div>

                {compareCount > 0 && compareCount < 3 && (
                    <button
                        onClick={() => setShowSelector(true)}
                        className="bg-[#1D1D1F] text-white text-sm font-medium py-3 px-5 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-700 transition-colors">
                        Add Product +
                    </button>
                )}
            </div>

            <hr className="border-gray-300 mb-6" />

            {compareCount > 0 ? (
                <CompareTable
                    compareItems={props.compareItems}
                    removeFromCompare={props.removeFromCompare}
                    addToCart={props.addToCart}/>
            ) : (
                <EmptyCompare onAdd={() => setShowSelector(true)} />
            )}

            {showSelector && (
                <ProductSelector
                    products={props.products}
                    compareItems={props.compareItems}
                    addToCompare={props.addToCompare}
                    onClose={() => setShowSelector(false)}/>
            )}
        </main>
    );
};

export default CompareProducts;