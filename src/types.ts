export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  iconName: string;
  features: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  rating: number;
  comment: string;
  avatarUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  title: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  propertyType: string;
  serviceType: string;
  preferredDate: string;
  message: string;
}
