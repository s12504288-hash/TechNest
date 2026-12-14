const navLinks = [
  ["/", "Home"],
  ["/order-confirmation.html", "Orders"],
  ["/categories.html", "Categories"],
  ["/order-confirmation.html", "Order Confirmation"],
  ["/about-contact.html", "About Us"],
];

const tablets = [
  [
    "Apple iPad Pro",
    "$899",
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
    "Powerful performance and stunning display.",
  ],
  [
    "Samsung Galaxy Tab",
    "$699",
    "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500",
    "Perfect for work, study and entertainment.",
  ],
  [
    "Microsoft Surface",
    "$999",
    "https://images.unsplash.com/photo-1589739900243-4b52cd9dd8df?w=500",
    "Productivity and portability in one device.",
  ],
  [
    "Lenovo Tablet",
    "$399",
    "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=500",
    "Enjoy your favorite content anywhere.",
  ],
];
export default function Categories() {
  return (
    <div className="categories-page">
      <nav className="navbar">
        <h2 className="logo">Tech<span>Nest.</span></h2>
        <div className="nav-links">
          {navLinks.map(([href, text], i) => <a key={i} href={href}>{text}</a>)}
        </div>
      </nav>

      <section className="categories-hero">
        <p>EXPLORE OUR COLLECTION</p>
        <h1>Tablets Collection</h1>
        <p>Discover modern tablets designed for work, study and entertainment.</p>
      </section>

      <section className="tablet-section">
        <h2>Our Tablets</h2>
        <p className="section-description">Find the perfect tablet for your needs.</p>
        <div className="tablet-grid">
          {tablets.map(([name, price, image, description]) => (
            <div className="tablet-card" key={name}>
              <img src={image} alt={name} />
              <div className="tablet-info">
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="tablet-bottom">
                  <strong>{price}</strong>
                  <button>View Details</button>
                </div>
              </div>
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
