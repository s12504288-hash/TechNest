import { useNavigate } from "react-router-dom";

type Product = {
  id: string;
  name: string;
  image: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
};

type Props = {
  products: Product[];
  addToCart: (product: Product) => void;
};

function Categories({ products, addToCart }: Props) {
  const navigate = useNavigate();

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="categories-page">

      <section className="categories-header">
        <p>EXPLORE TECHNEST</p>
        <h1>Our Categories</h1>
        <p>Discover the technology you are looking for.</p>
      </section>

      <section className="categories-list">
        <h2>Shop By Category</h2>

        <div className="category-buttons">
        {categories.map(category => (
        <button
        key={category}
        onClick={() =>
        document.getElementById(category)?.scrollIntoView({
        behavior: "smooth"
        })
        }
          >
        {category}
          </button>
        ))}

        </div>
      </section>

      {categories.map(category => (
        <section className="category-products" id={category} key={category}>
         <h2>{category}</h2>

        <div className="category-product-grid">
        {products
        .filter(product => product.category === category)
        .map(product => (
        <div className="category-product" key={product.id}>
        <img src={product.image} alt={product.name} />

        <h3>{product.name}</h3>
        <p>{product.brand}</p>
        <strong>${product.price}</strong>

         <button onClick={() => addToCart(product)}>
         Add to Cart
                  </button>
                </div>
              ))}
          </div>
        </section>
      ))}
<div className="flex gap-4 justify-center mt-6">

  <button className="back-home" onClick={() => navigate("/")}>
    Back to Home
  </button>

  <button
    className="bg-blue-700 text-white px-6 py-3 rounded-lg"
    onClick={() => navigate("/orders")}
  >
    View Orders
  </button>

</div>

    </div>
  );
}

export default Categories;
