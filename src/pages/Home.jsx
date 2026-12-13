import { Link } from "react-router-dom";
import "../styles/Home.css";
import SEO from "../components/SEO";

const products = [
  {
    id: 1,
    name: "Premium Laptop",
    price: "₹55,000",
    image: "💻",
    category: "Computers"
  },
  {
    id: 2,
    name: "Smartphone",
    price: "₹25,000",
    image: "📱",
    category: "Mobiles"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: "₹3,000",
    image: "🎧",
    category: "Accessories"
  }
];

function Home() {
  return (
    <div className="home">
      {/* SEO Metadata */}
      <SEO
        title="Electronics Store in India | TechStore"
        description="Explore laptops, smartphones and accessories at TechStore. Discover quality electronics at affordable prices."
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span>WELCOME TO TECHSTORE</span>
          <h1>Technology That Makes Life Better</h1>
          <p>
            Discover the latest electronics and smart devices
            at affordable prices.
          </p>
          <Link to="/products" className="shop-button">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          💻
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <h2>Shop By Category</h2>

        <div className="category-list">
          <div className="category-card">💻 <h3>Laptops</h3></div>
          <div className="category-card">📱 <h3>Mobiles</h3></div>
          <div className="category-card">🎧 <h3>Accessories</h3></div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <h2>Featured Products</h2>

        <div className="product-list">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                {product.image}
              </div>

              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <h4>{product.price}</h4>

              <Link to={`/products/${product.id}`}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section benefits">
        <h2>Why Choose TechStore?</h2>

        <div className="category-list">
          <div>
            <h3>🚚 Fast Delivery</h3>
            <p>Quick and reliable delivery.</p>
          </div>

          <div>
            <h3>⭐ Quality Products</h3>
            <p>Trusted electronics and accessories.</p>
          </div>

          <div>
            <h3>🎧 Customer Support</h3>
            <p>We're here to help you.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
