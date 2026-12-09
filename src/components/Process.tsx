import React from 'react';
import { processSteps } from '../data';
import { motion } from 'motion/react';
import { MessageSquareCode, Receipt, CalendarCheck, Sparkles } from 'lucide-react';

export const Process: React.FC = () => {
  const icons = [
    <MessageSquareCode className="text-brand-blue" size={24} />,
    <Receipt className="text-brand-turquoise" size={24} />,
    <CalendarCheck className="text-brand-blue" size={24} />,
    <Sparkles className="text-brand-turquoise animate-pulse" size={24} />,
  ];

  return (
    <section id="process" className="py-20 bg-white relative z-10 overflow-hidden">
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-turquoise/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="process-header">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest bg-brand-turquoise/20 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-brand-turquoise/40">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Our Spotless Process
          </h2>
        </div>

        {/* Timeline Grid (Desktop Horizontal, Mobile Vertical) */}
        <div className="relative mt-12" id="process-timeline">
          {/* Connecting Line Trail for Desktop */}
          <div className="hidden lg:block absolute top-12 left-1/8 right-1/8 h-1 bg-gradient-to-r from-brand-blue/30 via-brand-turquoise/35 to-brand-turquoise/30 -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-6 relative">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-4 relative group"
                id={`process-step-${step.step}`}
              >
                
                {/* Numeric & Icon Bubble */}
                <div className="relative shrink-0 flex items-center justify-center">
                  {/* Outer circle layout */}
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-gray-100 group-hover:border-brand-blue group-hover:shadow-md transition-all duration-300 flex items-center justify-center shadow-sm z-10 relative">
                    {icons[idx]}
                  </div>
                  
                  {/* Step Count Bubble Accent */}
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-brand-blue text-white font-black text-xs rounded-full flex items-center justify-center border-2 border-white shadow-sm z-20">
                    {step.step}
                  </span>
                </div>

                {/* Vertical Line Connector for Mobile */}
                {idx < processSteps.length - 1 && (
                  <div className="lg:hidden absolute top-16 left-8 bottom-[-40px] w-0.5 bg-gradient-to-b from-brand-blue/30 to-brand-turquoise/30" />
                )}

                {/* Text Block */}
                <div className="flex-1 lg:mt-3">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-brand-blue transition-colors leading-tight mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
