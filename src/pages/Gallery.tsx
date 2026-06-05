import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { fadeUp, stagger } from '../utils/animations';
import { useStore } from '../store/useStore';

const CATEGORIES = ['All', 'Natural Hair', 'Color', 'Protective Styles', 'Cut & Style', 'Bridal', 'Treatments'];

function SectionReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

export default function Gallery() {
  const { gallery } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const filtered = activeCategory === 'All' ? gallery : gallery.filter((g) => g.category === activeCategory);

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
            Our Portfolio
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-display font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            The <em className="shimmer-text">Lookbook</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed">
            A curated selection of transformations, textures, and artistry from our salon.
          </motion.p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Filter */}
          <SectionReveal>
            <div className="flex flex-wrap gap-3 justify-center mb-14">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-sm font-medium tracking-wide rounded-sm transition-all duration-300 ${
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

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={stagger}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className="columns-2 md:columns-3 lg:columns-3 gap-4 space-y-4"
            >
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="break-inside-avoid group relative overflow-hidden rounded-sm cursor-pointer mb-4"
                  onClick={() => setLightbox({ src: item.src, alt: item.alt })}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                    <div>
                      <span className="text-[#C9A96E] text-[10px] tracking-[0.25em] uppercase block">{item.category}</span>
                      <p className="text-white text-sm font-medium">{item.alt}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-[#1A1A1A]/40">No images in this category yet.</div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 text-white/60 hover:text-white p-2"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
