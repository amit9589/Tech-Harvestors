import React from 'react';
import "./Navbar2.css"

const Navbar2 = () => {
  return (
    <nav className="farm-navbar">
      <div className="farm-navbar-content">
        
        {/* Brand Left Side */}
        <div className="farm-navbar-brand">
          <h1>Krishi Mitra <span role="img" aria-label="plant">🌱</span></h1>
        </div>

        {/* Navigation Right Side */}
        <ul className="farm-navbar-links">
          <li><a href="http://localhost:5173" className="farm-nav-link">Home</a></li>
          <li><a href="http://localhost:5173/about-us2" className="farm-nav-link">About Us</a></li>
          <li><a href="http://localhost:5173/contact-us2" className="farm-nav-link">Contact Us</a></li>
            <bttun><a href="http://localhost:5173/login-signup2" className="farm-nav-link">Login/SignUp</a></bttun>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar2;
