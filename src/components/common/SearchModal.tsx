import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Fish } from 'lucide-react';
import { speciesList } from '../../data/speciesData';
import { Badge } from './Badge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const filteredSpecies = query.trim()
    ? speciesList.filter(
        (s) =>
          s.commonName.toLowerCase().includes(query.toLowerCase()) ||
          s.scientificName.toLowerCase().includes(query.toLowerCase()) ||
          s.habitat.toLowerCase().includes(query.toLowerCase()) ||
          s.waterType.toLowerCase().includes(query.toLowerCase()) ||
          s.description.toLowerCase().includes(query.toLowerCase())
      )
    : speciesList.slice(0, 5); // popular quick picks

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Handle keyboard events (Escape, ArrowUp, ArrowDown, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredSpecies.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === 'Enter' && filteredSpecies[selectedIndex]) {
        e.preventDefault();
        handleSelect(filteredSpecies[selectedIndex].slug);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredSpecies, selectedIndex]);

  const handleSelect = (slug: string) => {
    onClose();
    navigate(`/fishes/${slug}`);
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/85 backdrop-blur-md transition-all duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#071C25]/95 border border-[#64D8E5]/30 rounded-2xl shadow-2xl shadow-cyan-950/60 overflow-hidden text-[#F5FAFC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header / Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#0B5363]/50 bg-[#041219]/80">
          <Search className="w-5 h-5 text-[#64D8E5] shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            id="search-modal-title"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search species by name, family, habitat, or water type..."
            className="w-full bg-transparent text-sm sm:text-base text-[#F5FAFC] placeholder-[#A7BDC6]/60 focus:outline-none"
            aria-autocomplete="list"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#A7BDC6] hover:text-white transition-colors mr-1"
              aria-label="Clear search input"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#A7BDC6] hover:text-white transition-colors"
            aria-label="Close search"
          >
            <span className="text-xs font-mono px-1">ESC</span>
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1 divide-y divide-white/5">
          {filteredSpecies.length > 0 ? (
            <>
              <div className="px-3 py-1.5 text-[11px] font-mono tracking-wider text-[#A7BDC6]/70 uppercase">
                {query.trim() ? `Search Results (${filteredSpecies.length})` : 'Popular Species'}
              </div>
              {filteredSpecies.map((species, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <div
                    key={species.id}
                    onClick={() => handleSelect(species.slug)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`group flex items-center gap-3.5 p-3 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#0B5363]/40 border border-[#64D8E5]/40 text-white'
                        : 'hover:bg-white/5 border border-transparent text-[#F5FAFC]/90'
                    }`}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#02090D] border border-white/10 shrink-0 flex items-center justify-center">
                      <img
                        src={species.heroImage}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        onError={(e) => {
                          // fallback
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-white group-hover:text-[#64D8E5] transition-colors truncate">
                          {species.commonName}
                        </span>
                        <span className="italic text-xs text-[#A7BDC6]/80 truncate">
                          ({species.scientificName})
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          label={species.waterType === 'Freshwater' ? 'Freshwater' : 'Marine'}
                          variant={species.waterType === 'Freshwater' ? 'coral' : 'cyan'}
                          size="sm"
                        />
                        <span className="text-xs text-[#A7BDC6]/80 truncate">
                          {species.habitat}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected
                          ? 'text-[#64D8E5] translate-x-1'
                          : 'text-[#A7BDC6]/40 group-hover:text-white'
                      }`}
                    />
                  </div>
                );
              })}
            </>
          ) : (
            <div className="py-12 text-center text-[#A7BDC6]">
              <Fish className="w-10 h-10 mx-auto mb-3 opacity-30 text-[#64D8E5]" />
              <p className="text-sm font-medium text-[#F5FAFC]">No marine species found</p>
              <p className="text-xs text-[#A7BDC6] mt-1 max-w-sm mx-auto">
                No matching specimens found for "{query}". Try searching "Betta", "Discus", "Coral Reef", or "Marine".
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer hints */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#030d12] border-t border-[#0B5363]/40 text-[11px] font-mono text-[#A7BDC6]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-cyan-400/80">AQUORA Species Index</span>
        </div>
      </div>
    </div>,
    document.body
  );
};
