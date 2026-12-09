import React from 'react';
import { statsData } from '../data';
import { motion } from 'motion/react';
import { Award, Building2, Home, Bug } from 'lucide-react';

export const Stats: React.FC = () => {
  const icons = [
    <Home className="text-brand-blue" size={24} />,
    <Award className="text-brand-turquoise" size={24} />,
    <Building2 className="text-brand-blue" size={24} />,
    <Bug className="text-brand-turquoise" size={24} />,
  ];

  return (
    <section className="bg-white py-12 border-y border-gray-100 relative z-10" id="stats-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl hover:bg-blue-50/30 transition-all group"
              id={`stat-card-${idx}`}
            >
              {/* Stat Icon Wrapper */}
              <div className="p-3 bg-gray-50 group-hover:bg-white rounded-xl transition-colors shadow-sm group-hover:shadow-md shrink-0 border border-gray-100">
                {icons[idx]}
              </div>

              {/* Stat Text */}
              <div className="text-center sm:text-left flex flex-col justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mt-1 block">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
