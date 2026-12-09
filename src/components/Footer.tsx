import React from 'react';
import { Logo } from './Logo';
import { PHONE_NUMBER, getWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE, servicesData } from '../data';
import { Phone, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const isSubPage = ['/contact', '/about', '/services'].includes(window.location.pathname.replace(/\/+$/, ''));
  const sectionHref = (section: string) => isSubPage ? `/#${section}` : `#${section}`;

  return (
    <footer className="bg-[#0F1A2E] text-gray-400 pt-16 pb-8 border-t border-gray-800 relative z-10 text-left" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          <div className="lg:col-span-5 space-y-6" id="footer-pitch">
            <Logo variant="light" size="sm" showText={true} />
            <div className="flex items-center gap-2.5 text-xs text-brand-turquoise font-bold bg-white/5 w-fit px-3 py-1.5 rounded-lg border border-white/10">
              <span>Professional, Reliable and Affordable</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4" id="footer-services">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-l-2 border-brand-turquoise pl-2.5">
              Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <a href={`/services#service-card-${service.id}`} className="hover:text-white transition-colors flex items-center gap-1 group">
                    <span>{service.title}</span>
                    <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4" id="footer-navigation">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-l-2 border-brand-turquoise pl-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                { name: 'Home', href: sectionHref('home') },
                { name: 'Services', href: '/services' },
                { name: 'About Us', href: '/about' },
                { name: 'FAQs', href: sectionHref('faq') },
                { name: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4" id="footer-contact-details">
            <h4 className="text-xs font-black text-white uppercase tracking-widest border-l-2 border-brand-turquoise pl-2.5">
              Contact
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li>
                <a href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} className="cta-secondary flex items-center gap-2 rounded-lg px-3 py-2 transition-colors">
                  <Phone size={14} className="text-brand-turquoise" />
                  <span>{PHONE_NUMBER}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-green flex items-center gap-2 rounded-lg px-3 py-2 font-bold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between text-xs font-semibold gap-4" id="footer-baseline">
          <span>© {year} UVA Cleaning and Pest Control Services (Pty) Ltd. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
};
