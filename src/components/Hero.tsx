import React, { useEffect, useRef, useState } from 'react';
import { getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '../data';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { servicesData } from '../data';

const heroImg = '/images/hero-cleaning.jpg';

/* ─── Main Hero ───────────────────────────────────────────────── */
export const Hero: React.FC = () => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger immediately — hero is always above the fold
    setInView(true);
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex flex-col overflow-hidden"
      style={{ height: '100dvh', minHeight: '100svh' }}
    >
      {/* ── Full-bleed hero image ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Cleaning a marble table"
          className="w-full h-full object-cover hero-img-pos"
          fetchPriority="high"
          decoding="async"
        />
        {/* Desktop gradient: dark left → clear right */}
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background: `linear-gradient(
              90deg,
              rgba(15,26,46,0.80) 0%,
              rgba(15,26,46,0.60) 30%,
              rgba(15,26,46,0.25) 60%,
              rgba(15,26,46,0.05) 100%
            )`
          }}
        />
        {/* Mobile gradient: stronger overall so text is clearly readable */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background: `linear-gradient(
              180deg,
              rgba(15,26,46,0.45) 0%,
              rgba(15,26,46,0.62) 40%,
              rgba(15,26,46,0.75) 75%,
              rgba(15,26,46,0.85) 100%
            )`
          }}
        />
        {/* Bottom fade for strip legibility */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F1A2E]/60 to-transparent" />
      </div>

      {/* ── Subtle decorative blobs ── */}
      <div className="absolute top-24 left-[38%] w-[320px] h-[320px] rounded-full bg-brand-turquoise/8 blur-3xl pointer-events-none z-[1]" />
      <div className="absolute bottom-20 left-8 w-[200px] h-[200px] rounded-full bg-brand-blue/12 blur-2xl pointer-events-none z-[1]" />

      {/* ── Content column ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-10 md:pt-32 flex-1 flex items-center">
        <div style={{ maxWidth: 580 }}>

          {/* ── Apple-style micro badge ── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 shadow-xl"
            style={{
              background: 'rgba(255,255,255,0.10)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
            id="hero-micro-badge"
          >
            <span className="text-white text-xs font-semibold tracking-wide">Professional, Reliable and Affordable</span>
          </motion.div>

          {/* ── Headline ── */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-extrabold text-white tracking-tight mb-7"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 3.75rem)', lineHeight: 1.07 }}
            id="hero-main-headline"
          >
            <span className="block md:inline">Come Home To</span>{' '}
            <span className="whitespace-nowrap md:whitespace-normal">
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #22C7DD 0%, #76E6F2 100%)' }}
              >
                Spotless
              </span>
              {' '}Living.
            </span>
          </motion.h1>

          {/* ── Subheadline ── */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.17 }}
            className="text-white leading-relaxed mb-9 [text-shadow:0_1px_3px_rgba(0,0,0,0.75)]"
            style={{ fontSize: '1.0625rem', maxWidth: 620 }}
            id="hero-subheadline"
          >
            <span className="mb-1 block text-white md:hidden">
              Professional cleaning and pest control for homes and offices.
            </span>
            <span className="text-white text-sm font-medium mt-2 inline-block">
              A Cleaner Space, A Healthier You.
            </span>
            <br />
            <span className="text-[#CBD5E1] md:text-white text-sm font-semibold mt-1 inline-block">
              Quality service · Safe &amp; effective products · Affordable rates
            </span>
          </motion.p>

          {/* ── CTA Buttons ── */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="flex flex-col md:flex-row items-stretch md:items-center gap-3.5 mb-9"
            id="hero-cta-group"
          >
            {/* PRIMARY — WhatsApp (dominant) */}
            <a
              href={getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-blue hero-mobile-book flex w-full items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm font-extrabold md:w-auto"
              id="hero-primary-whatsapp-cta"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span className="md:hidden">Book Now</span>
              <span className="hidden md:inline">Request a Quote</span>
              <ChevronRight size={16} className="opacity-70" />
            </a>

            {/* SECONDARY — muted glass */}
            <a
              href="/services"
              className="cta-secondary flex w-full items-center justify-center gap-2 rounded-2xl px-7 py-4 text-sm font-semibold md:w-auto"
              id="hero-secondary-services-cta"
            >
              Explore Services
            </a>
          </motion.div>

        </div>
      </div>

      {/* ── UVA services strip — scrolling marquee ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-0 inset-x-0 z-10 border-t border-white/10 overflow-hidden"
        style={{ background: 'rgba(15,26,46,0.78)', backdropFilter: 'blur(8px)' }}
        id="hero-services-strip"
      >
        <div className="hidden md:flex items-center py-3 px-6 gap-4">
          {/* Static label */}
          <span className="text-brand-turquoise text-[10px] font-bold uppercase tracking-widest shrink-0 pr-4 border-r border-white/15">
            UVA Services
          </span>

          {/* Scrolling track — duplicated for seamless loop */}
          <div className="overflow-hidden flex-1">
            <div className="flex animate-marquee whitespace-nowrap">
              {/* First set */}
              {servicesData.map((service) => (
                <span
                  key={`a-${service.id}`}
                  className="text-white/90 text-xs font-semibold shrink-0 px-8 border-r border-white/15 last:border-r-0"
                >
                  {service.title}
                </span>
              ))}
              {/* Duplicate for seamless loop */}
              {servicesData.map((service) => (
                <span
                  key={`b-${service.id}`}
                  className="text-white/65 text-xs font-semibold shrink-0 px-8 border-r border-white/15 last:border-r-0"
                >
                  {service.title}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex md:hidden items-center py-3 px-4 gap-3">
          <span className="text-brand-turquoise text-[10px] font-bold uppercase tracking-widest shrink-0 pr-3 border-r border-white/15">
            OUR SERVICES
          </span>
          <div className="overflow-hidden flex-1">
            <div className="flex animate-marquee whitespace-nowrap">
              {['House Cleaning', 'Office Cleaning', 'Carpet Cleaning', 'Upholstery', 'Windows', 'Pest Control', 'House Cleaning', 'Office Cleaning', 'Carpet Cleaning', 'Upholstery', 'Windows', 'Pest Control'].map((service, index) => (
                <span
                  key={`${service}-${index}`}
                  className="text-white/90 text-xs font-semibold shrink-0 px-4 border-r border-white/15 last:border-r-0"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

    </section>
  );
};
