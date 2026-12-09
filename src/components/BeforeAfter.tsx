import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Sparkles } from 'lucide-react';

export const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section id="before-after" className="py-20 bg-gray-50/30 scroll-mt-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="before-after-header">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest bg-brand-turquoise/20 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-brand-turquoise/40">
            Before &amp; After
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            A Cleaner Space, A Healthier You.
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-4 leading-relaxed">
            Drag the divider to compare the cleaning images.
          </p>
        </div>

        {/* Drag Slider Container */}
        <div className="max-w-4xl mx-auto" id="slider-container-wrapper">
          <div
            ref={containerRef}
            className="relative h-[300px] sm:h-[450px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white select-none cursor-ew-resize"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            id="before-after-slider-box"
          >
            {/* After State — right half of the original image */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src="/images/airbnb-before-after.jpg"
                alt="Living room after cleaning"
                className="absolute inset-y-0 right-0 h-full w-[200%] max-w-none object-cover select-none pointer-events-none"
                style={{ objectPosition: 'right center' }}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              {/* After label */}
              <div
                className={`absolute top-4 right-4 bg-brand-turquoise/90 backdrop-blur-md text-brand-blue font-bold text-xs px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 z-10 transition-opacity duration-200 ${
                  sliderPosition > 82 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <Sparkles size={12} className="animate-pulse" />
                <span>AFTER CLEANING</span>
              </div>
            </div>

            {/* Before State — left half of the original image */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <div className="relative w-full h-full">
                <img
                  src="/images/airbnb-before-after.jpg"
                  alt="Living room before cleaning"
                  className="absolute inset-y-0 left-0 h-full w-[200%] max-w-none object-cover select-none pointer-events-none"
                  style={{ objectPosition: 'left center' }}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Before label */}
                <div className="absolute top-4 left-4 bg-gray-800/95 backdrop-blur-md text-gray-200 font-bold text-xs px-3 py-1.5 rounded-full shadow-md z-10">
                  <span>BEFORE CLEANING</span>
                </div>
              </div>
            </div>

            {/* Split Handle Divider Line */}
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Handle Circle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-2xl border-4 border-brand-turquoise flex items-center justify-center pointer-events-auto transition-transform duration-200 hover:scale-110 active:scale-95">
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-bold text-brand-blue">◀</span>
                  <span className="text-[10px] font-bold text-brand-blue">▶</span>
                </div>
              </div>
            </div>

            {/* Instructional Overlay Tip */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#0F1A2E]/85 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-semibold flex items-center gap-1.5 pointer-events-none opacity-90 z-10">
              <HelpCircle size={14} className="text-brand-turquoise" />
              <span>Drag handle left or right to compare</span>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-4 font-medium">
            Cleaning comparison
          </p>
        </div>

      </div>
    </section>
  );
};
