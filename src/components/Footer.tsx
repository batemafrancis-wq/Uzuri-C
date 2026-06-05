import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Footer() {
  const { salonInfo } = useStore();

  return (
    <footer className="bg-[#1A1A1A] text-white/80" role="contentinfo">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M16 2C16 2 8 8 8 16C8 20.4 10.8 24 16 26C21.2 24 24 20.4 24 16C24 8 16 2 16 2Z" fill="url(#fgrad)" />
                  <path d="M10 12C10 12 13 15 16 14C19 13 22 16 22 16" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
                  <defs>
                    <linearGradient id="fgrad" x1="8" y1="2" x2="24" y2="26" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#C9A96E" />
                      <stop offset="1" stopColor="#E2C99A" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <span className="font-display text-2xl font-semibold text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Uzuri
                </span>
                <span className="block text-[9px] tracking-[0.3em] uppercase text-[#C9A96E] -mt-1">
                  Hair Salon
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs mb-6">
              Where beauty meets artistry. A luxury sanctuary for all hair textures and types.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/uzurisalon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#C9A96E]/30 flex items-center justify-center text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
                aria-label="Uzuri on Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href={`mailto:${salonInfo.email}`}
                className="w-9 h-9 rounded-full border border-[#C9A96E]/30 flex items-center justify-center text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300"
                aria-label="Email Uzuri Salon"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-5">
              Navigation
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About Us', href: '/about' },
                  { label: 'Services', href: '/services' },
                  { label: 'Gallery', href: '/gallery' },
                  { label: 'Contact', href: '/contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/60 hover:text-[#C9A96E] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-5">
              Find Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#C9A96E] mt-0.5 shrink-0" />
                <span className="text-sm text-white/60 leading-relaxed">{salonInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#C9A96E] shrink-0" />
                <a href={`tel:${salonInfo.phone}`} className="text-sm text-white/60 hover:text-[#C9A96E] transition-colors">
                  {salonInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#C9A96E] shrink-0" />
                <a href={`mailto:${salonInfo.email}`} className="text-sm text-white/60 hover:text-[#C9A96E] transition-colors">
                  {salonInfo.email}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Hours</p>
              {salonInfo.hours.map((h, i) => (
                <div key={i} className="flex justify-between text-xs text-white/50 mb-1">
                  <span>{h.day}</span>
                  <span className="text-[#C9A96E]/80">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Uzuri Hair Salon. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-white/40 hover:text-[#C9A96E] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-white/40 hover:text-[#C9A96E] transition-colors">
              Terms
            </Link>
            <Link to="/admin" className="text-xs text-white/30 hover:text-[#C9A96E]/60 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
