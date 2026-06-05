import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { fadeUp } from '../utils/animations';
import { useStore } from '../store/useStore';

function SectionReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

export default function Contact() {
  const { salonInfo } = useStore();
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', date: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section
        className="py-28 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2418 100%)' }}
      >
        <div className="absolute inset-0 opacity-5">
          <img src="/images/uzuri-logo-bg.png" alt="" aria-hidden className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-4">
            Get In Touch
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-display font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Book Your <em className="shimmer-text">Visit</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed">
            Reserve your session or simply come by. We'd love to meet you.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Info Panel */}
            <div className="lg:col-span-2 space-y-8">
              <SectionReveal>
                <h2 className="text-3xl font-display font-semibold text-[#1A1A1A] mb-6"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Visit Us
                </h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-[#C9A96E]" />
                    </div>
                    <div>
                      <p className="text-xs tracking-widest uppercase text-[#1A1A1A]/40 mb-1">Address</p>
                      <p className="text-sm text-[#1A1A1A]/80 leading-relaxed">{salonInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-[#C9A96E]" />
                    </div>
                    <div>
                      <p className="text-xs tracking-widest uppercase text-[#1A1A1A]/40 mb-1">Phone</p>
                      <a href={`tel:${salonInfo.phone}`} className="text-sm text-[#1A1A1A]/80 hover:text-[#C9A96E] transition-colors">
                        {salonInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                      <Mail size={18} className="text-[#C9A96E]" />
                    </div>
                    <div>
                      <p className="text-xs tracking-widest uppercase text-[#1A1A1A]/40 mb-1">Email</p>
                      <a href={`mailto:${salonInfo.email}`} className="text-sm text-[#1A1A1A]/80 hover:text-[#C9A96E] transition-colors">
                        {salonInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                      <Clock size={18} className="text-[#C9A96E]" />
                    </div>
                    <div>
                      <p className="text-xs tracking-widest uppercase text-[#1A1A1A]/40 mb-2">Hours</p>
                      {salonInfo.hours.map((h, i) => (
                        <div key={i} className="flex justify-between text-sm text-[#1A1A1A]/70 mb-1 gap-4">
                          <span>{h.day}</span>
                          <span className="text-[#C9A96E] font-medium">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>

              {/* Map placeholder */}
              <SectionReveal>
                <div className="rounded-sm overflow-hidden bg-[#F5F0E8] h-52 flex items-center justify-center border border-[#C9A96E]/20 relative">
                  <div className="text-center">
                    <MapPin size={32} className="text-[#C9A96E] mx-auto mb-2" />
                    <p className="text-sm text-[#1A1A1A]/50">42 Golden Lane, Nairobi</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#C9A96E] underline mt-2 inline-block"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                  {/* Decorative grid */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(0deg, #C9A96E 0, #C9A96E 1px, transparent 0, transparent 50%), repeating-linear-gradient(90deg, #C9A96E 0, #C9A96E 1px, transparent 0, transparent 50%)',
                      backgroundSize: '40px 40px'
                    }}
                  />
                </div>
              </SectionReveal>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-3">
              <SectionReveal>
                <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-8 shadow-sm">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#C9A96E]/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} className="text-[#C9A96E]" />
                      </div>
                      <h3 className="text-2xl font-display font-semibold text-[#1A1A1A] mb-2"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        You're Booked!
                      </h3>
                      <p className="text-[#1A1A1A]/60 mb-6">
                        Thank you, {formData.name}! We've received your booking request and will confirm within 24 hours.
                      </p>
                      <button
                        onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', service: '', date: '', message: '' }); }}
                        className="text-sm text-[#C9A96E] border-b border-[#C9A96E] pb-0.5 hover:text-[#1A1A1A] transition-colors"
                      >
                        Make Another Booking
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className="text-2xl font-display font-semibold text-[#1A1A1A] mb-6"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        Book an Appointment
                      </h2>

                      <form onSubmit={handleSubmit} className="space-y-5" aria-label="Booking form">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="name" className="block text-xs tracking-wider uppercase text-[#1A1A1A]/50 mb-2">
                              Full Name *
                            </label>
                            <input
                              id="name"
                              name="name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Your name"
                              className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#1A1A1A]/15 rounded-sm text-sm focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-[#1A1A1A]/25"
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block text-xs tracking-wider uppercase text-[#1A1A1A]/50 mb-2">
                              Email *
                            </label>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="you@example.com"
                              className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#1A1A1A]/15 rounded-sm text-sm focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-[#1A1A1A]/25"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="phone" className="block text-xs tracking-wider uppercase text-[#1A1A1A]/50 mb-2">
                              Phone
                            </label>
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="+254 700 000 000"
                              className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#1A1A1A]/15 rounded-sm text-sm focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-[#1A1A1A]/25"
                            />
                          </div>
                          <div>
                            <label htmlFor="date" className="block text-xs tracking-wider uppercase text-[#1A1A1A]/50 mb-2">
                              Preferred Date
                            </label>
                            <input
                              id="date"
                              name="date"
                              type="date"
                              value={formData.date}
                              onChange={handleChange}
                              min={new Date().toISOString().split('T')[0]}
                              className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#1A1A1A]/15 rounded-sm text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="service" className="block text-xs tracking-wider uppercase text-[#1A1A1A]/50 mb-2">
                            Service *
                          </label>
                          <select
                            id="service"
                            name="service"
                            required
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#1A1A1A]/15 rounded-sm text-sm focus:outline-none focus:border-[#C9A96E] transition-colors text-[#1A1A1A]"
                          >
                            <option value="" disabled>Select a service...</option>
                            <optgroup label="Cut & Style">
                              <option>Signature Cut & Blowout</option>
                              <option>Natural Hair Shaping</option>
                            </optgroup>
                            <optgroup label="Color">
                              <option>Full Color</option>
                              <option>Balayage & Highlights</option>
                            </optgroup>
                            <optgroup label="Treatments">
                              <option>Deep Moisture Ritual</option>
                              <option>Keratin Smoothing</option>
                            </optgroup>
                            <optgroup label="Extensions">
                              <option>Braids & Weaves</option>
                            </optgroup>
                            <optgroup label="Bridal">
                              <option>Bridal Hair Package</option>
                            </optgroup>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-xs tracking-wider uppercase text-[#1A1A1A]/50 mb-2">
                            Notes (optional)
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your hair goals, preferences, or any allergies..."
                            className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#1A1A1A]/15 rounded-sm text-sm focus:outline-none focus:border-[#C9A96E] transition-colors resize-none placeholder:text-[#1A1A1A]/25"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-4 bg-[#1A1A1A] text-white font-semibold text-sm tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loading ? 'Sending...' : 'Request Appointment'}
                        </button>
                        <p className="text-xs text-[#1A1A1A]/35 text-center">
                          We'll confirm your booking within 24 hours via email.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
