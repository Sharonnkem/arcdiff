import React, { useState } from "react";
import "../styles/projects.css";

const sampleProjects = [
  {
    id: 1,
    title: "Modern Villa",
    location: "Lagos, NG",
    description: "Concept to construction documentation.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Urban Office",
    location: "Abuja, NG",
    description: "Tailored interiors that match lifestyles.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Cozy Apartment",
    location: "Port Harcourt, NG",
    description: "High-quality renders for presentations.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Civic Center",
    location: "Ikeja, NG",
    description: "On-site supervision and coordination.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title"data-aos="fade-up">Projects</h2>

        <div className="projects-grid">
          {sampleProjects.map((p) => (
            <article key={p.id} className="project-card"  data-aos="zoom-in">
              <img src={p.image} alt={p.title} className="project-image" />

              <div className="project-content">
                <h3 className="project-title">{p.title}</h3>

                <p className="project-location">{p.location}</p>

                <div className="project-buttons">
                  <button
                    onClick={() => setSelected(p)}
                    className="project-button project-button-view"
                  >
                    View
                  </button>

                  <a
                    href="#contact"
                    className="project-button project-button-hire"
                  >
                    Hire Us
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Modal */}
        {selected && (
          <div className="modal-overlay">
            <div className="modal-content">
              <button
                className="modal-close"
                onClick={() => setSelected(null)}
              >
                Close
              </button>

              <img
                src={selected.image}
                alt={selected.title}
                className="modal-image"
              />

              <h3 className="modal-title">{selected.title}</h3>

              <p className="modal-location">{selected.location}</p>

              <p className="modal-description">{selected.description}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}