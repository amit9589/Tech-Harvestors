import React, { useState } from "react";
import "./CropGuide.css";
const crops = [
  { name: "Coconut", type: "Plantation", icon: "🥥", image: "coconut.jpg" },
  { name: "Rice", type: "Kharif", icon: "🌾", image: "rice-paddy.jpg" },
  { name: "Tea", type: "Plantation", icon: "☕", image: "tea.jpg" },
  { name: "Black Pepper", type: "Spice", icon: "⚫", image: "black-pepper.jpg" },
];

const CropGuide = () => {
  const [filter, setFilter] = useState("All");
  const filtered = crops.filter(c => filter === "All" || c.type === filter);

  return (
    <>

    <section className="crop-guide-section">
      <h2>Featured Crops</h2>
      <div className="filter-buttons">
        {["All", "Plantation", "Spice", "Kharif"].map(f => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="crops-grid">
        {filtered.map(c => (
          <div key={c.name} className="crop-card">
            {/* Image placeholder: {c.image} */}
            <div className="crop-icon">{c.icon}</div>
            <h3>{c.name}</h3>
            <p>{c.type} Crop</p>
          </div>
        ))}
      </div>
    </section>
    </>
  );
};

export default CropGuide;
