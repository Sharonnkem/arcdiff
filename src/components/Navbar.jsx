import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import SmoothScroll from 'smooth-scroll'
import '../styles/navbar.css'
import logoSrc from '../assets/logo.svg'

if (typeof window !== 'undefined') {
  new SmoothScroll('a[href*="#"]', { speed: 600, speedAsDuration: true })
}

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          {/* SVG logo */}
          <a href="#home">
            <img src={logoSrc} alt="ArcDiff logo" className={`site-logo ${scrolled ? 'scrolled' : ''}`} />
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {links.map(link => (
            <a 
              key={link.name}
              href={link.href}
              className={`nav-link ${scrolled ? 'scrolled' : 'not-scrolled'}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile */}
        <button 
          onClick={() => setOpen(!open)} 
          className={`mobile-menu-button ${scrolled ? 'scrolled' : 'not-scrolled'}`}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-links">
            {links.map(link => (
              <a 
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="mobile-menu-link"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
