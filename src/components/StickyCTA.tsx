import React, { useState, useEffect } from 'react';
import { getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5" id="floating-cta-deck">
      
      {/* 1. Floating WhatsApp Conversion Widget (Always Visible) */}
      <div className="relative flex items-center group">

        {/* The green floating WA circle */}
        <a
          href={getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-whatsapp flex h-[60px] w-[60px] items-center justify-center rounded-full"
          aria-label="Chat on WhatsApp"
          id="floating-whatsapp-btn"
        >
          <WhatsAppIcon className="relative z-10 h-[34px] w-[34px]" />
        </a>
      </div>

      {/* 2. Back to Top Arrow Button (Scroll triggered) */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={scrollToTop}
            className="back-to-top hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full focus:outline-none md:flex"
            aria-label="Scroll to top"
            id="back-to-top-btn"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
      
    </div>
  );
};
