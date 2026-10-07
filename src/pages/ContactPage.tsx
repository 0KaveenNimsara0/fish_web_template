import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CornerAccents } from '../components/common/CornerAccents';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'How are species taxonomies and profiles verified?',
    answer: 'All scientific names, families, geographic distributions, and dietary classifications on AQUORA are referenced against authoritative marine databases including WoRMS (World Register of Marine Species) and FishBase.'
  },
  {
    question: 'Does AQUORA engage in live animal sales or specimen trade?',
    answer: 'No. AQUORA is strictly an educational discovery and conservation platform. We do not sell live animals, nor do we promote wild specimen collection. We encourage habitat preservation and sustainable captive breeding initiatives.'
  },
  {
    question: 'How do the field expeditions maintain eco-certification?',
    answer: 'All featured experiences adhere to strict no-contact wildlife protocols, eco-certified reef guides, mandatory reef-safe sunscreen requirements, and carbon-neutral boat operations.'
  },
  {
    question: 'Can educators and researchers use AQUORA content?',
    answer: 'Yes! Educational institutions and conservation researchers are welcome to use our species dossiers and interactive depth strata diagrams for non-commercial educational instruction.'
  }
];

export const ContactPage: React.FC = () => {
  useDocumentTitle('Contact AQUORA | Inquiries & FAQ');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const validate = () => {
    const errs: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email format (e.g. user@domain.com).';
    }
    if (!formData.subject.trim()) errs.subject = 'Please specify a subject.';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Please provide at least 10 characters in your message.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="relative mb-16 bg-[#071C25]/60 border border-[#0B5363]/60 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md overflow-hidden">
        <CornerAccents size={16} color="#64D8E5" />

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Syne'] text-[#F5FAFC] tracking-tight">
            Connect With AQUORA
          </h1>

          <p className="text-sm sm:text-base text-[#A7BDC6] mt-4 leading-relaxed">
            Have questions regarding marine research collaboration, field expedition details, or educational curriculum access? Send us a dispatch below.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7 bg-[#071C25]/75 border border-[#0B5363]/75 rounded-3xl p-6 sm:p-10 backdrop-blur-md shadow-2xl">
          <CornerAccents size={14} color="#64D8E5" />

          {/* Frontend Demo Banner */}
          <div className="p-3.5 rounded-xl bg-[#02090D] border border-cyan-500/30 text-xs text-cyan-200 mb-6 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#64D8E5] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-semibold mb-0.5">Frontend Demonstration Notice</strong>
              <span>This inquiry form is a fully interactive frontend demo. Form submission demonstrates client-side validation; no message is transmitted to external servers.</span>
            </div>
          </div>

          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h2 className="text-2xl font-bold font-['Syne'] text-white">
                Dispatch Received
              </h2>

              <p className="text-xs sm:text-sm text-[#A7BDC6] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{formData.name}</strong>. Your message regarding{' '}
                <strong className="text-[#64D8E5]">"{formData.subject}"</strong> has been validated and logged in this session.
              </p>

              <button
                onClick={handleReset}
                className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-colors"
              >
                Send Another Dispatch
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="name">
                  YOUR NAME *
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Marina Thorne"
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                    errors.name ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                  }`}
                />
                {errors.name && <p className="text-[11px] text-[#F35B83] mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="contact-email">
                  EMAIL ADDRESS *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. marina@marine-lab.org"
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                    errors.email ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                  }`}
                />
                {errors.email && <p className="text-[11px] text-[#F35B83] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="subject">
                  SUBJECT *
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Species Research Inquiry or Expedition Question"
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                    errors.subject ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                  }`}
                />
                {errors.subject && <p className="text-[11px] text-[#F35B83] mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="contact-message">
                  DISPATCH MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide your inquiry or notes..."
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                    errors.message ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                  }`}
                />
                {errors.message && <p className="text-[11px] text-[#F35B83] mt-1">{errors.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message (Frontend Demo)</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: FAQ Accordion */}
        <div className="lg:col-span-5 bg-[#071C25]/75 border border-[#0B5363]/75 rounded-3xl p-6 sm:p-10 backdrop-blur-md">
          <CornerAccents size={14} color="#64D8E5" />

          <h2 className="text-xl sm:text-2xl font-bold font-['Syne'] text-white mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#0B5363]/50 bg-[#02090D]/60 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-white hover:text-[#64D8E5] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64D8E5] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-[#A7BDC6] leading-relaxed border-t border-white/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
