import React, { useState } from "react";
import "./Contact.css";

export default function ContactPage({ serviceName = "" }) {
  // serviceName can be passed from Services component when user books a service
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    message: "", 
    serviceUsed: serviceName // new field for storing service customer used
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "", serviceUsed: "" });
      } else {
        setStatus("Failed to send message.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error sending message.");
    }
  };

  return (
    <div className="contact-page-container">

      {/* Intro Section */}
      <section className="contact-intro">
        <h2>Contact Local Services</h2>
        <p>
          Need assistance? Our dedicated team is ready to help you with all your service requests, feedback, and queries. 
          Reach out to us online for fast responses or offline for official requests.
        </p>
      </section>

      {/* Online Contact Section */}
      <section className="online-contact">
        <h3>Online Contact</h3>
        <p>
          Our online support ensures your queries are handled quickly. Fill out the form below with your name, email, message, and the service you are using.
        </p>
        <ul>
          <li>Instant access to support and guidance</li>
          <li>Submit service requests anytime, from anywhere</li>
          <li>Receive confirmation and tracking of your requests</li>
        </ul>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="serviceUsed"
            placeholder="Service Using"
            value={formData.serviceUsed}
            onChange={handleChange}
            required
            readOnly={!!serviceName} // if serviceName is passed, make it read-only
          />
          <button type="submit">Send Message</button>
        </form>
        <p className="status">{status}</p>
      </section>

      {/* Offline Contact Section */}
      <section className="offline-contact">
        <h3>Offline Contact</h3>
        <p>
          Prefer offline communication? No problem! You can reach our admin via phone, email, or in-person visits for detailed queries or document submissions.
        </p>
        <ul>
          <li><strong>Phone:</strong> +91 98765 43210 (9 AM – 6 PM)</li>
          <li><strong>Email:</strong> admin@example.com</li>
          <li><strong>Visit Us:</strong> Local Services Office, 123 Local Services Street, Chittoor, Andhra Pradesh</li>
          <li><strong>Postal Mail:</strong> Send official documents to our office for processing</li>
        </ul>
        <p>
          Offline contact is ideal for formal requests, large service bookings, or document verification. Always mention any online submissions for reference.
        </p>
      </section>

      {/* Map Section */}
      <section className="contact-map-section">
        <h3>Our Location</h3>
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.123456789!2d79.123456!3d13.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1234567890abcdef%3A0x1234567890abcdef!2sChittoor!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}
