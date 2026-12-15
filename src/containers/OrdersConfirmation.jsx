﻿import { useParams, Link } from "react-router-dom";

function OrderConfirmation({ orders = [] }) {
  const { orderId } = useParams();

  const order = orders.find(
    (o) => String(o.id) === String(orderId)
  );

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-red-600">
          Order Not Found
        </h1>

        <Link to="/" className="mt-4 text-blue-600">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-lg w-full text-center">

        <div className="text-green-500 text-6xl mb-4">
          ✓
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Order Confirmed!
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for shopping with TechNest.
          Your order has been placed successfully.
        </p>

        <div className="bg-gray-100 rounded-lg p-4 text-left space-y-2">
          <p>
            <strong>Order ID:</strong> {orderId}
          </p>

          {order.total !== undefined && (
            <p>
              <strong>Total:</strong> ${order.total}
            </p>
          )}

          {order.status && (
            <p>
              <strong>Status:</strong> {order.status}
            </p>
          )}
        </div>

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}

export default OrderConfirmation;