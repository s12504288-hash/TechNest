const navLinks = [
  ["/", "Home"],
  ["/order-confirmation.html", "Orders"],
  ["/categories.html", "Categories"],
  ["/about-contact.html", "About Us"],
];

const categories = [
  ["ðŸ“±", "Smartphones", "Latest mobile phones"],
  ["ðŸ’»", "Laptops", "Powerful computers"],
  ["ðŸ“²", "Tablets", "Technology on the go"],
];

const features = [
  ["Fast Delivery", "Get your orders delivered quickly."],
  ["Quality Products", "Shop trusted and high-quality electronics."],
  ["Customer Support", "We are always here to help you."],
  ["Secure Payment", "Enjoy safe and easy payment options."],
];

const products = [
  ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500", "iPhone", "iPhone 16 Pro", "$999"],
  ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", "Samsung", "Samsung Galaxy", "$799"],
  ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", "MacBook", "MacBook Pro", "$1299"],
  ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500", "Laptop", "Gaming Laptop", "$1199"],
];

export default function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <h2 className="logo">Tech<span>Nest.</span></h2>
        <div className="nav-links">
          {navLinks.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
        </div>
        <a href="/cart.html" className="cart"> Cart</a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="small-title">WELCOME TO TECH NEST</p>
          <h1>Discover The Future<span> Of Technology</span></h1>
          <p className="description">
            Explore the latest smartphones, laptops and electronics. Find the perfect technology for your everyday life.
          </p>
          <a href="/products.html" className="shop-btn">Shop Now â†’</a>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
            alt="Modern technology"
          />
        </div>
      </section>

      <section className="categories">
        <h2>Shop By Category</h2>
        <p>Explore our popular categories</p>
        <div className="category-container">
          {categories.map(([icon, title, desc]) => (
            <div key={title} className="category-card">
              <div>{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="offers">
        <div className="offer-content">
          <p>LIMITED TIME OFFER</p>
          <h2>Big Deals, Better Prices!</h2>
          <h3>Get up to 30% OFF</h3>
          <p>Discover amazing deals on selected electronics.</p>
          <a href="/offers.html">Explore Offers â†’</a>
        </div>
        <div className="offer-icon"> </div>
      </section>

      <section className="why-us">
        <h2>Why Choose Tech Nest?</h2>
        <p>We make your shopping experience better.</p>
        <div className="features">
          {features.map(([title, desc]) => (
            <div key={title} className="feature-card">
              <div> </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="products">
        <h2>Featured Products</h2>
        <p>Discover our best-selling products</p>
        <div className="product-container">
          {products.map(([src, alt, name, price]) => (
            <div key={name} className="product-card">
              <img src={src} alt={alt} />
              <h3>{name}</h3>
              <p>{price}</p>
              <button>View Details</button>
            </div>
          ))}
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
