function OrderConfirmation() {
  return (
    <div className="confirmation-page">
      <nav className="navbar">
        <h2 className="logo">Tech<span>Nest.</span></h2>
        <a href="/" className="cart">Home</a>
      </nav>

      <section className="confirmation-content">
        <div className="success-icon">âœ“</div>

        <h1>Order Confirmed!</h1>

        <p className="confirmation-message">
          Thank you for your purchase!
          Your order has been successfully placed.
        </p>

        <div className="order-box">
          <h2>Order Details</h2>
          <p><strong>Order Number:</strong> #TN20261128</p>
          <p><strong>Order Status:</strong> Confirmed</p>
          <p><strong>Payment:</strong> Successful</p>
          <p><strong>Total:</strong> $899</p>
        </div>

        <a href="/" className="continue-shopping">
          Continue Shopping
        </a>
      </section>

      <footer className="footer">
        <h2>Tech<span>Nest.</span></h2>
        <p>Your Technology, Our Passion.</p>
        <p>Â© 2026 Tech Nest. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default OrderConfirmation;
