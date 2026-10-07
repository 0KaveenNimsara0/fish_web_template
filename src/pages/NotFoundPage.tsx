import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Fish } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CornerAccents } from '../components/common/CornerAccents';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('404 — Abyss Uncharted');

  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-20 px-4 text-center">
      <div className="relative max-w-lg w-full bg-[#071C25]/80 border border-[#0B5363]/80 rounded-3xl p-8 sm:p-12 backdrop-blur-md shadow-2xl">
        <CornerAccents size={16} color="#64D8E5" />

        <div className="w-16 h-16 rounded-2xl bg-[#02090D] border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-[#64D8E5]">
          <Fish className="w-8 h-8 opacity-70 animate-pulse" />
        </div>

        <span className="text-xs font-mono tracking-widest text-[#64D8E5] uppercase block mb-2">
          ERROR 404 // DEPTH UNREACHABLE
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold font-['Syne'] text-white mb-3">
          Uncharted Waters
        </h1>

        <p className="text-xs sm:text-sm text-[#A7BDC6] leading-relaxed mb-8">
          The coordinate or specimen you are seeking has drifted beyond our oceanic records or does not exist in the AQUORA archive.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Return to Surface (Home)</span>
          </Link>

          <Link
            to="/fishes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-[#02090D] border border-[#0B5363] text-white hover:border-[#64D8E5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Species</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
