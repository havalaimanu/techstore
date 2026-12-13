
import SEO from "../components/SEO";
import { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting TechStore!");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">
      {/* SEO Metadata */}
      <SEO
        title="Contact TechStore | Customer Support"
        description="Contact TechStore for questions about electronics, products and customer support. We would love to hear from you."
      />
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Have questions? We'd love to hear from you.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>Email: support@techstore.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: India</p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            required
          />

          <button type="submit">Send Message</button>

        </form>

      </div>
    </div>
  );
}

export default Contact;
