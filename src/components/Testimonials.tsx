import React from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'motion/react';
import reviewsData from '../reviews.json';

type Review = {
  name: string;
  area: string;
  service: string;
  comment: string;
};

const reviews: Review[] = reviewsData;

export const Testimonials: React.FC = () => {
  if (reviews.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-16 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-turquoise">
            Customer Feedback
          </span>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-blue sm:text-4xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.article
              key={`${review.name}-${index}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <Quote className="mb-4 text-brand-turquoise" size={24} aria-hidden="true" />
              <p className="text-gray-800">{review.comment}</p>
              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="font-bold text-gray-800">{review.name}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {review.area} · {review.service}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
