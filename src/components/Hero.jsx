import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import '../styles/hero.css'

export default function Hero() {
  // Array of background image URLs
  const images = [
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1920&h=1080&fit=crop'
  ]

  const [index, setIndex] = useState(0)

  // Change background every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section id="home" className="hero-section">
      <div 
        className="hero-background"
        style={{ backgroundImage: `url(${images[index]})` }}
      ></div>
      <div className="hero-overlay"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="hero-content"
      >
        <h1 className="hero-title">
          Building Bold Spaces <br />
          <span className="hero-title-highlight">That Inspire Living</span>
        </h1>
        <p className="hero-description">
          Architectural excellence meets innovation. We shape cities and elevate lifestyles.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="hero-button hero-button-primary">
            Explore Projects <ArrowRight size={18} />
          </a>
          <a href="#contact" className="hero-button hero-button-secondary">
            Contact Us
          </a>
        </div>
      </motion.div>
    </section>
  )
}
