import React, { useState } from 'react'
import { motion } from 'framer-motion'
import '../styles/projects.css'

const sampleProjects = [
  { id: 1, title: 'Modern Villa', location: 'Lagos, NG', image: '/src/assets/projects/villa.jpg' },
  { id: 2, title: 'Urban Office', location: 'Abuja, NG', image: '/src/assets/projects/office.jpg' },
  { id: 3, title: 'Cozy Apartment', location: 'Port Harcourt, NG', image: '/src/assets/projects/apartment.jpg' },
  { id: 4, title: 'Civic Center', location: 'Ikeja, NG', image: '/src/assets/projects/civic.jpg' },
]

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title" data-aos="fade-up">Projects</h2>
        <div className="projects-grid">
          {sampleProjects.map((p) => (
            <motion.article
              whileHover={{ scale: 1.02 }}
              key={p.id}
              className="project-card"
              data-aos="zoom-in"
            >
              <img src={p.image} alt={p.title} className="project-image"/>
              <div className="project-content">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-location">{p.location}</p>
                <div className="project-buttons">
                  <button onClick={() => setSelected(p)} className="project-button project-button-view">View</button>
                  <a href="#contact" className="project-button project-button-hire">Hire us</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Modal */}
        {selected && (
          <div className="modal-overlay">
            <div className="modal-content">
              <button className="modal-close" onClick={() => setSelected(null)}>Close</button>
              <img src={selected.image} alt={selected.title} className="modal-image" />
              <h3 className="modal-title">{selected.title}</h3>
              <p className="modal-location">Location: {selected.location}</p>
              <p className="modal-description">Project description placeholder — add details about scope, materials used, and timeline.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
