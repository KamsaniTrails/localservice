import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2 className="footer-logo">Local<span>Services</span></h2>
        <p className="tagline">
          One platform for all your home service needs.  
          Quick • Trusted • Affordable.
        </p>
      </div>

      <div className="footer-row">

        <div className="footer-col">
          <h3>Company</h3>
          <p>We connect customers with trusted service professionals in their city.</p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Admin</h3>
          <p>Email: localservices.admin@gmail.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Local Services | All Rights Reserved</p>
        <div className="social-icons">
          <a href="#"><i className="ri-facebook-fill"></i></a>
          <a href="#"><i className="ri-instagram-line"></i></a>
          <a href="#"><i className="ri-twitter-fill"></i></a>
        </div>
      </div>

    </footer>
  );
}
