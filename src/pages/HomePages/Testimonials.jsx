import React from "react";
import "./Testimonials.css";

const testimonials = [
  { name: "Ramesh Kumar", location: "Kerala", text: "Krishi Mitra helped me increase my coconut yield by 30%!" },
  { name: "Sita Devi", location: "Punjab", text: "Market updates feature saved me from losses." },
  { name: "Anil Patel", location: "Maharashtra", text: "Expert advisory is top-notch." }
];

const Testimonials = () => (
  <section className="testimonials-section">
    <h2>What Farmers Say</h2>
    <div className="testimonials-grid">
      {testimonials.map((t, i) => (
        <div key={i} className="testimonial-card">
          <p>"{t.text}"</p>
          <h4>{t.name}</h4>
          <span>{t.location}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
