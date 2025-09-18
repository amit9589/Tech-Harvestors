// src/pages/HomePages/Footer.jsx
import React from "react";
import "./Footer.css"; // separate CSS for footer

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-logo">
          <h2>Krishi Mitra <span role="img" aria-label="plant">🌱</span></h2>
          <p>Empowering Farmers Across India</p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about-us">About Us</a></li>
              <li><a href="/services">Ask Query</a></li>
              <li><a href="/market-updates">Market Updates</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>Email: support@krishimitra.com</li>
              <li>Phone: +91 9876543210</li>
              <li>Address: Kerala, India</li>
            </ul>
          </div>
          <div>
            <h4>Follow Us</h4>
            <ul className="social-links">
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Krishi Mitra. All Rights Reserved. | National SIH Project</p>
      </div>
    </footer>
  );
};

export default Footer;
