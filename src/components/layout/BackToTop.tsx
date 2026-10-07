import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#071C25]/90 hover:bg-[#0B5363] border border-[#64D8E5]/40 text-[#64D8E5] hover:text-white shadow-xl shadow-black/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D8E5]"
      aria-label="Back to top of page"
      title="Back to top"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};
