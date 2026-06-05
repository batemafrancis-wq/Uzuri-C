import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navBg = scrolled || !isHome
    ? 'bg-[#1A1A1A]/95 backdrop-blur-md shadow-lg shadow-black/20'
    : 'bg-transparent';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" aria-label="Uzuri Hair Salon Home">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M16 2C16 2 8 8 8 16C8 20.4 10.8 24 16 26C21.2 24 24 20.4 24 16C24 8 16 2 16 2Z" fill="url(#grad)" />
                  <path d="M10 12C10 12 13 15 16 14C19 13 22 16 22 16" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
                  <defs>
                    <linearGradient id="grad" x1="8" y1="2" x2="24" y2="26" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#C9A96E" />
                      <stop offset="1" stopColor="#E2C99A" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <span
                  className="font-display text-xl font-semibold tracking-wide text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Uzuri
                </span>
                <span className="block text-[9px] tracking-[0.3em] uppercase text-[#C9A96E] -mt-1 font-body">
                  Hair Salon
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`relative text-sm font-medium tracking-wide transition-colors duration-200 group ${
                      isActive ? 'text-[#C9A96E]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-px bg-[#C9A96E] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                  </Link>
                );
              })}
            </div>

            {/* Book Now CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-2.5 text-sm font-semibold tracking-wider uppercase border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300 rounded-sm"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white p-2 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] rounded"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 bg-[#1A1A1A]/98 backdrop-blur-xl border-t border-[#C9A96E]/20 md:hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-lg font-medium text-white/80 hover:text-[#C9A96E] transition-colors"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-4 px-6 py-3 text-sm font-semibold tracking-wider uppercase border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300 text-center rounded-sm"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-[#1A1A1A]/95 backdrop-blur-md border-t border-[#C9A96E]/20">
        <Link
          to="/contact"
          className="block w-full py-3.5 text-center text-sm font-semibold tracking-widest uppercase bg-[#C9A96E] text-[#1A1A1A] rounded-sm"
        >
          Book Your Appointment
        </Link>
      </div>
    </>
  );
}
