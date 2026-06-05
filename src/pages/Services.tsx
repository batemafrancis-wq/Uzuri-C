import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { fadeUp, stagger } from '../utils/animations';
import { useStore } from '../store/useStore';

const CATEGORIES = ['All', 'Cut & Style', 'Color', 'Treatments', 'Extensions', 'Bridal'];

function SectionReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

export default function Services() {
  const { services } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? services : services.filter((s) => s.category === activeCategory);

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
            What We Offer
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-display font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our <em className="shimmer-text">Services</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed">
            Every service at Uzuri is a bespoke experience — crafted with precision, care, and artistry.
          </motion.p>
        </div>
      </section>

      {/* Filter + List */}
      <section className="py-16 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Category Filter */}
          <SectionReveal>
            <div className="flex flex-wrap gap-3 justify-center mb-14" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`px-5 py-2.5 text-sm font-medium tracking-wide rounded-sm transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-[#1A1A1A] text-white'
                      : 'border border-[#1A1A1A]/20 text-[#1A1A1A]/60 hover:border-[#C9A96E] hover:text-[#C9A96E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Services Grid */}
          <motion.div
            key={activeCategory}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {filtered.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeUp}
                className="group bg-white border border-[#C9A96E]/10 hover:border-[#C9A96E]/40 rounded-sm p-8 hover:shadow-lg transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <span className="text-[10px] tracking-[0.3em] text-[#C9A96E] uppercase font-medium block mb-2">
                      {service.category}
                    </span>
                    <h3 className="text-xl font-display font-semibold text-[#1A1A1A] leading-tight"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {service.name}
                    </h3>
                  </div>
                  <div className="text-right ml-6 shrink-0">
                    <p className="text-lg font-semibold text-[#C9A96E]">{service.price}</p>
                  </div>
                </div>
                <p className="text-sm text-[#1A1A1A]/55 leading-relaxed mb-5">{service.description}</p>
                <div className="flex items-center justify-between pt-5 border-t border-[#C9A96E]/10">
                  <div className="flex items-center gap-2 text-xs text-[#1A1A1A]/40">
                    <Clock size={13} />
                    <span>{service.duration}</span>
                  </div>
                  <Link
                    to="/contact"
                    className="group/btn flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] hover:text-[#C9A96E] transition-colors"
                  >
                    Book This <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-[#F5F0E8]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="text-3xl font-display font-semibold text-[#1A1A1A] mb-4"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Ready to Experience Uzuri?
            </h2>
            <p className="text-[#1A1A1A]/60 mb-8">
              Book a consultation or jump straight into your preferred service. Our stylists are ready for you.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] text-white font-semibold text-sm tracking-widest uppercase hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all duration-300 rounded-sm"
            >
              Book Your Appointment <ArrowRight size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
