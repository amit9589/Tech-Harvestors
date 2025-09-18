import React from "react";
import CropGuide from "../pages/CropGuide";
import "./Navbar.css"

const Navbar = ({ onLogout }) => {
  return (
    <nav className="farm-navbar">
      <div className="farm-navbar-content">
        <div className="farm-navbar-brand">
          <h1>Krishi Mitra 🌱</h1>
        </div>

        <ul className="farm-navbar-links">
          <li><a href="/home" className="farm-nav-link">Home</a></li>
          <li><a href="/services" className="farm-nav-link">Ask Query</a></li>
          <li><a href="/crop-guide" className="farm-nav-link">Crop Guide </a></li>
          <li><a href="/market-updates" className="farm-nav-link">Market Updates</a></li>
          <li><a href="/about-us" className="farm-nav-link">About Us</a></li>
          <li><a href="/profile" className="farm-nav-link">Profile</a></li>
          <li>
            <button className="button-for-log-out" onClick={onLogout} >Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
