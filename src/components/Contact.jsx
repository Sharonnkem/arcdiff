import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone } from "lucide-react";
import { SiInstagram, SiTiktok, SiFacebook } from "react-icons/si";
import "../styles/contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_h9ehebk", 
        "template_9kuql9r", 
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "fMvuUvTwAg3W_zjC_" 
      )
      .then(
        () => {
          setSent(true);
          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          console.error(error);
          alert("Failed to send message.");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* LEFT INFO */}
        <div data-aos="fade-right" className="contact-info">
          <h2 className="contact-title">
            Let's Create Something{" "}
            <span className="contact-title-highlight">Amazing</span>
          </h2>

          <p className="contact-description">
            Ready to bring your architectural vision to life? Get in touch.
          </p>

          <div className="contact-method">
            <Mail size={22} />
            <a href="mailto:isicheisharon@gmail.com">
              arcdiffdesign@gmail.com
            </a>
          </div>

          <div className="contact-method">
            <Phone size={22} />
            <a href="tel:+2347077991834">+234 707 799 1834</a>
          </div>

          {/* Social Links */}
          <div className="social-links">

            <a
              href="https://www.instagram.com/arcdiffdesign?igsh=MXVra3Bza2RjZGxsYQ=="
              className="social-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiInstagram size={24} />
            </a>

            <a
              href="https://vm.tiktok.com/ZS9RHjMfkESgu-vQ7Wz/"
              className="social-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiTiktok size={24} />
            </a>

            <a
              href="https://www.facebook.com/share/1FgWKjNrBU/"
              className="social-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiFacebook size={24} />
            </a>

          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} data-aos="fade-left" className="contact-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder=" Your name"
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
              placeholder=" Your email"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>

            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder=" Tell us about your project..."
              className="form-textarea"
              required
            />
          </div>

          <button type="submit" className="form-submit">
            Send Message
          </button>

          {sent && (
            <p className="success-message">
              ✅ Message sent successfully!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}