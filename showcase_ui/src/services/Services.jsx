// src/components/services/Services.jsx

import React from "react";
import "./services.css";

const services = [
  {
    title: "Frontend Development",
    desc: "Expert in React, TypeScript, Next.js and modern web technologies",
  },
  {
    title: "UI/UX Design",
    desc: "Creating beautiful and intuitive interfaces with modern tools",
  },
  {
    title: "Mobile Development",
    desc: "Building high-quality apps for iOS and Android",
  },
  {
    title: "Performance & SEO",
    desc: "Optimizing speed, accessibility and search rankings",
  },
];

const Services = () => {
  return (
    <section className="services">
      <h2>Solutions We Provide</h2>
      <p className="subtitle">
        Full-stack expertise across design, development and deployment
      </p>

      <div className="services-grid">
        {services.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
