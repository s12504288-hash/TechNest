import { Trash2 } from "lucide-react";
const CartItem = (props) => {

    return (
        <div className="flex items-start lg:items-center gap-3 bg-gray-50 p-3 lg:p-4 mb-4 rounded-xl shadow-sm border-gray-300 border">
            <div className="size-18 lg:size-24 shrink-0 bg-white rounded-lg flex items-center justify-center">
                <img src={props.image} alt={props.name} className="w-full h-full object-contain p-2" />
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 flex-1 px-2 lg:px-5">
                <div className="space-y-1 lg:space-y-2">
                    <div className="font-semibold text-sm lg:text-lg text-gray-900">{props.name}</div>
                    <div className="text-gray-500 text-xs lg:text-sm"> {props.specifications?.processor} {props.specifications?.processor && props.specifications?.storage && " · "} {props.specifications?.storage}</div>
                    <div className="font-bold text-gray-900 text-sm lg:text-lg">${props.price.toFixed(2)}</div>
                </div>
                <div className="inline-flex self-start lg:self-center items-center bg-white rounded-lg border border-gray-300 ">
                    <button className="size-8 text-xs lg:text-lg text-gray-700 rounded cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => props.onDecreaseQuantity(props.id)}>-</button>
                    <span className="py-1 px-3 text-xs lg:text-lg">{props.quantity}</span>
                    <button className="size-8 text-xs lg:text-lg text-gray-700 rounded cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => props.onIncreaseQuantity(props.id)}>+</button>
                </div>
            </div>

            <button className="self-start lg:self-center text-gray-500 hover:text-red-600 cursor-pointer transition-colors p-2" onClick={() => props.onDeleteItem(props.id)}>
                <Trash2 size={18} />
            </button>


        </div>
    )
}

export default CartItem;