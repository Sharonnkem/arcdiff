import React, { useState } from 'react'
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react'
import '../styles/contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Left info */}
        <div data-aos="fade-right" className="contact-info">
          <h2 className="contact-title">
            Let's Create Something <span className="contact-title-highlight">Amazing</span>
          </h2>
          <p className="contact-description">
            Ready to bring your architectural vision to life? Get in touch with our team today.
          </p>

          <div className="contact-methods">
            <div className="contact-method">
              <div className="contact-method-icon">
                <Mail size={22} />
              </div>
              <div className="contact-method-content">
                <h4>Email Us</h4>
                <a href="mailto:hello@archstudio.com">
                  arcdiffdesign@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-method">
              <div className="contact-method-icon">
                <Phone size={22} />
              </div>
              <div className="contact-method-content">
                <h4>Call Us</h4>
                <a href="tel:+2348000000000">
                  +234 707 799 1834
                </a>
              </div>
            </div>
            <div className="contact-method">
              
              
            </div>
          </div>
          {/* Social links */}
          <div className="social-links">
            <a href="#" className="social-btn" aria-label="Instagram">
              <Instagram size={24} />
            </a>
            <a href="#" className="social-btn" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="#" className="social-btn" aria-label="Facebook">
              <Facebook size={24} />
            </a>
          </div>
        </div>

        {/* Right form */}
        <form onSubmit={handleSubmit} data-aos="fade-left" className="contact-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea 
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about your project..."
              className="form-textarea"
              required
            />
          </div>

          <button className="form-submit">
            Send Message
          </button>
          {sent && <p className="text-green-500 text-sm">Thanks — your message was queued (demo).</p>}
        </form>
      </div>
    </section>
  )
}
