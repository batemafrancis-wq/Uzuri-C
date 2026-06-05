import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeUp, stagger } from '../utils/animations';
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

export default function About() {
  const { team, salonInfo } = useStore();

  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section
        className="py-28 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2418 100%)' }}
      >
        <div className="absolute inset-0 opacity-5">
          <img src="/images/uzuri-logo-bg.png" alt="" aria-hidden className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-display font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            About <em className="shimmer-text">Uzuri</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed"
          >
            Uzuri means beauty and goodness in Swahili — and that is exactly what we strive to create every single day.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=560"
                  alt="Luxurious Uzuri salon interior"
                  className="w-full h-[500px] object-cover rounded-sm"
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#F5F0E8] rounded-sm -z-10" />
                <div className="absolute -top-4 -left-4 border-2 border-[#C9A96E] w-24 h-24 rounded-sm" />
                {/* Founded year badge */}
                <div className="absolute bottom-6 left-6 bg-[#1A1A1A] text-white px-5 py-4 rounded-sm">
                  <p className="text-3xl font-display font-bold text-[#C9A96E]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>2018</p>
                  <p className="text-xs text-white/50 tracking-widest uppercase">Founded</p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal>
              <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-4">
                Who We Are
              </span>
              <h2 className="text-4xl lg:text-5xl font-display font-semibold text-[#1A1A1A] leading-tight mb-6"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                A Sanctuary for
                <br />
                <em>Every Strand</em>
              </h2>
              <p className="text-[#1A1A1A]/60 leading-relaxed mb-5">{salonInfo.story}</p>
              <p className="text-[#1A1A1A]/60 leading-relaxed mb-8">{salonInfo.philosophy}</p>

              {/* Values */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: '✦', title: 'Precision', desc: 'Every cut crafted with intention' },
                  { icon: '♡', title: 'Care', desc: 'Your hair health comes first' },
                  { icon: '❋', title: 'Celebration', desc: 'All textures welcomed' },
                ].map((v) => (
                  <div key={v.title} className="text-center p-4 bg-[#F5F0E8] rounded-sm">
                    <span className="text-[#C9A96E] text-xl block mb-2">{v.icon}</span>
                    <p className="text-sm font-semibold text-[#1A1A1A] mb-1">{v.title}</p>
                    <p className="text-xs text-[#1A1A1A]/50">{v.desc}</p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Interior / Salon Gallery */}
      <section className="py-16 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: 'https://images.pexels.com/photos/7195799/pexels-photo-7195799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Salon wash station' },
              { src: 'https://images.pexels.com/photos/7195812/pexels-photo-7195812.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Reception and products' },
              { src: 'https://images.pexels.com/photos/7195811/pexels-photo-7195811.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Styling stations' },
              { src: 'https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400', alt: 'Main salon floor' },
            ].map((img, i) => (
              <SectionReveal key={i}>
                <div className="overflow-hidden rounded-sm group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-[#FDFBF7]" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase font-medium block mb-3">
              The Artists
            </span>
            <h2
              id="team-heading"
              className="text-4xl lg:text-5xl font-display font-semibold text-[#1A1A1A]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Meet the Team
            </h2>
          </SectionReveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.id}
                variants={fadeUp}
                className="group text-center"
              >
                <div className="relative overflow-hidden rounded-sm mb-6 aspect-[3/4]">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white/80 text-sm">{member.bio}</p>
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1A1A1A] mb-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  {member.name}
                </h3>
                <p className="text-[#C9A96E] text-xs tracking-wider uppercase mb-2">{member.title}</p>
                <p className="text-sm text-[#1A1A1A]/50">{member.specialty}</p>
                <p className="text-xs text-[#C9A96E]/70 mt-2">{member.instagram}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Press / Recognition */}
      <section className="py-16 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-8">As Seen In</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
            {['Vogue Africa', 'Glam Magazine', 'Nairobi Now', 'Hair Weekly', 'Style East Africa'].map((p) => (
              <span key={p} className="text-white font-display text-lg italic"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
