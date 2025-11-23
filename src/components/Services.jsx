import React from 'react'
import '../styles/services.css'

const services = [
  { title: 'Architectural Design', desc: 'Concept to construction documentation.' },
  { title: 'Interior Design', desc: 'Tailored interiors that match lifestyles.' },
  { title: '3D Modeling & Visualization', desc: 'High-quality renders for presentations.' },
  { title: 'Building Construction', desc: 'On-site supervision and coordination.' },
]

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2 className="services-title" data-aos="fade-up">Services</h2>
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.title} className="service-card" data-aos="fade-up">
              <h3 className="service-title">{s.title}</h3>
              <p className="service-description">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}