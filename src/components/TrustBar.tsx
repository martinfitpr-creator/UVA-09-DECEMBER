import React from 'react';
import { motion } from 'motion/react';
const stats = [
  { value: 'House', label: 'Cleaning' },
  { value: 'Office', label: 'Cleaning' },
  { value: 'Pest', label: 'Control' },
  { value: 'Carpet', label: 'Cleaning' },
];

const badges = [
  { icon: '✓', label: 'Quality Service' },
  { icon: '✓', label: 'Safe & Effective Products' },
  { icon: '✓', label: 'On Time Delivery' },
  { icon: '✓', label: 'Affordable Rates' },
];

export const TrustBar: React.FC = () => (
  <section
    id="trust-bar"
    className="relative bg-white border-b border-gray-100 overflow-hidden"
  >
    {/* Subtle top accent line */}
    <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-brand-blue via-brand-turquoise to-brand-blue opacity-60" />

    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-12">

      {/* ── Top row: rating + stat numbers ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-gray-100">

        {/* Brand tagline */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
          id="trustbar-tagline"
        >
          <span className="text-xl font-extrabold text-gray-900 leading-none">A Cleaner Space, A Healthier You</span>
        </motion.div>

        {/* Stat numbers */}
        <div className="flex items-center divide-x divide-gray-200" id="trustbar-stats">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col items-center px-5 sm:px-8 first:pl-0 last:pr-0"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-brand-blue leading-none">
                {s.value}
              </span>
              <span className="text-[10px] sm:text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1 text-center leading-tight">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Bottom row: trust badge cards ── */}
      <div className="flex flex-wrap gap-3 justify-center sm:justify-start" id="trustbar-badges">
        {badges.map((b, i) => (
          <motion.div
            key={b.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
            className="flex items-center gap-2.5 px-5 py-3 rounded-2xl border border-gray-200 bg-gray-50 hover:border-brand-turquoise/40 hover:bg-blue-50/30 hover:shadow-sm transition-all duration-200 cursor-default"
          >
            <span className="text-lg leading-none">{b.icon}</span>
            <span className="text-sm font-semibold text-gray-700">{b.label}</span>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);
