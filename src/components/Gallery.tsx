import React, { useState } from 'react';
import { galleryData, getWhatsAppLink } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Living Space' | 'Kitchen' | 'Bathroom' | 'Commercial' | 'Construction'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs: ('All' | 'Living Space' | 'Kitchen' | 'Bathroom' | 'Commercial' | 'Construction')[] = [
    'All',
    'Living Space',
    'Kitchen',
    'Bathroom',
    'Commercial',
    'Construction',
  ];

  // Filtered list
  const filteredImages = galleryData.filter((img) => {
    if (activeTab === 'All') return true;
    return img.category === activeTab;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIndex = lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIndex = lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIndex);
  };

  const handleEnquireWithPhoto = (title: string) => {
    const text = `Hi UVA. I would like a free quote for cleaning. Please contact me.`;
    window.open(getWhatsAppLink(text), '_blank');
  };

  return (
    <section id="gallery" className="py-20 bg-gray-50/50 scroll-mt-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12" id="gallery-header">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest bg-brand-turquoise/20 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-brand-turquoise/40">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Our Work Speaks Volumes
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-4 leading-relaxed">
            View images of different spaces. Hover on any image to zoom or click to expand.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10" id="gallery-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4.5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm ${
                activeTab === tab
                  ? 'bg-brand-turquoise text-brand-blue'
                  : 'bg-white text-gray-600 hover:text-brand-blue hover:bg-gray-100 border border-gray-100'
              }`}
              id={`tab-btn-${tab.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry-Inspired Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => (
              <motion.div
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-white shadow-sm border border-gray-100 cursor-pointer"
                onClick={() => setLightboxIndex(index)}
                id={`gallery-item-${img.id}`}
              >
                {/* Photo */}
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />

                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-brand-blue/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                  {/* Top Zoom Indicator */}
                  <div className="self-end p-2 bg-white/20 backdrop-blur-md rounded-xl border border-white/10">
                    <ZoomIn size={18} />
                  </div>

                  {/* Bottom Text */}
                  <div>
                    <span className="text-[10px] font-bold text-brand-turquoise bg-white px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {img.category}
                    </span>
                    <h3 className="text-base font-bold mt-2 tracking-tight">{img.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Overlay Drawer */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <>
            {/* Lighter backdrop for high focus */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.95 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-gray-950/98 z-55 flex items-center justify-center p-4 md:p-8"
              id="gallery-lightbox-overlay"
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 md:top-8 md:right-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all focus:outline-none"
                aria-label="Close Lightbox"
                id="lightbox-close-btn"
              >
                <X size={24} />
              </button>

              {/* Prev Button left */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all focus:outline-none hidden sm:block"
                aria-label="Previous Image"
                id="lightbox-prev-btn"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next Button right */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all focus:outline-none hidden sm:block"
                aria-label="Next Image"
                id="lightbox-next-btn"
              >
                <ChevronRight size={24} />
              </button>

              {/* Main Expanded Image Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()} // don't close when image is tapped
                className="max-w-4xl w-full flex flex-col items-center gap-4 relative"
                id="lightbox-image-box"
              >
                <img
                  src={filteredImages[lightboxIndex].imageUrl}
                  alt={filteredImages[lightboxIndex].title}
                  className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain border border-white/10"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle Card */}
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-full max-w-xl text-center text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-brand-turquoise uppercase tracking-widest block mb-0.5">
                      {filteredImages[lightboxIndex].category}
                    </span>
                    <h4 className="text-base font-bold leading-tight">{filteredImages[lightboxIndex].title}</h4>
                  </div>

                  {/* Contextual WA Enquiry Button */}
                  <button
                    onClick={() => {
                      handleEnquireWithPhoto(filteredImages[lightboxIndex].title);
                      setLightboxIndex(null);
                    }}
                    className="cta-green flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold"
                    id="lightbox-wa-enquire-btn"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Request Similar Clean</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};
