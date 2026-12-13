import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import products from "../data/products";
import "../styles/ProductDetails.css";
import SEO from "../components/SEO";

function ProductDetails() {

  const { slug } = useParams();

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    return (
      <div className="page-container">
        <SEO
          title="Product Not Found | TechStore"
          description="The requested product could not be found."
        />
        <h1>Product Not Found</h1>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  // Product Structured Data (JSON-LD)
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${window.location.origin}${product.image}`,
    brand: {
      "@type": "Brand",
      name: product.brand
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR"
    }
  };

  return (
    <div className="product-details">

      {/* Dynamic SEO Metadata */}
      <SEO
        title={`${product.name} | TechStore`}
        description={product.description}
      />

      {/* Product Structured Data */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <div className="details-image">
        <img
          src={product.image}
          alt={product.alt}
        />
      </div>

      <div className="details-info">

        <p className="product-category">
          {product.category}
        </p>

        <h1>{product.name}</h1>

        <h2>
          ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <p>{product.description}</p>

        <p>Brand: {product.brand}</p>

        <Link to="/products" className="details-button">
          Back to Products
        </Link>

      </div>

    </div>
  );
}

export default ProductDetails;
