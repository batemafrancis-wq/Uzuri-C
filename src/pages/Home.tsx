import { useRef, Suspense, lazy } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';
import { useStore } from '../store/useStore';
import { fadeUp, stagger } from '../utils/animations';

const HeroScene = lazy(() => import('../components/3d/HeroScene'));

function SectionReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { services, testimonials, salonInfo } = useStore();
  const featuredServices = services.slice(0, 4);
  const heroRef = useRef<HTMLDivElement>(null);

  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <main>
      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[600px] flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #111111 0%, #1D1812 60%, #1A1A1A 100%)' }}
        aria-label="Hero section"
      >
        {/* 3D Canvas – decorative */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent animate-pulse" />
              </div>
            }
          >
            <HeroScene className="w-full h-full" />
          </Suspense>
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#111111]/90 via-[#111111]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 z-10 bg-gradient-to-t from-[#111111] to-transparent" />

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-[#C9A96E] text-xs tracking-[0.35em] uppercase mb-6 font-medium"
            >
              — Nairobi's Premier Hair Atelier
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-semibold text-white leading-[1.05] mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Where Beauty{' '}
              <span className="shimmer-text italic">Meets</span>
              {' '}Artistry
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-white/60 text-lg leading-relaxed mb-10 max-w-lg"
            >
              {salonInfo.tagline}. A sanctuary where every texture is celebrated and every client leaves transformed.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group flex items-center gap-3 px-8 py-4 bg-[#C9A96E] text-[#1A1A1A] font-semibold text-sm tracking-wider uppercase hover:bg-[#E2C99A] transition-all duration-300 rounded-sm"
              >
                Book Appointment
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-medium text-sm tracking-wide hover:border-[#C9A96E]/60 hover:text-[#C9A96E] transition-all duration-300 rounded-sm"
              >
                Our Services
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex items-center gap-8 mt-14">
              {[
                { num: '500+', label: 'Happy Clients' },
                { num: '6+', label: 'Years of Artistry' },
                { num: '3', label: 'Expert Stylists' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-display font-semibold text-[#C9A96E]"
                     style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {stat.num}
                  </p>
                  <p className="text-xs text-white/50 tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollDown}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40 hover:text-[#C9A96E] transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </button>
      </section>

      {/* ─── ABOUT STRIP ──────────────────────────────────────────────── */}
      <section className="bg-[#FDFBF7] py-24" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image mosaic */}
            <SectionReveal>
              <div className="grid grid-cols-2 gap-4 relative">
                <div className="aspect-[3/4] overflow-hidden rounded-sm">
                  <img
                    src="https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=450"
                    alt="Luxurious salon interior with elegant styling chairs"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <img
                      src="https://images.pexels.com/photos/8342801/pexels-photo-8342801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300"
                      alt="Natural hair styling with care and precision"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 overflow-hidden rounded-sm">
                    <img
                      src="https://images.pexels.com/photos/7195812/pexels-photo-7195812.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300"
                      alt="Premium salon products and styling station"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                </div>
                {/* Gold accent */}
                <div className="absolute -bottom-4 -left-4 w-20 h-20 border-2 border-[#C9A96E] rounded-sm z-0" />
              </div>
            </SectionReveal>

            {/* Text */}
            <SectionReveal>
              <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-4">
                Our Story
              </span>
              <h2
                id="about-heading"
                className="text-4xl lg:text-5xl font-display font-semibold text-[#1A1A1A] leading-tight mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                The Art of
                <br />
                <em>Beautiful Hair</em>
              </h2>
              <p className="text-[#1A1A1A]/60 leading-relaxed mb-4">{salonInfo.story}</p>
              <p className="text-[#1A1A1A]/60 leading-relaxed mb-8">{salonInfo.philosophy}</p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-[#1A1A1A] border-b border-[#C9A96E] pb-1 hover:text-[#C9A96E] transition-colors"
              >
                Meet Our Team
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────────────── */}
      <section
        className="py-24"
        style={{ background: '#F5F0E8' }}
        aria-labelledby="services-heading"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-3">
              What We Offer
            </span>
            <h2
              id="services-heading"
              className="text-4xl lg:text-5xl font-display font-semibold text-[#1A1A1A]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Our Services
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, i) => (
              <SectionReveal key={service.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white p-7 rounded-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-[#C9A96E]/10 hover:border-[#C9A96E]/30 h-full flex flex-col"
                >
                  <span className="text-[10px] tracking-[0.3em] text-[#C9A96E] uppercase font-medium mb-3 block">
                    {service.category}
                  </span>
                  <h3
                    className="text-lg font-display font-semibold text-[#1A1A1A] mb-3 leading-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#1A1A1A]/55 leading-relaxed flex-1 mb-5">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#C9A96E]/15">
                    <span className="text-xs text-[#1A1A1A]/40">{service.duration}</span>
                    <span className="text-sm font-semibold text-[#C9A96E]">{service.price}</span>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal className="text-center mt-12">
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] font-semibold text-sm tracking-wider uppercase hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 rounded-sm"
            >
              View All Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* ─── GALLERY STRIP ────────────────────────────────────────────── */}
      <section className="py-24 bg-[#1A1A1A]" aria-labelledby="gallery-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionReveal className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-3">
                Our Work
              </span>
              <h2
                id="gallery-heading"
                className="text-4xl lg:text-5xl font-display font-semibold text-white"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                The Lookbook
              </h2>
            </div>
            <Link
              to="/gallery"
              className="hidden sm:flex items-center gap-2 text-sm text-[#C9A96E] font-medium border-b border-[#C9A96E]/40 pb-1 hover:text-[#E2C99A] transition-colors"
            >
              View All <ArrowRight size={14} />
            </Link>
          </SectionReveal>

          {/* Masonry-ish grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
            {[
              { src: 'https://images.pexels.com/photos/8342801/pexels-photo-8342801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400', alt: 'Natural afro', tall: true },
              { src: 'https://images.pexels.com/photos/28383173/pexels-photo-28383173.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Braiding artistry', tall: false },
              { src: 'https://images.pexels.com/photos/6894346/pexels-photo-6894346.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400', alt: 'Styling session', tall: true },
              { src: 'https://images.pexels.com/photos/29057420/pexels-photo-29057420.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Editorial look', tall: false },
              { src: 'https://images.pexels.com/photos/30270928/pexels-photo-30270928.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Glamour styling', tall: false },
              { src: 'https://images.pexels.com/photos/7128576/pexels-photo-7128576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400', alt: 'Salon session', tall: false },
            ].map((img, i) => (
              <SectionReveal key={i}>
                <div className="group overflow-hidden rounded-sm relative cursor-pointer">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${img.tall ? 'h-80' : 'h-52'}`}
                  />
                  <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/30 transition-all duration-300" />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FDFBF7]" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-3">
              Client Love
            </span>
            <h2
              id="testimonials-heading"
              className="text-4xl lg:text-5xl font-display font-semibold text-[#1A1A1A]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              What They Say
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((t) => (
              <SectionReveal key={t.id}>
                <div className="bg-white p-8 rounded-sm border border-[#C9A96E]/10 hover:border-[#C9A96E]/30 hover:shadow-lg transition-all duration-500">
                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#C9A96E] text-[#C9A96E]" />
                    ))}
                  </div>
                  <p className="text-[#1A1A1A]/70 leading-relaxed mb-6 italic text-sm">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#E2C99A] flex items-center justify-center text-[#1A1A1A] text-xs font-semibold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1A1A]">{t.name}</p>
                      <p className="text-xs text-[#1A1A1A]/40">{t.date}</p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOOKING CTA ──────────────────────────────────────────────── */}
      <section
        className="py-28 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2418 100%)' }}
        aria-label="Book an appointment"
      >
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/uzuri-logo-bg.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <SectionReveal>
            <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-4">
              Ready?
            </span>
            <h2
              className="text-4xl lg:text-6xl font-display font-semibold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Your Transformation
              <br />
              <em className="shimmer-text">Starts Here</em>
            </h2>
            <p className="text-white/50 mb-10 text-lg">
              Book your appointment and experience the Uzuri difference.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#C9A96E] text-[#1A1A1A] font-semibold text-sm tracking-widest uppercase hover:bg-[#E2C99A] transition-all duration-300 rounded-sm"
            >
              Book Now <ArrowRight size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
}
