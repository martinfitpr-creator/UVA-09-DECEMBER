import { ServiceItem, WhyChooseUsItem, ProcessStep, FAQItem, GalleryItem } from './types';

export const PHONE_NUMBER = '072 390 7814';
export const WHATSAPP_PHONE = '27723907814';

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Hi UVA. I would like a free quote for your cleaning or pest control services. Please contact me.';

export const statsData = [
  { value: 'Home', label: 'Cleaning', suffix: '' },
  { value: 'Office', label: 'Cleaning', suffix: '' },
  { value: 'Pest', label: 'Control', suffix: '' },
  { value: 'Carpet', label: 'Cleaning', suffix: '' },
];

const serviceDescriptions: Record<string, string> = {
  upholstery: 'Sofas, couches and mattresses.',
  residential: 'House and residential cleaning.',
  office: 'Office cleaning.',
  windows: 'Window cleaning.',
  carpets: 'Carpet and rug cleaning. Loose carpet collection, cleaning and delivery within 5 days, from R450.',
  deep: 'Deep cleaning.',
  curtains: 'Curtain cleaning and steaming.',
  estate: 'Estate maintenance.',
  pest: 'Pest control and fumigation.',
  hygiene: 'Hygiene services.',
  deco: 'Deco and catering equipment cleaning.',
  laundry: 'Laundry services.',
  products: 'Cleaning products in 5L to 25L sizes.',
  auditorium: 'Auditorium cleaning.',
};

const serviceFeatures: Record<string, string[]> = {
  upholstery: ['Sofas and couches', 'Mattresses', 'Fabric upholstery'],
  residential: ['Living areas and bedrooms', 'Kitchens and bathrooms', 'Routine or once-off cleaning'],
  office: ['Workstations and shared areas', 'Kitchens and washrooms', 'Reception and meeting rooms'],
  windows: ['Interior glass', 'Exterior windows', 'Frames and window sills'],
  carpets: ['Carpets and rugs', 'Loose carpet collection and delivery within 5 days', 'From R450'],
  deep: ['Detailed cleaning of high-use areas', 'Hard-to-reach surfaces', 'Kitchens and bathrooms'],
  curtains: ['Curtain and drape cleaning', 'Curtain steaming', 'Fabric care options'],
  estate: ['Entrances and common areas', 'Corridors and clubhouses', 'Parking and refuse areas'],
  pest: ['Pest control treatments', 'Fumigation services', 'Options for homes and workplaces'],
  hygiene: ['Hygiene service options', 'Washroom and shared-space hygiene', 'Options for your premises'],
  deco: ['Décor items', 'Catering equipment', 'Cleaning for event and hospitality use'],
  laundry: ['Clothing', 'Household linen', 'Laundry service options'],
  products: ['Cleaning products in 5L sizes', 'Cleaning products in 25L sizes', 'Ask us about available products'],
  auditorium: ['Seating and shared surfaces', 'Floors and aisles', 'Stages and presentation areas'],
};

const serviceEntries = [
  ['upholstery', 'Upholstery Cleaning', 'SparklesIcon'],
  ['residential', 'House & Residential Cleaning', 'HomeIcon'],
  ['office', 'Office Cleaning', 'Building2Icon'],
  ['windows', 'Window Cleaning', 'SparklesIcon'],
  ['carpets', 'Carpet & Rug Cleaning', 'SparklesIcon'],
  ['deep', 'Deep Cleaning', 'SparklesIcon'],
  ['curtains', 'Curtain Cleaning & Steaming', 'SparklesIcon'],
  ['estate', 'Estate Maintenance', 'Building2Icon'],
  ['pest', 'Pest Control & Fumigation', 'SparklesIcon'],
  ['hygiene', 'Hygiene Services', 'SparklesIcon'],
  ['deco', 'Deco & Catering Equipment Cleaning', 'SparklesIcon'],
  ['laundry', 'Laundry Services', 'SparklesIcon'],
  ['products', 'UVA Cleaning Products', 'SparklesIcon'],
  ['auditorium', 'Auditorium Cleaning', 'Building2Icon'],
];

export const servicesData: ServiceItem[] = serviceEntries.map(([id, title, iconName]) => {
  const description = serviceDescriptions[id];

  return {
    id,
    title,
    description,
    detailedDescription: description,
    iconName,
    features: serviceFeatures[id],
  };
});

export const whyChooseUsData: WhyChooseUsItem[] = [
  {
    id: 'quality',
    title: 'Quality Service',
    description: 'Professional cleaning and pest control for homes and offices.',
    iconName: 'AwardIcon',
  },
  {
    id: 'safe-effective',
    title: 'Safe & Effective Products',
    description: 'Safe and effective products.',
    iconName: 'LeafIcon',
  },
  {
    id: 'on-time',
    title: 'On Time Delivery',
    description: 'On time delivery.',
    iconName: 'CalendarIcon',
  },
  {
    id: 'affordable',
    title: 'Affordable Rates',
    description: 'Affordable rates.',
    iconName: 'CoinsIcon',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Contact Us',
    description: 'Tell us which cleaning or pest control service you need.',
  },
  {
    step: 2,
    title: 'Request a Free Quote',
    description: 'Send your requirements by WhatsApp or use the quote form.',
  },
  {
    step: 3,
    title: 'Arrange Your Service',
    description: 'Contact UVA to discuss a suitable date and service details.',
  },
  {
    step: 4,
    title: 'Enjoy a Cleaner Space',
    description: 'A Cleaner Space, A Healthier You.',
  },
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    category: 'Living Space',
    title: 'Living Space',
  },
  {
    id: 'gal-2',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    category: 'Kitchen',
    title: 'Kitchen',
  },
  {
    id: 'gal-3',
    imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800',
    category: 'Bathroom',
    title: 'Bathroom',
  },
  {
    id: 'gal-4',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    category: 'Commercial',
    title: 'Office',
  },
  {
    id: 'gal-5',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    category: 'Living Space',
    title: 'Living Space',
  },
  {
    id: 'gal-6',
    imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800',
    category: 'Construction',
    title: 'Interior Space',
  },
];

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How much do your services cost?',
    answer: 'Loose carpet cleaning is from R450. For other services, contact us on WhatsApp for a free quote.',
  },
  {
    id: 'faq-2',
    question: 'What services do you offer?',
    answer: 'UVA offers cleaning, pest control and fumigation, hygiene services, laundry services, cleaning products, and estate maintenance. See the Services section for the full list.',
  },
  {
    id: 'faq-3',
    question: 'How do I request a quote?',
    answer: 'Call or WhatsApp UVA on 072 390 7814 to request a free quote.',
  },
  {
    id: 'faq-4',
    question: 'How long does loose carpet cleaning take?',
    answer: 'We collect, clean and deliver your loose carpet within 5 days.',
  },
];
