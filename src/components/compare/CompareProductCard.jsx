import { X, ShoppingCart } from "lucide-react";

const CompareProductCard = (props) => {
    return (
        <article className="flex flex-col gap-2 md:gap-4 items-center size-full p-3 md:p-5">
            <button
                onClick={() => props.removeFromCompare(props.product.id)}
                className="self-end text-gray-500 hover:text-red-600 cursor-pointer"
                aria-label="Remove from comparison">
                <X size={18} />
            </button>

            <img
                src={props.product.image}
                alt={props.product.name}
                className="w-full h-28 md:h-48 object-contain" />

            <h3 className="text-lg font-semibold text-gray-900">{props.product.name}</h3>
            <p className="text-gray-500 text-sm">{props.product.brand} · {props.product.category}</p>
            <p className="text-lg md:text-xl font-bold">${props.product.price.toFixed(2)}</p>

            <button
                onClick={() => props.addToCart(props.product)}
                className="w-full max-w-48 bg-[#1D1D1F] text-white text-sm font-medium py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-700 transition-colors">
                Add to Cart <ShoppingCart size={18} />
            </button>
        </article>
    );
};

export default CompareProductCard;