import { ArrowRight, CheckCircle, CreditCard, MapPin, Package, Truck } from "lucide-react";
import { Link, useParams } from "react-router-dom";

interface OrderItem {
    id: string | number;
    name: string;
    image: string;
    price: number;
    quantity: number;
}

interface Order {
    id: string | number;
    date: string;
    status: string;
    items: OrderItem[];
    total: number;
    discount?: number;
    shippingCost?: number;
    shippingDestination?: {
        city: string;
        country: string;
    };
    deliveryMethod?: string;
    paymentMethod?: string;
}

interface OrderConfirmationProps {
    orders: Order[];
}

const money = (amount: number) => `$${amount.toFixed(2)}`;
const primaryButton = "inline-flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800";
const secondaryButton = "inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100";

const OrderConfirmation = ({ orders }: OrderConfirmationProps) => {
    const { orderId } = useParams();
    const order = orders.find(item => String(item.id) === orderId);

    if (!order) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-white px-4 py-12 text-center text-gray-900">
                <Package size={56} className="text-gray-400" strokeWidth={1.5} />
                <h1 className="text-2xl font-bold md:text-3xl">Order not found</h1>
                <p className="max-w-md text-sm text-gray-500 md:text-base">This order is not available in your current account on this device.</p>
                <Link to="/all-products" className={primaryButton}>Continue shopping <ArrowRight size={16} /></Link>
            </main>
        );
    }

    const subtotal = order.items.reduce((total, item) => total + item.price * item.quantity, 0);
    const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
    const hasBreakdown = typeof order.shippingCost === "number" && typeof order.discount === "number";
    const paymentLabel = order.paymentMethod === "cash" ? "Cash on delivery (demo)" : order.paymentMethod === "credit" ? "Credit / debit card (demo)" : "Not recorded";
    const deliveryLabel = order.deliveryMethod === "express" ? "Express delivery" : order.deliveryMethod === "standard" ? "Standard delivery" : "Not recorded";

    return (
        <main className="min-h-[70vh] bg-white px-4 py-8 text-gray-900 md:px-8 md:py-12 lg:px-10">
            <div className="mx-auto max-w-5xl">
                <section className="rounded-3xl bg-[#F5F5F7] px-5 py-10 text-center md:py-14">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700 md:h-20 md:w-20">
                        <CheckCircle size={42} strokeWidth={1.6} />
                    </div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Order confirmation</p>
                    <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Thank you for your order!</h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 md:text-base">Your demo order has been placed successfully. No payment has been processed and no shipment will be made.</p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
                        <span className="break-all rounded-full border border-gray-200 bg-white px-4 py-2 font-semibold">Order #{order.id}</span>
                        <span className="rounded-full bg-amber-50 px-4 py-2 font-medium text-amber-800">{order.status}</span>
                    </div>
                    <p className="mt-3 text-xs text-gray-500">Placed on {order.date}</p>
                </section>

                <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
                    <section className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 md:p-7">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-xl font-bold md:text-2xl">Order summary</h2>
                            <span className="text-sm text-gray-500">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {order.items.map(item => (
                                <article key={item.id} className="flex items-center gap-3 py-4 sm:gap-4">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2 sm:h-20 sm:w-20">
                                        <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words text-sm font-semibold sm:text-base">{item.name}</h3>
                                        <p className="mt-1 text-xs text-gray-500 sm:text-sm">Qty: {item.quantity} × {money(item.price)}</p>
                                        <p className="mt-1 text-sm font-semibold sm:hidden">{money(item.price * item.quantity)}</p>
                                    </div>
                                    <span className="hidden shrink-0 text-sm font-semibold sm:block">{money(item.price * item.quantity)}</span>
                                </article>
                            ))}
                        </div>
                        <div className="mt-4 space-y-3 border-t border-gray-200 pt-5 text-sm">
                            <div className="flex justify-between gap-3 text-gray-600"><span>Subtotal</span><span>{money(subtotal)}</span></div>
                            {hasBreakdown && (
                                <>
                                    <div className="flex justify-between gap-3 text-gray-600"><span>Shipping</span><span>{order.shippingCost === 0 ? "Free" : money(order.shippingCost ?? 0)}</span></div>
                                    <div className="flex justify-between gap-3 text-gray-600"><span>Discount</span><span>-{money(order.discount ?? 0)}</span></div>
                                </>
                            )}
                            {!hasBreakdown && <p className="text-xs text-gray-500">Shipping and discount details were not recorded for this order.</p>}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-4 text-lg font-bold"><span>Total <span className="text-xs font-normal text-gray-500">USD</span></span><span>{money(order.total)}</span></div>
                        </div>
                    </section>

                    <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                            <MapPin size={24} strokeWidth={1.6} />
                            <h2 className="mt-3 font-semibold">Shipping destination</h2>
                            <p className="mt-2 break-words text-sm text-gray-600">{order.shippingDestination ? `${order.shippingDestination.city}, ${order.shippingDestination.country}` : "Not recorded"}</p>
                        </section>
                        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                            <Truck size={24} strokeWidth={1.6} />
                            <h2 className="mt-3 font-semibold">Delivery method</h2>
                            <p className="mt-2 text-sm text-gray-600">{deliveryLabel}</p>
                        </section>
                        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:col-span-2 lg:col-span-1">
                            <CreditCard size={24} strokeWidth={1.6} />
                            <h2 className="mt-3 font-semibold">Payment method</h2>
                            <p className="mt-2 text-sm text-gray-600">{paymentLabel}</p>
                            <p className="mt-2 text-xs text-gray-500">No real charges were made.</p>
                        </section>
                    </div>
                </div>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link to="/all-products" className={primaryButton}>Continue shopping <ArrowRight size={16} /></Link>
                    <Link to="/my-account" state={{ section: "My Orders" }} className={secondaryButton}>View my orders</Link>
                </div>
                <p className="mt-5 text-center text-xs leading-relaxed text-gray-500">Demo orders are stored on this browser only. Use sample information.</p>
            </div>
        </main>
    );
};

export default OrderConfirmation;
