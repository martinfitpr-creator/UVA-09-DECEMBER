import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  Coins,
  Leaf,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PHONE_NUMBER } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';

const highlights = [
  { title: 'Quality Service', description: 'Care taken on every job.', Icon: Award },
  { title: 'Safe & Effective Products', description: 'Chosen to clean well.', Icon: Leaf },
  { title: 'On Time Delivery', description: 'We respect your schedule.', Icon: CalendarCheck },
  { title: 'Affordable Rates', description: 'Good value for homes and offices.', Icon: Coins },
];

const values = [
  { title: 'Reliability', description: 'We aim to arrive and deliver when we say we will.', Icon: CheckCircle2 },
  { title: 'Professionalism', description: 'We treat every client with courtesy.', Icon: Award },
  { title: 'Care', description: 'We handle your space and belongings with respect.', Icon: ShieldCheck },
  { title: 'Honesty', description: 'We keep our quotes and communication clear.', Icon: Sparkles },
];

const carpetSteps = ['We Collect', 'We Clean', 'We Deliver'];

export const WhyChooseUs: React.FC = () => (
  <div>
    <section className="relative isolate overflow-hidden bg-[#0F1A2E] pt-28 pb-14 text-white sm:pt-32 sm:pb-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/about-cleaning-hero.jpg')", filter: 'brightness(0.78)' }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0F1A2E]/25" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="mb-4 inline-block rounded-full border border-white/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          Proudly Serving Gauteng
        </span>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          Professional Cleaning, Thoughtfully Delivered.
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">
          UVA supports homes, workplaces and institutions across Gauteng with dependable cleaning, hygiene and pest-management services that help create cleaner, healthier spaces.
        </p>
      </div>
    </section>

    <section className="bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="overflow-hidden rounded-3xl">
          <img
            src="/images/hero-cleaning.jpg"
            alt="A freshly cleaned home"
            className="h-64 w-full object-cover sm:h-80"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div>
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-blue">Our Story</span>
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-3xl">
            Built on Hard Work. Driven by Excellence.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            UVA Cleaning and Pest Control Services (Pty) Ltd is a proudly South African cleaning and facilities-support company based in Amberfield, Centurion, Gauteng. What began with a straightforward goal—to deliver professional, reliable and detail-focused cleaning—has grown into a trusted partner for homes, businesses and public-sector organisations across Gauteng.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            We provide dependable, cost-effective cleaning, hygiene, pest-management and specialist support to residential, commercial, industrial and institutional clients. Our clients include government departments, municipalities, schools, hospitals, shopping centres, hotels and warehouses.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            We are committed to cleaner, healthier and safer environments, building lasting relationships through professionalism, integrity and attentive service.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            <span className="font-bold text-brand-blue">“Your Convenience. Our Priority.”</span> is our promise: flexible, reliable support that lets you focus on your work while we care for your environment.
          </p>
          <a
            href="/services"
            className="cta-blue mt-6 inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-extrabold"
          >
            Explore Our Services
          </a>
        </div>
      </div>
    </section>

    <section className="bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[auto_1fr] lg:gap-10 lg:px-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue lg:mx-0">
          <ShieldCheck size={34} aria-hidden="true" />
        </div>
        <div>
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-blue">
            Compliance &amp; Accreditation
          </span>
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-3xl">
            Fully Registered &amp; Compliant
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-gray-500 sm:text-base">
            A registered, compliant service provider you can confidently bring onto government, corporate and institutional sites.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-blue">Who We Help</span>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">Services for Different Spaces</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
            From everyday cleaning to specialist services, UVA offers options for a range of needs.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Homes',
              description: 'Residential, deep, carpet, upholstery, window and curtain cleaning for a fresher home.',
            },
            {
              title: 'Workplaces',
              description: 'Office, auditorium and estate maintenance services to help keep shared spaces clean.',
            },
            {
              title: 'Specialist Needs',
              description: 'Pest control, fumigation, laundry, hygiene services and cleaning products.',
            },
          ].map(({ title, description }) => (
            <article key={title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">Our Highlights</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {highlights.map(({ title, description, Icon }, idx) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-brand-blue/15 hover:shadow-md sm:p-6"
            >
              <div className="mb-4 inline-flex rounded-xl border border-blue-50 bg-blue-50/50 p-3 transition-colors group-hover:bg-brand-blue">
                <Icon className="text-brand-turquoise" size={26} />
              </div>
              <h2 className="mb-2 text-base font-bold leading-snug text-gray-900 sm:text-lg">{title}</h2>
              <p className="text-sm leading-relaxed text-gray-500">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
        <div className="max-w-3xl">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-blue">What We Do</span>
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-3xl">
            One Team for Many Jobs
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            Our services include house, office, window, carpet, upholstery and curtain cleaning, laundry, hygiene services, estate maintenance, and pest control and fumigation. We also offer cleaning products from 5L to 25L.
          </p>
        </div>
        <a
          href="/services"
          className="cta-blue inline-flex w-full items-center justify-center rounded-xl px-6 py-3.5 text-sm font-extrabold sm:w-auto"
        >
          View All Services
        </a>
      </div>
    </section>

    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-blue">How It Works</span>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">Loose Carpet Cleaning</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {carpetSteps.map((step, idx) => (
            <div key={step} className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-col sm:justify-center sm:p-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue text-sm font-extrabold text-white">
                {idx + 1}
              </span>
              <h3 className="text-base font-bold text-gray-900 sm:text-lg">{step}</h3>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm font-semibold text-brand-blue sm:text-base">
          Within 5 days, from R450.
        </p>
      </div>
    </section>

    <section className="bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {values.map(({ title, description, Icon }, idx) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
            >
              <Icon className="mb-4 text-brand-turquoise" size={27} />
              <h3 className="mb-2 text-base font-bold text-gray-900 sm:text-lg">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#0F1A2E] py-14 text-white sm:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Ready for a Cleaner, Healthier Space?
        </h2>
        <p className="mt-3 text-sm text-white/75 sm:text-base">Call or WhatsApp us for a free quote.</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="https://wa.me/27723907814"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-green inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp Us
          </a>
          <a
            href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
            className="cta-secondary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold"
          >
            <Phone size={18} />
            Call {PHONE_NUMBER}
          </a>
        </div>
      </div>
    </section>
  </div>
);
