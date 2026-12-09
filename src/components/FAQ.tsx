import React, { useState } from 'react';
import { faqData } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1'); // open first one by default

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-gray-50/50 scroll-mt-16 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="faq-header">
          <span className="text-brand-blue text-xs font-bold uppercase tracking-widest bg-brand-turquoise/20 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-brand-turquoise/40">
            Common Inquiries
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-4 leading-relaxed">
            Have a question? Call or WhatsApp us for a free quote.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4" id="faq-accordion-list">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all ${
                  isOpen ? 'border-brand-blue shadow-md shadow-blue-50/40' : 'border-gray-100'
                }`}
                id={`faq-block-${item.id}`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => handleToggle(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none font-bold text-sm sm:text-base text-gray-900 select-none cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${item.id}`}
                >
                  <span className="pr-4 flex items-center gap-2.5">
                    <HelpCircle size={18} className="text-brand-blue shrink-0 hidden sm:block" />
                    <span>{item.question}</span>
                  </span>
                  
                  {/* Plus/Minus Indicator */}
                  <span className={`p-1.5 rounded-lg shrink-0 transition-all duration-300 ${
                    isOpen ? 'bg-brand-turquoise text-brand-blue rotate-180' : 'bg-gray-50 text-gray-500'
                  }`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                      id={`faq-content-box-${item.id}`}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-gray-50">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
