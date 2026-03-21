import React from 'react'
import '../styles/about.css'

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-grid">
          {/* LEFT CONTENT */}
          <div data-aos="fade-left" className="about-text" >
            <h2>
              About <span className="highlight">Us</span>
            </h2>
            <p>
              We are <strong>Arcdiff Design Limited</strong> — a visionary architectural firm that blends modern
              aesthetics with functional brilliance. Our projects span residential, commercial,
              and public spaces, each reflecting timeless craftsmanship.
            </p>

            <ul className="about-list">
              <li>• Sustainable, eco-friendly designs</li>
              <li>• Award-winning architects</li>
              <li>• Client-centered project delivery</li>
            </ul>

            <div className="vision-mission">
              <div className="card">
                <h3>Our Mission</h3>
                <p>
                  To redefine architecture through creativity, technology and problem-solving — crafting designs that inspire, function, and endure.
                </p>
              </div>
              <div className="card">
                <h3>Our Vision</h3>
                <p>
                  To make a difference in architecture by designing spaces that inspire and serve people.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div data-aos="fade-right" className="about-image">
            
            <div className="experience-box">
              <div className="years">7+</div>
              <div>Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
