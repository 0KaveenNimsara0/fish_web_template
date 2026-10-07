import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, CheckCircle2, AlertCircle, Calendar, Users } from 'lucide-react';
import type { OceanExperience } from '../../types/species';
import { CornerAccents } from '../common/CornerAccents';

interface EnquiryModalProps {
  experience: OceanExperience | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  experience,
  isOpen,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [participants, setParticipants] = useState('2');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setErrors({});
      document.body.style.overflow = 'hidden';
      setTimeout(() => firstInputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const validate = () => {
    const errs: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!emailRegex.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      errs.message = 'Please provide a brief note or questions.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
  };

  if (!isOpen || !experience) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-all"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-[#071C25] border border-[#64D8E5]/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/80 text-white overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <CornerAccents size={14} color="#64D8E5" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#0B5363]/40 pb-5 mb-6">
          <div>
            <h2 id="enquiry-modal-title" className="text-xl sm:text-2xl font-bold font-['Syne']">
              {experience.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A7BDC6] hover:text-white transition-colors"
            aria-label="Close enquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Front-end Demo Warning Banner */}
        <div className="p-3.5 rounded-xl bg-[#02090D] border border-cyan-500/30 text-xs text-cyan-200 mb-6 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-[#64D8E5] shrink-0 mt-0.5" />
          <div>
            <strong className="text-white block font-semibold mb-0.5">Frontend Demonstration Notice</strong>
            <span>This is an interactive frontend demo form. No real booking is confirmed and no personal message is transmitted over network.</span>
          </div>
        </div>

        {isSubmitted ? (
          /* Success Screen */
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold font-['Syne'] text-white">
              Enquiry Received
            </h3>

            <p className="text-xs sm:text-sm text-[#A7BDC6] max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{fullName}</strong>. Your inquiry for{' '}
              <strong className="text-[#64D8E5]">{experience.title}</strong> has been logged in this demo session.
            </p>

            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          /* The Form */
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="full-name">
                FULL NAME *
              </label>
              <input
                ref={firstInputRef}
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Elena Rostova"
                className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                  errors.fullName ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                }`}
              />
              {errors.fullName && (
                <p className="text-[11px] text-[#F35B83] mt-1">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="email-address">
                EMAIL ADDRESS *
              </label>
              <input
                id="email-address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. elena@oceanexploration.org"
                className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                  errors.email ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-[#F35B83] mt-1">{errors.email}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="guests">
                  PARTICIPANTS
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#64D8E5] absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    id="guests"
                    value={participants}
                    onChange={(e) => setParticipants(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#02090D] border border-[#0B5363] focus:border-[#64D8E5] text-xs sm:text-sm text-white focus:outline-none"
                  >
                    <option value="1">1 Explorer</option>
                    <option value="2">2 Explorers</option>
                    <option value="3-4">3 - 4 Explorers</option>
                    <option value="5+">5+ Private Group</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="date">
                  PREFERRED TIMEFRAME
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#64D8E5] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#02090D] border border-[#0B5363] focus:border-[#64D8E5] text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#A7BDC6] mb-1.5" htmlFor="message">
                QUESTIONS & SPECIFIC INTERESTS *
              </label>
              <textarea
                id="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your dive experience, dates, or specific marine species you hope to observe..."
                className={`w-full px-4 py-2.5 rounded-xl bg-[#02090D] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/40 focus:outline-none transition-colors ${
                  errors.message ? 'border-[#F35B83]' : 'border-[#0B5363] focus:border-[#64D8E5]'
                }`}
              />
              {errors.message && (
                <p className="text-[11px] text-[#F35B83] mt-1">{errors.message}</p>
              )}
            </div>

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#0B5363]/40">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-[#A7BDC6] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-colors shadow-lg shadow-cyan-500/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Demo Enquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};
