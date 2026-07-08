import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Service Areas', path: '/areas' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img src="/src/assets/images/dubai_recovery_logo_1783500016422.jpg" alt="Dubai Car Recovery Logo" className="h-12 w-auto object-contain rounded-md" />
          <div className="hidden sm:block">
            <h1 className="font-display font-bold text-xl text-primary leading-tight group-hover:text-blue-800 transition-colors">Dubai Car<br />Recovery Service</h1>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`font-medium transition-colors hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-slate-700'}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a href="tel:0588716292" className="hidden sm:flex items-center gap-2 bg-secondary text-slate-900 font-bold px-5 py-2.5 rounded-full hover:bg-yellow-400 transition-colors shadow-sm">
            <Phone size={18} className="animate-pulse" />
            058 871 6292
          </a>
          
          <button 
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 bg-white"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-2">
              {navLinks.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`block px-4 py-3 rounded-lg font-medium ${location.pathname === link.path ? 'bg-blue-50 text-primary' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                  {link.name}
                </Link>
              ))}
              <a href="tel:0588716292" className="mt-4 flex items-center justify-center gap-2 bg-primary text-white font-bold px-5 py-3 rounded-lg text-center">
                <Phone size={20} />
                Call Now: 058 871 6292
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
