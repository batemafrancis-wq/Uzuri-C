import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('uzuri-cookies');
    if (!accepted) {
      setTimeout(() => setShow(true), 2000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('uzuri-cookies', 'accepted');
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem('uzuri-cookies', 'declined');
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4 }}
          role="dialog"
          aria-label="Cookie consent"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50"
        >
          <div className="bg-[#1A1A1A] border border-[#C9A96E]/20 rounded-sm p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-3">
              <p className="text-white text-sm font-semibold">We Use Cookies</p>
              <button
                onClick={decline}
                className="text-white/40 hover:text-white shrink-0"
                aria-label="Dismiss cookie banner"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-white/50 text-xs leading-relaxed mb-4">
              We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button
                onClick={accept}
                className="flex-1 py-2 bg-[#C9A96E] text-[#1A1A1A] text-xs font-semibold tracking-wide rounded-sm hover:bg-[#E2C99A] transition-colors"
              >
                Accept All
              </button>
              <button
                onClick={decline}
                className="flex-1 py-2 border border-white/20 text-white/60 text-xs font-medium rounded-sm hover:border-white/40 transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
