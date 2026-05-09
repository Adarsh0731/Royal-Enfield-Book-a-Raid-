import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Motorcycles', href: '#models' },
    { name: 'Accessories', href: '#accessories' },
    { name: 'Service', href: '#service' },
    { name: 'Rides', href: '#' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-paper/95 backdrop-blur-md py-4 border-ink/10' 
          : 'bg-transparent py-8 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-12 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <h1 className="text-2xl font-serif tracking-tighter uppercase font-bold text-ink">
            ROYAL ENFIELD
          </h1>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-ink text-[11px] font-bold uppercase tracking-widest hover:text-brand-red transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="editorial-pill">
            Book a Test Ride
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ink"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-paper border-t border-ink/10 p-8 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-ink text-xl font-serif italic tracking-tight border-b border-ink/5 pb-2"
              >
                {link.name}
              </a>
            ))}
            <button className="editorial-pill w-full py-4 text-sm">
              Book a Test Ride
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
