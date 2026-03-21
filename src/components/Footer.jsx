import React from 'react'
import '../styles/footer.css'
import logoSrc from '../assets/logo.svg'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand / About */}
          <div className="footer-about">
                <div className="footer-logo">
                  <img src={logoSrc} alt="ArcDiff logo" className="footer-logo-img" />
                </div>
            <p>
              Creating architectural excellence since 2009. 
              Award-winning designs that inspire.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Architectural Design</li>
              <li>Interior Design</li>
              <li>Building Construction</li>
              <li>3D Visualization</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Subscribe to our newsletter for latest updates.</p>
            <div className="footer-newsletter-form">
              <input type="email" placeholder=" Your email" />
              <button>Send</button>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} ArcDiff. All rights reserved. 
            Designed with passion for architecture.
          </p>
        </div>
      </div>
    </footer>
  )
}
