import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { PHONE_NUMBER, getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isSubPage = ['/contact', '/about', '/services'].includes(window.location.pathname.replace(/\/+$/, ''));
  const sectionHref = (section: string) => isSubPage ? `/#${section}` : `#${section}`;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: sectionHref('home') },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href={sectionHref('home')} className="focus:outline-none" id="nav-logo-link">
            <Logo size="sm" variant="light" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-colors relative group py-2.5 ${
                  isScrolled
                    ? 'text-white hover:text-brand-turquoise'
                    : 'text-white/85 hover:text-white'
                }`}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-turquoise transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4" id="desktop-ctas">
            {/* Phone Button */}
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
              className="cta-secondary flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold"
              id="header-phone-cta"
            >
              <Phone size={16} />
              <span>{PHONE_NUMBER}</span>
            </a>

            {/* WhatsApp CTA */}
            <a
              href={getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-blue flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold"
              id="header-whatsapp-cta"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Request a Quote</span>
            </a>
          </div>

          {/* Hamburger Menu Icon */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
              className="header-mobile-phone flex h-9 w-9 items-center justify-center rounded-full md:hidden"
              aria-label={`Call ${PHONE_NUMBER}`}
              id="mobile-header-phone-cta"
            >
              <Phone size={17} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide Over */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#0F1A2E] z-40 lg:hidden"
              id="mobile-menu-overlay"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 p-6 shadow-2xl flex flex-col lg:hidden justify-between border-l border-gray-100"
              id="mobile-menu-drawer"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-6">
                  <Logo size="sm" />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-gray-500 hover:text-brand-blue hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
                    id="close-mobile-menu-btn"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col gap-1.5" id="mobile-nav-links">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-base font-semibold text-gray-800 hover:text-brand-blue px-3 py-3 rounded-lg hover:bg-blue-50/50 transition-all"
                      id={`mobile-nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-gray-100 pt-6 flex flex-col gap-4">
                {/* Phone Call Mobile Link */}
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                  className="cta-secondary flex items-center justify-center gap-3 rounded-xl py-3.5 font-bold"
                  id="mobile-drawer-phone-cta"
                >
                  <Phone size={18} />
                  <span>Call {PHONE_NUMBER}</span>
                </a>

                {/* WhatsApp Chat Mobile Link */}
                <a
                  href={getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-blue flex items-center justify-center gap-3 rounded-xl py-3.5 font-bold"
                  id="mobile-drawer-whatsapp-cta"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Request a Quote</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
