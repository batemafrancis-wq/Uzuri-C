import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

function AppRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname === '/admin';

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
            <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
            <Route path="/privacy" element={<PageTransition><PrivacyPage /></PageTransition>} />
            <Route path="/terms" element={<PageTransition><TermsPage /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </div>
      {!isAdmin && <Footer />}
      {/* Mobile spacing for sticky bottom CTA */}
      <div className="md:hidden h-16" aria-hidden="true" />
      <CookieBanner />
    </div>
  );
}

function PrivacyPage() {
  return (
    <main className="pt-24 pb-20 max-w-3xl mx-auto px-6">
      <h1 className="text-4xl font-display font-semibold text-[#1A1A1A] mb-8"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Privacy Policy</h1>
      <div className="prose text-[#1A1A1A]/70 space-y-4 text-sm leading-relaxed">
        <p><strong>Last updated:</strong> January 2025</p>
        <p>Uzuri Hair Salon ("we", "us", "our") is committed to protecting your personal information and your right to privacy. This policy explains how we collect, use, and protect your data when you visit our website.</p>
        <h2 className="text-lg font-semibold text-[#1A1A1A] mt-6">Information We Collect</h2>
        <p>We collect information you provide directly to us, such as your name, email address, phone number, and appointment details when you use our booking form.</p>
        <h2 className="text-lg font-semibold text-[#1A1A1A] mt-6">How We Use Your Information</h2>
        <p>We use your information to process bookings, communicate with you about your appointments, and improve our services. We do not sell your personal information to third parties.</p>
        <h2 className="text-lg font-semibold text-[#1A1A1A] mt-6">Contact Us</h2>
        <p>For privacy-related queries, contact us at hello@uzurisalon.com</p>
      </div>
    </main>
  );
}

function TermsPage() {
  return (
    <main className="pt-24 pb-20 max-w-3xl mx-auto px-6">
      <h1 className="text-4xl font-display font-semibold text-[#1A1A1A] mb-8"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Terms & Conditions</h1>
      <div className="prose text-[#1A1A1A]/70 space-y-4 text-sm leading-relaxed">
        <p><strong>Last updated:</strong> January 2025</p>
        <p>By using the Uzuri Hair Salon website and services, you agree to these terms and conditions.</p>
        <h2 className="text-lg font-semibold text-[#1A1A1A] mt-6">Appointments</h2>
        <p>Appointments must be cancelled or rescheduled at least 24 hours in advance. Late cancellations may incur a fee.</p>
        <h2 className="text-lg font-semibold text-[#1A1A1A] mt-6">Pricing</h2>
        <p>Prices are subject to change without notice. Quoted prices are starting prices and may vary based on hair length, density, and complexity of service.</p>
        <h2 className="text-lg font-semibold text-[#1A1A1A] mt-6">Contact</h2>
        <p>For any queries: hello@uzurisalon.com</p>
      </div>
    </main>
  );
}

function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
      <div className="text-center">
        <p className="text-[#C9A96E] text-xs tracking-widest uppercase mb-4">404</p>
        <h1 className="text-4xl font-display font-semibold text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Page Not Found
        </h1>
        <p className="text-[#1A1A1A]/50 mb-8">The page you're looking for doesn't exist.</p>
        <a href="/" className="px-6 py-3 bg-[#1A1A1A] text-white text-sm font-medium rounded-sm hover:bg-[#C9A96E] hover:text-[#1A1A1A] transition-all">
          Return Home
        </a>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
