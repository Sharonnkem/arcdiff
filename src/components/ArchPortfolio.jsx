import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react';

const ArchPortfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Modern Villa Estate",
      category: "Residential",
      location: "Los Angeles, CA",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      year: "2024"
    },
    {
      id: 2,
      title: "Tech Hub Office",
      category: "Commercial",
      location: "San Francisco, CA",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      year: "2023"
    },
    {
      id: 3,
      title: "Skyline Tower",
      category: "High-Rise",
      location: "New York, NY",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      year: "2023"
    },
    {
      id: 4,
      title: "Coastal Retreat",
      category: "Residential",
      location: "Malibu, CA",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      year: "2024"
    },
    {
      id: 5,
      title: "Urban Gallery",
      category: "Cultural",
      location: "Chicago, IL",
      image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop",
      year: "2023"
    },
    {
      id: 6,
      title: "Eco Living Complex",
      category: "Residential",
      location: "Seattle, WA",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      year: "2024"
    }
  ];

  const services = [
    {
      title: "Architectural Design",
      description: "Innovative design solutions that blend functionality with aesthetic excellence.",
      icon: "🏛️"
    },
    {
      title: "Interior Design",
      description: "Creating harmonious interior spaces that reflect your vision and lifestyle.",
      icon: "🎨"
    },
    {
      title: "Urban Planning",
      description: "Strategic urban development focused on sustainability and community.",
      icon: "🌆"
    },
    {
      title: "3D Visualization",
      description: "Photorealistic renderings that bring your project to life before construction.",
      icon: "📐"
    }
  ];

  const stats = [
    { number: "150+", label: "Projects Completed" },
    { number: "25+", label: "Awards Won" },
    { number: "50+", label: "Happy Clients" },
    { number: "15", label: "Years Experience" }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className={`${scrolled ? 'text-gray-900' : 'text-white'}`}>ARCH</span>
            <span className="text-amber-600">STUDIO</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Projects', 'Services', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`font-medium transition-colors hover:text-amber-600 ${
                  scrolled ? 'text-gray-900' : 'text-white'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden ${scrolled ? 'text-gray-900' : 'text-white'}`}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white`}>
          <div className="px-6 py-4 space-y-4">
            {['Home', 'About', 'Projects', 'Services', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-gray-900 hover:text-amber-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center animate-[zoom_20s_ease-in-out_infinite]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&h=1080&fit=crop')"
          }}
        ></div>
        
        <div className="relative z-20 text-center text-white max-w-5xl mx-auto px-6 animate-[fadeInUp_1s_ease-out]">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Designing Spaces<br />
            <span className="text-amber-600">That Inspire</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Award-winning architectural firm creating innovative and sustainable designs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#projects" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              View Projects <ArrowRight size={20} />
            </a>
            <a href="#contact" className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-full font-semibold transition-all">
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-[fadeInUp_1s_ease-out]" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-4xl md:text-5xl font-bold text-amber-600 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-[fadeInLeft_1s_ease-out]">
              <h2 className="text-4xl md:text-5xl font-bold">
                Building <span className="text-amber-600">Tomorrow</span> Today
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With over 15 years of experience, we are a team of passionate architects dedicated to creating exceptional spaces that enhance the way people live, work, and interact.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our approach combines innovative design thinking with sustainable practices, ensuring every project not only looks stunning but also contributes positively to the environment and community.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="flex-1 border-l-4 border-amber-600 pl-4">
                  <h3 className="font-bold text-xl mb-2">Our Vision</h3>
                  <p className="text-gray-600">To redefine architectural excellence through innovation and sustainability.</p>
                </div>
                <div className="flex-1 border-l-4 border-amber-600 pl-4">
                  <h3 className="font-bold text-xl mb-2">Our Mission</h3>
                  <p className="text-gray-600">Creating timeless designs that inspire and endure for generations.</p>
                </div>
              </div>
            </div>
            <div className="relative animate-[fadeInRight_1s_ease-out]">
              <img 
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=1000&fit=crop" 
                alt="Architecture" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber-600 text-white p-8 rounded-lg shadow-xl">
                <div className="text-3xl font-bold">15+</div>
                <div>Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-amber-600">Projects</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural masterpieces
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.id}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer animate-[fadeInUp_0.8s_ease-out]"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-sm text-amber-400 mb-2">{project.category} • {project.year}</div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm flex items-center gap-2">
                    <MapPin size={16} /> {project.location}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Details <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gray-900 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-amber-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group p-8 bg-gray-50 rounded-lg hover:bg-amber-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-[fadeInUp_0.8s_ease-out]"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 group-hover:text-white transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-[fadeInLeft_1s_ease-out]">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Let's Create Something <span className="text-amber-600">Amazing</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Ready to bring your architectural vision to life? Get in touch with our team today.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-600 p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Email Us</div>
                    <a href="mailto:info@archstudio.com" className="text-gray-300 hover:text-amber-600 transition-colors">
                      info@archstudio.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-amber-600 p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Call Us</div>
                    <a href="tel:+1234567890" className="text-gray-300 hover:text-amber-600 transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-amber-600 p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Visit Us</div>
                    <p className="text-gray-300">
                      123 Architecture Lane<br />
                      Design District, CA 90210
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-lg transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-lg transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-amber-600 p-3 rounded-lg transition-colors">
                  <Facebook size={24} />
                </a>
              </div>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg animate-[fadeInRight_1s_ease-out]">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type</label>
                  <select className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors">
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>High-Rise</option>
                    <option>Cultural</option>
                    <option>Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    rows="4" 
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-600 transition-colors"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Thank you for your message! We will get back to you soon.');
                  }}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-white">ARCH</span>
                <span className="text-amber-600">STUDIO</span>
              </div>
              <p className="text-sm">
                Creating architectural excellence since 2009. Award-winning designs that inspire.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-amber-600 transition-colors">About Us</a></li>
                <li><a href="#projects" className="hover:text-amber-600 transition-colors">Projects</a></li>
                <li><a href="#services" className="hover:text-amber-600 transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-amber-600 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>Architectural Design</li>
                <li>Interior Design</li>
                <li>Urban Planning</li>
                <li>3D Visualization</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe to our newsletter for latest updates.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-900 border border-gray-800 rounded text-sm focus:outline-none focus:border-amber-600"
                />
                <button className="bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded text-sm font-semibold transition-colors">
                  Send
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 ArchStudio. All rights reserved. Designed with passion for architecture.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes zoom {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  );
};

export default ArchPortfolio;