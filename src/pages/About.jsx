
import SEO from "../components/SEO";
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      {/* SEO Metadata */}
      <SEO
        title="About TechStore | Our Company"
        description="Learn about TechStore, our mission, and our commitment to providing quality electronics at affordable prices."
      />
      <section className="about-hero">
        <h1>About TechStore</h1>
        <p>Your trusted destination for quality electronics.</p>
      </section>

      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          TechStore is an electronics store dedicated to
          providing quality laptops, smartphones and
          accessories at affordable prices.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to make modern technology
          accessible to everyone through reliable products
          and excellent customer service.
        </p>

        <h2>Why Choose Us?</h2>

        <div className="about-benefits">
          <div>
            <h3>Quality Products</h3>
            <p>Carefully selected electronics.</p>
          </div>

          <div>
            <h3>Affordable Prices</h3>
            <p>Technology for every budget.</p>
          </div>

          <div>
            <h3>Customer Support</h3>
            <p>Support when you need it.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
