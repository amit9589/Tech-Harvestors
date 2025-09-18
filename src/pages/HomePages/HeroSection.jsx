import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      {/* Background image placeholder: hero-farm.jpg */}
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Empowering Farmers, One Crop at a Time!</h1>
        <p>Get expert advice, market insights, and crop guidance—all in one place.</p>
        <div className="hero-buttons">
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
