
import { Link } from "react-router-dom";
import products from "../data/products";
import "../styles/Products.css";
import SEO from "../components/SEO";

function Products() {
  return (
    <div className="products-page">

      {/* SEO Metadata */}
      <SEO
        title="Buy Electronics Online | TechStore"
        description="Explore laptops, smartphones, tablets, smart watches and accessories at TechStore. Find quality electronics at affordable prices."
      />

      {/* Products Header */}
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Explore our latest electronics collection.</p>
      </div>

      {/* Products Grid */}
      <div className="products-grid">

        {products.map((product) => (
          <div className="product-item" key={product.id}>

            <div className="product-image">
              <img
                src={product.image}
                alt={product.alt}
              />
            </div>

            <p className="product-category">
              {product.category}
            </p>

            <h2>{product.name}</h2>

            <p className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <Link
              to={`/products/${product.slug}`}
              className="details-button"
            >
            View {product.name}
            </Link>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Products;
