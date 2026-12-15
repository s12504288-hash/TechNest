import { Trash2 } from "lucide-react";

const CartItem = (props) => {
    const {
        id,
        name,
        image,
        specifications,
        price,
        quantity,
        onIncreaseQuantity,
        onDecreaseQuantity,
        onDeleteItem
    } = props;

    return (
        <article className="flex items-start lg:items-center gap-3 bg-gray-50 p-3 lg:p-4 mb-4 rounded-xl shadow-sm border-gray-300 border">
            <img
                src={image}
                alt={name}
                className="size-18 lg:size-24 shrink-0 bg-white rounded-lg object-contain p-2"
            />

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 flex-1 px-2 lg:px-5">
                <div className="space-y-1 lg:space-y-2">
                    <h2 className="font-semibold text-sm lg:text-lg text-gray-900">{name}</h2>

                    <p className="text-gray-500 text-xs lg:text-sm">
                        {specifications?.processor}
                        {specifications?.processor && specifications?.storage && " · "}
                        {specifications?.storage}
                    </p>

                    <p className="font-bold text-gray-900 text-sm lg:text-lg">${price.toFixed(2)}</p>
                </div>

                <div className="inline-flex self-start lg:self-center items-center bg-white rounded-lg border border-gray-300">
                    <button
                        type="button"
                        className="size-8 text-xs lg:text-lg text-gray-700 rounded cursor-pointer hover:bg-gray-200 transition-colors"
                        onClick={() => onDecreaseQuantity(id)}
                        aria-label="Decrease quantity"> - </button>

                    <span className="py-1 px-3 text-xs lg:text-lg">{quantity}</span>

                    <button
                        type="button"
                        className="size-8 text-xs lg:text-lg text-gray-700 rounded cursor-pointer hover:bg-gray-200 transition-colors"
                        onClick={() => onIncreaseQuantity(id)}
                        aria-label="Increase quantity"> + </button>
                </div>
            </div>

            <button
                type="button"
                className="self-start lg:self-center text-gray-500 hover:text-red-600 cursor-pointer transition-colors p-2"
                onClick={() => onDeleteItem(id)}
                aria-label={`Remove ${name}`}>
                <Trash2 size={18} />
            </button>
        </article>
    );
};

export default CartItem;