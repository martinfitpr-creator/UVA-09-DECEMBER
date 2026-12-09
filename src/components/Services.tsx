import React from 'react';
import { servicesData, getWhatsAppLink } from '../data';
import { motion } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesProps {
  isPage?: boolean;
}

export const Services: React.FC<ServicesProps> = ({ isPage = false }) => {
  const handleBookService = (serviceTitle: string) => {
    const text = `Hi UVA. I would like a free quote for ${serviceTitle}. Please contact me.`;
    window.open(getWhatsAppLink(text), '_blank');
  };
  const visibleServices = isPage ? servicesData : servicesData.slice(0, 3);
  const Heading = isPage ? 'h1' : 'h2';

  return (
    <section id="services" className={`${isPage ? 'pb-20' : 'py-20'} bg-gray-50/50 scroll-mt-16 relative z-10`}>
      {/* Section Header */}
      <div
        className={`relative isolate text-center ${isPage ? 'mb-16 pt-28 pb-14 sm:pt-32 sm:pb-16' : 'mx-auto mb-16 max-w-2xl'}`}
        id="services-header"
      >
        {isPage && (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-cover bg-center"
              style={{ backgroundImage: "url('/images/services-hero.jpg')", filter: 'brightness(0.78)' }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[#0F1A2E]/25"
            />
          </>
        )}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className={`text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-3 border ${
            isPage
              ? 'border-white/40 bg-white/10 text-white backdrop-blur-sm'
              : 'text-brand-blue bg-brand-turquoise/20 border-brand-turquoise/40'
          }`}>
            Cleaning & Pest Control
          </span>
          <Heading className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${isPage ? 'text-white' : 'text-black'}`}>
            {isPage ? 'Professional Cleaning & Pest Control Services' : 'Clean Homes, Clean Offices, Healthy Spaces!'}
          </Heading>
          <p className={`text-sm sm:text-base mt-4 leading-relaxed ${isPage ? 'text-white/90' : 'text-gray-500'}`}>
            {isPage
              ? 'Explore our cleaning, hygiene and pest control services, and get in touch for a quote tailored to your needs.'
              : 'Professional cleaning and pest control for homes and offices.'}
          </p>
        </div>

      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid max-w-6xl mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {visibleServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-white rounded-2xl shadow-lg shadow-slate-900/10 border border-gray-200 hover:shadow-xl hover:shadow-brand-blue/15 hover:border-brand-blue/25 transition-all flex flex-col justify-between group scroll-mt-28"
              id={`service-card-${service.id}`}
            >
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 min-h-[48px]">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2 mb-6 border-t border-gray-100 pt-4">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Conversion Buttons */}
                <div className="flex items-center">
                  <button
                    onClick={() => handleBookService(service.title)}
                    className="cta-blue inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-extrabold"
                    id={`book-service-${service.id}`}
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>Request a Quote</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {!isPage && (
          <div className="mt-10 text-center">
            <a href="/services" className="cta-blue inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-extrabold">
              View All Services
            </a>
          </div>
        )}
      </div>

    </section>
  );
};
