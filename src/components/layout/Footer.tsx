import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email format (e.g. explorer@aquora.ocean).');
      return;
    }

    // Success demo state
    setStatus('success');
    setErrorMessage('');
    setEmail('');
  };

  return (
    <footer className="relative bg-[#02070A] border-t border-[#0B5363]/40 text-[#A7BDC6] pt-16 pb-12 overflow-hidden z-10">
      {/* Subtle top ocean light line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#64D8E5]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#0B5363]/40">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link to="/" className="flex items-center gap-3 group mb-4 inline-flex">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0B5363] to-[#071C25] border border-[#64D8E5]/40 flex items-center justify-center">
                  <Compass className="w-4 h-4 text-[#64D8E5]" />
                </div>
                <div>
                  <span className="font-extrabold tracking-[0.25em] text-lg text-white block font-['Syne'] uppercase">
                    AQUORA
                  </span>
                </div>
              </Link>
              <p className="text-xs sm:text-sm text-[#A7BDC6] leading-relaxed max-w-sm mb-4">
                Discover life beneath the surface. An immersive digital sanctuary dedicated to marine biodiversity, ocean science, and respectful aquatic exploration.
              </p>
            </div>

            <div className="text-[11px] font-mono text-[#A7BDC6]/60">
              <span>LAT: 08° 14' 22" N • LON: 114° 21' 58" E</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#F5FAFC] uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-[#64D8E5] transition-colors">
                  Home Sanctuary
                </Link>
              </li>
              <li>
                <Link to="/fishes" className="hover:text-[#64D8E5] transition-colors">
                  All Fish Species
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-[#64D8E5] transition-colors">
                  Ocean Experiences
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#64D8E5] transition-colors">
                  About AQUORA
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#64D8E5] transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Habitats & Filters */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#F5FAFC] uppercase mb-4">
              Ecosystems
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/fishes?habitat=Coral+Reef" className="hover:text-[#64D8E5] transition-colors">
                  Coral Reefs
                </Link>
              </li>
              <li>
                <Link to="/fishes?waterType=Freshwater" className="hover:text-[#64D8E5] transition-colors">
                  Freshwater Streams
                </Link>
              </li>
              <li>
                <Link to="/fishes?habitat=Open+Pelagic" className="hover:text-[#64D8E5] transition-colors">
                  Open Pelagic Blue
                </Link>
              </li>
              <li>
                <Link to="/fishes?waterType=Marine+(Saltwater)" className="hover:text-[#64D8E5] transition-colors">
                  Saltwater Habitats
                </Link>
              </li>
              <li>
                <Link to="/fishes?favorites=true" className="hover:text-[#F35B83] transition-colors">
                  Saved Favorites
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#F5FAFC] uppercase mb-2">
              Ocean Dispatch Newsletter
            </h4>
            <p className="text-xs text-[#A7BDC6] mb-4">
              Receive quarterly field journal dispatches on marine discoveries, reef restoration breakthroughs, and species research.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Enter your email..."
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#071C25] border text-xs sm:text-sm text-white placeholder-[#A7BDC6]/50 focus:outline-none transition-colors ${
                    status === 'error'
                      ? 'border-[#F35B83]'
                      : 'border-[#0B5363] focus:border-[#64D8E5]'
                  }`}
                  aria-label="Email address for newsletter"
                />
                <button
                  type="submit"
                  className="absolute right-1 p-2 rounded-lg bg-[#64D8E5] hover:bg-white text-[#02090D] transition-colors"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Status feedback */}
              {status === 'error' && (
                <div className="flex items-center gap-1.5 text-xs text-[#F35B83] mt-1" role="alert">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === 'success' && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-1" role="status">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Subscribed! (Frontend demo — no email stored)</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Credits & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7BDC6]/70">
          <p>© {new Date().getFullYear()} AQUORA. All rights reserved. Designed for marine conservation awareness.</p>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>Non-extractive marine education</span>
            <span>•</span>
            <span>Zero live specimen commercial trade</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
