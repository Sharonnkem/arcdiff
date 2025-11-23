import React, { useState, useEffect } from 'react'
import '../styles/testimonials.css'

const items = [
  { id: 1, name: 'Mr. Ade', text: 'ArcDiff delivered on time and beyond expectations.' },
  { id: 2, name: 'Mrs. Chukwu', text: 'Professional team with excellent communication.' },
  { id: 3, name: 'Mr. Bello', text: 'Stunning design and great attention to detail.' },
]

export default function Testimonials() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="testimonials">
      <div className="testimonials-container" data-aos="fade-up">
        <h2>Client Testimonials</h2>
        <blockquote>
          <p>{items[idx].text}</p>
          <footer>— {items[idx].name}</footer>
        </blockquote>
      </div>
    </section>
  )
}
