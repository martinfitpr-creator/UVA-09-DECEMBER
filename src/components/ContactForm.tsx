import React, { useState } from 'react';
import { PHONE_NUMBER, getWhatsAppLink, servicesData } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Send, Sparkles } from 'lucide-react';
import { QuoteFormData } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    phone: '',
    email: '',
    propertyType: 'House / Residential',
    serviceType: 'House & Residential Cleaning',
    preferredDate: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleSendWAAfterSubmit = () => {
    const text = `Hi UVA. I would like a free quote.

My Details:
• Name: ${formData.name}
• Phone: ${formData.phone}
• Email: ${formData.email}
• Property: ${formData.propertyType}
• Service: ${formData.serviceType}
• Date: ${formData.preferredDate || 'As soon as possible'}
• Message: ${formData.message || 'None'}

Please contact me about this quote request.`;

    window.open(getWhatsAppLink(text), '_blank');
    setIsSubmitted(false); // reset
    setFormData({
      name: '',
      phone: '',
      email: '',
      propertyType: 'House / Residential',
      serviceType: 'House & Residential Cleaning',
      preferredDate: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 bg-white scroll-mt-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="contact-header">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Get Your Free Quote Today
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-4 leading-relaxed">
            Fill out the form and send your free quote request to UVA on WhatsApp.
          </p>
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12" id="contact-content-grid">
          
          {/* Left Column: Premium Quote Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm flex flex-col justify-center" id="contact-form-box">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="quote-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 text-left"
                  id="quote-request-form"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Request a Custom Quote</h3>
                  <p className="text-xs text-gray-400 mb-5 leading-normal">Add your contact details and service requirements, then send them to UVA on WhatsApp.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-gray-700 uppercase">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        id="form-name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm transition-all bg-gray-50/20"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-gray-700 uppercase">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        id="form-phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm transition-all bg-gray-50/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        id="form-email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm transition-all bg-gray-50/20"
                      />
                    </div>

                    {/* Property Type Selection */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="propertyType" className="text-xs font-bold text-gray-700 uppercase">Property Type</label>
                      <select
                        name="propertyType"
                        id="form-propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm bg-white transition-all cursor-pointer"
                      >
                        <option value="House / Residential">House / Residential</option>
                        <option value="Office">Office</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Cleaning Service Type */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="serviceType" className="text-xs font-bold text-gray-700 uppercase">Select Service</label>
                      <select
                        name="serviceType"
                        id="form-serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm bg-white transition-all cursor-pointer"
                      >
                        {servicesData.map((service) => (
                          <option key={service.id} value={service.title}>{service.title}</option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Date */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="preferredDate" className="text-xs font-bold text-gray-700 uppercase">Preferred Date</label>
                      <input
                        type="date"
                        name="preferredDate"
                        id="form-preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm bg-white transition-all cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-gray-700 uppercase">Additional Instructions / Special Requests</label>
                    <textarea
                      name="message"
                      id="form-message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Add any details about the service you need."
                      className="px-4 py-3 rounded-xl border border-gray-150 focus:border-brand-blue focus:outline-none text-sm transition-all bg-gray-50/20"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="cta-green flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-extrabold sm:text-base"
                    id="submit-quote-form-btn"
                  >
                    <Send size={18} />
                    <span>Get My Free Quote</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="quote-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 px-4 flex flex-col items-center justify-center space-y-6"
                  id="form-success-box"
                >
                  <div className="w-16 h-16 bg-blue-100 text-brand-blue rounded-full flex items-center justify-center shadow-inner">
                    <Sparkles size={28} className="animate-pulse" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold text-gray-900">Your Quote Request Is Ready</h3>
                    <p className="text-sm text-gray-500 max-w-md leading-relaxed">
                      Thank you, <strong className="text-gray-900">{formData.name}</strong>. Send your details to UVA on WhatsApp to request your free quote.
                    </p>
                  </div>

                  <div className="bg-blue-50/60 p-5 rounded-2xl border border-blue-50 max-w-md">
                    <p className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2">Send Your Quote Request</p>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">
                      Share your service requirements directly with UVA on WhatsApp.
                    </p>
                    
                    <button
                      onClick={handleSendWAAfterSubmit}
                      className="cta-green flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold sm:text-sm"
                      id="success-whatsapp-send"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Send Summary to WhatsApp</span>
                    </button>
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-semibold text-gray-400 hover:text-brand-blue hover:underline"
                  >
                    Go Back & Edit Form
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact Metadata Card & Maps Placeholder (5 cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between" id="contact-details-box">
            
            {/* 1. Quick Info Card */}
            <div className="bg-gray-50/50 rounded-3xl p-6 sm:p-7 border border-gray-100 text-left space-y-6" id="info-details-card">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Direct Contact Details</h3>
              <p className="text-xs text-gray-400">Call or WhatsApp us for a free quote.</p>

              <div className="space-y-4">
                {/* Phone row */}
                <a href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} className="contact-phone-link flex items-center gap-4 rounded-xl p-2 transition-all group">
                  <div className="p-3 bg-blue-50 text-brand-blue group-hover:bg-brand-turquoise group-hover:text-brand-blue rounded-xl transition-all">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Phone Line</p>
                    <p className="text-sm font-bold text-gray-800 leading-none">{PHONE_NUMBER}</p>
                  </div>
                </a>

                {/* WhatsApp Row */}
                <a href={getWhatsAppLink(formData.message || 'Hi UVA. I would like a free quote.')} target="_blank" rel="noopener noreferrer" className="cta-green flex items-center gap-4 rounded-xl p-2 transition-all group">
                  <div className="rounded-xl bg-white/15 p-3 text-white transition-all">
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="mb-1 text-[10px] font-bold uppercase leading-none tracking-widest text-white/80">WhatsApp Live Desk</p>
                    <p className="text-sm font-bold leading-none text-white">072 390 7814</p>
                  </div>
                </a>
              </div>

              <div className="border-t border-gray-150 pt-5 space-y-3">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wide text-gray-700">
                  <Phone size={14} className="text-brand-blue" />
                  <span>Call or WhatsApp</span>
                </div>
                <div className="text-xs text-gray-500 font-semibold pl-6">
                  Request a free quote for cleaning and pest control services.
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm h-64 relative flex items-center justify-center p-8 text-center" id="contact-service-area">
              <div className="max-w-xs">
                <p className="text-lg font-bold text-gray-900 mb-2">Service Availability</p>
                <p className="text-sm text-gray-500">Contact UVA to confirm service availability in your area.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
