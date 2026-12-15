import { Package } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EmptyState = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-white p-5 flex flex-col items-center gap-5 rounded-xl border border-gray-100 text-center">
            <Package size={60} className="text-gray-400" />
            <h3 className="text-2xl md:text-3xl">No orders yet</h3>
            <p className="text-sm md:text-lg text-gray-500">Your orders will appear here once you make a purchase.</p>

            <button
                onClick={() => navigate("/all-products")}
                className="bg-black text-white py-3 px-8 w-full text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">
                Start shopping
            </button>
        </div>
    );
};

const OrderCard = ({ order }) => {
    const itemsCount = order.items.reduce((total, item) => total + item.quantity, 0);

    return (
        <article className="bg-white p-5 flex flex-col gap-5 rounded-xl border border-gray-100">
            <div className="flex gap-3 items-center">
                <div className="bg-gray-100 rounded-lg p-3">
                    <Package size={24} className="text-gray-700" />
                </div>

                <div className="flex flex-col">
                    <h3 className="text-lg md:text-xl">Order #{order.id}</h3>
                    <p className="text-sm md:text-lg text-gray-500">{order.date}</p>
                </div>

                <p className="ml-auto bg-amber-50 text-amber-700 rounded-full px-3 py-1 text-sm">{order.status}</p>
            </div>

            <hr className="border-t border-gray-200" />

            <div className="flex justify-between">
                <div>
                    <p className="text-sm md:text-lg text-gray-500 font-semibold">Items</p>
                    <p className="text-lg md:text-xl">{itemsCount} {itemsCount === 1 ? "item" : "items"}</p>
                </div>

                <div className="text-right">
                    <p className="text-sm md:text-lg text-gray-500 font-semibold">Total</p>
                    <p className="text-lg md:text-xl">${order.total.toFixed(2)}</p>
                </div>
            </div>
        </article>
    );
};

const MyOrders = (props) => {
    return (
        <section className="bg-gray-50 p-5 flex flex-col gap-3 rounded-xl border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold">My Orders</h2>
            <p className="text-sm md:text-lg text-gray-500">Track and manage your recent orders.</p>

            {props.orders.length === 0 ? (
                <EmptyState />
            ) : (
                props.orders.map(order => (
                    <OrderCard key={order.id} order={order} />
                ))
            )}
        </section>
    );
};

export default MyOrders;