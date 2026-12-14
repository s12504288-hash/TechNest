import { useState } from "react";
import useCart from "../hooks/useCart";

type OrderItem = {
  key: string;
  name: string;
  quantity: number;
  price: number;
};

function Orders() {
  const { cart, removeItem, clearCart } = useCart();

  const [confirmed, setConfirmed] = useState(false);
  const [finalTotal, setFinalTotal] = useState(0);

  const prices: { [key: string]: number } = {
    "iPhone 16": 899,
    "Samsung Galaxy": 699,
    "MacBook": 999,
    "Lenovo Laptop": 599,
    "Headphones": 99,
    "Wireless Headphones": 129
  };

  const orderItems: OrderItem[] = [];

  cart.forEach(item => {
    let name = item;
    let price = prices[item] || 0;

    if (item.startsWith("API:")) {
      try {
        const product = JSON.parse(item.substring(4));

        name =
          product.name ||
          product.title ||
          product.productName ||
          "Unnamed Product";

        price = Number(product.price) || 0;
      } catch {
        name = "Unknown Product";
      }
    }

    const key = item;

    const existing = orderItems.find(
      order => order.key === key
    );

    if (existing) {
      existing.quantity++;
    } else {
      orderItems.push({
        key,
        name,
        quantity: 1,
        price
      });
    }
  });

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function confirmOrder() {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setFinalTotal(total);
    setConfirmed(true);
    clearCart();
  }

  return (
    <div className="page">

      <h1 className="text-4xl font-bold mb-4">
        My Orders
      </h1>

      <p className="text-gray-600 mb-6">
        Here you can see your orders.
      </p>

      {confirmed ? (

        <div className="bg-white p-8 rounded-xl shadow-md max-w-xl mx-auto">

          <h2 className="text-3xl font-bold text-green-600 mb-4">
            Order Confirmed! ðŸŽ‰
          </h2>

          <p>Your order has been placed successfully.</p>

          <p>Thank you for shopping with TechNest!</p>

          <h2 className="text-2xl font-bold mt-5">
            Total: ${finalTotal.toFixed(2)}
          </h2>

        </div>

      ) : (

        <div className="orders-box">

          <h2>Order Details</h2>

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {orderItems.length === 0 ? (

                <tr>
                  <td colSpan={5}>No orders yet.</td>
                </tr>

              ) : (

                orderItems.map(item => (
                  <tr key={item.key}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>Pending</td>
                    <td>
                      <button
                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                        onClick={() => removeItem(item.key)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))

              )}

            </tbody>
          </table>

          <h2 className="text-2xl font-bold mt-6">
            Total: ${total.toFixed(2)}
          </h2>

          <button
            className="bg-black text-white px-6 py-3 rounded-lg mt-4"
            onClick={confirmOrder}
            disabled={cart.length === 0}
          >
            Confirm Order
          </button>

        </div>

      )}

    </div>
  );
}

export default Orders;
