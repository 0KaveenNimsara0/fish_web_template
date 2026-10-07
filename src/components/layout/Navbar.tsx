import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Heart, Menu, X, Compass, ChevronRight } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { SearchModal } from '../common/SearchModal';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { favoritesCount } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut (Cmd+K / Ctrl+K) to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.userAgent);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Fishes', path: '/fishes' },
    { name: 'Ocean Experiences', path: '/experiences' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#02090D]/85 backdrop-blur-md border-b border-[#0B5363]/40 py-3.5 shadow-lg shadow-black/40'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D8E5] rounded-lg"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B5363] to-[#071C25] border border-[#64D8E5]/30 flex items-center justify-center overflow-hidden shadow-inner shadow-cyan-500/20 group-hover:border-[#64D8E5]/60 transition-colors">
              <Compass className="w-5 h-5 text-[#64D8E5] transition-transform duration-500 group-hover:rotate-45" />
              <div className="absolute inset-0 bg-[#64D8E5]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="font-extrabold tracking-[0.25em] text-lg sm:text-xl text-[#F5FAFC] block font-['Syne'] uppercase">
                AQUORA
              </span>
              <span className="hidden sm:block text-[9px] font-mono tracking-widest text-[#64D8E5] uppercase opacity-85 -mt-1">
                Beneath the Surface
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-[#071C25]/50 border border-[#0B5363]/50 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-inner">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#64D8E5]/15 text-[#64D8E5] border border-[#64D8E5]/30 shadow-sm shadow-cyan-900/40'
                      : 'text-[#A7BDC6] hover:text-[#F5FAFC] hover:bg-white/5 border border-transparent'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Icons: Search + Favorites + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071C25]/60 hover:bg-[#071C25] border border-[#0B5363]/60 hover:border-[#64D8E5]/50 text-[#A7BDC6] hover:text-[#64D8E5] transition-all text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D8E5]"
              aria-label="Open search species modal"
            >
              <Search className="w-4 h-4 text-[#64D8E5]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline text-[10px] font-mono text-[#A7BDC6]/70 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </button>

            {/* Favorites link button */}
            <Link
              to="/fishes?favorites=true"
              className="relative p-2 rounded-full bg-[#071C25]/60 hover:bg-[#071C25] border border-[#0B5363]/60 hover:border-[#F35B83]/60 text-[#A7BDC6] hover:text-[#F35B83] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F35B83]"
              aria-label={`View ${favoritesCount} favorited species`}
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'text-[#F35B83] fill-[#F35B83]/30' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F35B83] text-white text-[10px] font-mono font-bold flex items-center justify-center shadow-md">
                  {favoritesCount}
                </span>
              )}
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-[#071C25]/60 border border-[#0B5363]/60 text-[#A7BDC6] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D8E5]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#64D8E5]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-0 top-[60px] bg-[#02090D]/95 backdrop-blur-xl border-b border-[#0B5363] px-6 py-6 transition-all shadow-2xl">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#64D8E5]/15 text-[#64D8E5] border border-[#64D8E5]/30'
                        : 'text-[#A7BDC6] hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </NavLink>
              ))}

              <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between">
                <Link
                  to="/fishes?favorites=true"
                  className="flex items-center gap-2 text-xs font-mono text-[#F35B83] px-3 py-2 rounded-lg bg-[#F35B83]/10 border border-[#F35B83]/30"
                >
                  <Heart className="w-4 h-4 fill-[#F35B83]" />
                  <span>Favorite Species ({favoritesCount})</span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex items-center gap-2 text-xs font-mono text-[#64D8E5] px-3 py-2 rounded-lg bg-[#64D8E5]/10 border border-[#64D8E5]/30"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
