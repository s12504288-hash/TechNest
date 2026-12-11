
import { X, ShoppingCart } from "lucide-react";
const CompareProductCard = (props) => {
    return (
        <div className="flex flex-col gap-2 md:gap-4 items-center size-full p-3 md:p-5">
            <button onClick={() => props.removeFromCompare(props.product.id)} className="self-end text-gray-500 hover:text-red-600 cursor-pointer"> <X size={18} /></button>
            <div className="w-full h-28 md:h-48 flex items-center justify-center">
                <img src={props.product.image} alt={props.product.name} className="h-28 md:h-48 object-contain" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900"> {props.product.name} </h3>
            <p className="text-gray-500 text-sm">{props.product.brand} · {props.product.category}</p>
            <h2 className="text-lg md:text-xl font-bold ">${props.product.price.toFixed(2)}</h2>
            <button onClick={() => props.addToCart(props.product)} className="w-full max-w-48 bg-[#1D1D1F] text-white text-sm font-medium py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-700 transition-colors">Add to Cart <ShoppingCart size={18} /></button>

        </div>

    );
}
export default CompareProductCard;