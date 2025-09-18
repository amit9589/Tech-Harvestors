import React from "react";
import "./Features.css";

const featuresData = [
  { icon: "🌾", title: "Expert Advisory", desc: "Practical guidance for every crop, suited to your region." },
  { icon: "📈", title: "Market Updates", desc: "Stay ahead with real-time crop prices and trends." },
  { icon: "☀️🌧️", title: "Weather Alerts", desc: "Timely notifications to protect your crops." },
  { icon: "🤝", title: "Community Support", desc: "Connect with fellow farmers and share experiences." }
];

const Features = () => {
  return (
    <section className="features-section">
      <h2>Why Choose Krishi Mitra?</h2>
      <div className="features-grid">
        {featuresData.map((f, i) => (
          <div key={i} className="feature-card">
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
