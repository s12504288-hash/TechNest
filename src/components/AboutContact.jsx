function AboutContact() {
  return (
    <div className="about-page">

      <nav className="navbar">
        <h2 className="logo">Tech<span>Nest.</span></h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/categories.html">Categories</a>
          <a href="/order-confirmation.html">Orders</a>
          <a href="/about-contact.html">About Us</a>
        </div>

        <a href="/cart.html" className="cart">ðŸ›’ Cart</a>
      </nav>

      <section className="about-hero">
        <p>GET TO KNOW US</p>
        <h1>About Tech Nest</h1>
        <p>Your Technology, Our Passion.</p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            Tech Nest is an online electronics store
            dedicated to providing modern technology
            products with quality and excellent service.
          </p>
          <p>
            Our goal is to make technology accessible
            and help customers find the perfect devices
            for their everyday needs.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
            alt="Technology workspace"
          />
        </div>
      </section>

      <section className="contact-section">
        <h2>Contact Us</h2>
        <p>We would love to hear from you!</p>

        <div className="contact-container">

          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p>ðŸ“§ Email: support@technest.com</p>
            <p>ðŸ“ž Phone: +970 599 000 000</p>
            <p>ðŸ“ Location: Palestine</p>
          </div>

          <form className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Your message has been received!");
              e.target.reset();
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>

        </div>
      </section>

      <footer className="footer">
        <h2>Tech<span>Nest.</span></h2>
        <p>Your Technology, Our Passion.</p>
        <p>Â© 2026 Tech Nest. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default AboutContact;
