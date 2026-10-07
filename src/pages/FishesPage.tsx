import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Heart, X, RotateCcw, Fish } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { speciesList } from '../data/speciesData';
import type { WaterType, Habitat } from '../types/species';
import { useFavorites } from '../context/FavoritesContext';
import { SpeciesCard } from '../components/common/SpeciesCard';
import { CornerAccents } from '../components/common/CornerAccents';

export const FishesPage: React.FC = () => {
  useDocumentTitle('All Fish Species | Species Catalog');
  const [searchParams, setSearchParams] = useSearchParams();
  const { isFavorite, favoritesCount } = useFavorites();

  // Search input state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  
  // Water type filter: 'All' | WaterType
  const [selectedWaterType, setSelectedWaterType] = useState<string>(
    searchParams.get('waterType') || 'All'
  );

  // Habitat filter: 'All' | Habitat
  const [selectedHabitat, setSelectedHabitat] = useState<string>(
    searchParams.get('habitat') || 'All'
  );

  // Favorites only toggle
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(
    searchParams.get('favorites') === 'true'
  );

  // Sort order: 'name-asc' | 'name-desc'
  const [sortBy, setSortBy] = useState<'name-asc' | 'name-desc'>('name-asc');

  // Sync URL params when state changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedWaterType !== 'All') params.set('waterType', selectedWaterType);
    if (selectedHabitat !== 'All') params.set('habitat', selectedHabitat);
    if (favoritesOnly) params.set('favorites', 'true');
    setSearchParams(params, { replace: true });
  }, [searchQuery, selectedWaterType, selectedHabitat, favoritesOnly, setSearchParams]);

  // Read URL query params on initial mount or back/forward
  useEffect(() => {
    const fav = searchParams.get('favorites') === 'true';
    if (fav !== favoritesOnly) setFavoritesOnly(fav);

    const wt = searchParams.get('waterType');
    if (wt && wt !== selectedWaterType) setSelectedWaterType(wt);

    const hab = searchParams.get('habitat');
    if (hab && hab !== selectedHabitat) setSelectedHabitat(hab);

    const q = searchParams.get('q');
    if (q !== null && q !== searchQuery) setSearchQuery(q);
  }, [searchParams]);

  const waterTypes: (string | WaterType)[] = ['All', 'Marine (Saltwater)', 'Freshwater'];

  const habitats: (string | Habitat)[] = [
    'All',
    'Coral Reef',
    'Freshwater Rivers & Streams',
    'Open Pelagic',
    'Coastal & Mangrove',
    'Kelp Forests'
  ];

  // Filtering and sorting logic
  const filteredSpecies = useMemo(() => {
    return speciesList
      .filter((s) => {
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const match =
            s.commonName.toLowerCase().includes(q) ||
            s.scientificName.toLowerCase().includes(q) ||
            s.family.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.habitat.toLowerCase().includes(q);
          if (!match) return false;
        }

        // Water type filter
        if (selectedWaterType !== 'All' && s.waterType !== selectedWaterType) {
          return false;
        }

        // Habitat filter
        if (selectedHabitat !== 'All' && s.habitat !== selectedHabitat) {
          return false;
        }

        // Favorites only filter
        if (favoritesOnly && !isFavorite(s.slug)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'name-asc') {
          return a.commonName.localeCompare(b.commonName);
        } else {
          return b.commonName.localeCompare(a.commonName);
        }
      });
  }, [searchQuery, selectedWaterType, selectedHabitat, favoritesOnly, sortBy, isFavorite]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedWaterType('All');
    setSelectedHabitat('All');
    setFavoritesOnly(false);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedWaterType !== 'All' ||
    selectedHabitat !== 'All' ||
    favoritesOnly;

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="relative mb-12 bg-[#071C25]/60 border border-[#0B5363]/60 rounded-3xl p-8 sm:p-12 backdrop-blur-md overflow-hidden">
        <CornerAccents size={14} color="#64D8E5" />

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Syne'] text-[#F5FAFC] tracking-tight">
            Marine & Freshwater Species
          </h1>

          <p className="text-sm sm:text-base text-[#A7BDC6] mt-4 leading-relaxed">
            Browse our curated index of aquatic organisms. Filter across salinity, reef habitats, pelagic zones, and bookmark your favorite specimens for quick reference.
          </p>
        </div>
      </div>

      {/* Control Bar: Search + Filter dropdowns + Sort + Favorites Toggle */}
      <div className="bg-[#071C25]/80 border border-[#0B5363]/60 rounded-2xl p-4 sm:p-6 mb-8 backdrop-blur-md shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Field */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#64D8E5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by common name, scientific name, or family..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#02090D] border border-[#0B5363]/80 focus:border-[#64D8E5] text-xs sm:text-sm text-white placeholder-[#A7BDC6]/50 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A7BDC6] hover:text-white"
                aria-label="Clear search input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Water Type Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedWaterType}
              onChange={(e) => setSelectedWaterType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#02090D] border border-[#0B5363]/80 focus:border-[#64D8E5] text-xs sm:text-sm text-white focus:outline-none transition-colors"
              aria-label="Filter by water type"
            >
              {waterTypes.map((type) => (
                <option key={type} value={type}>
                  Salinity: {type}
                </option>
              ))}
            </select>
          </div>

          {/* Habitat Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedHabitat}
              onChange={(e) => setSelectedHabitat(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#02090D] border border-[#0B5363]/80 focus:border-[#64D8E5] text-xs sm:text-sm text-white focus:outline-none transition-colors"
              aria-label="Filter by habitat"
            >
              {habitats.map((hab) => (
                <option key={hab} value={hab}>
                  {hab === 'All' ? 'All Habitats' : hab}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name-asc' | 'name-desc')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#02090D] border border-[#0B5363]/80 focus:border-[#64D8E5] text-xs sm:text-sm text-white focus:outline-none transition-colors"
              aria-label="Sort species"
            >
              <option value="name-asc">Sort: A to Z</option>
              <option value="name-desc">Sort: Z to A</option>
            </select>
          </div>
        </div>

        {/* Second Row: Favorites-only filter button + Active result counter + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-[#0B5363]/40">
          <div className="flex items-center gap-3">
            {/* Favorites-only toggle button */}
            <button
              onClick={() => setFavoritesOnly(!favoritesOnly)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                favoritesOnly
                  ? 'bg-[#F35B83]/20 border-[#F35B83] text-[#F35B83] shadow-sm shadow-[#F35B83]/30'
                  : 'bg-[#02090D] border-[#0B5363] text-[#A7BDC6] hover:text-[#F35B83] hover:border-[#F35B83]/50'
              }`}
              aria-pressed={favoritesOnly}
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-[#F35B83]' : ''}`} />
              <span>Favorites Only</span>
              <span className="font-mono text-[10px] bg-white/10 px-1.5 py-0.2 rounded-full">
                {favoritesCount}
              </span>
            </button>

            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1.5 text-xs text-[#A7BDC6] hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Results count */}
          <div className="text-xs font-mono text-[#A7BDC6]">
            Showing <strong className="text-white font-semibold">{filteredSpecies.length}</strong> of{' '}
            {speciesList.length} species
          </div>
        </div>
      </div>

      {/* Species Grid */}
      {filteredSpecies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSpecies.map((species) => (
            <SpeciesCard key={species.id} species={species} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="p-16 rounded-3xl bg-[#071C25]/50 border border-[#0B5363]/50 text-center max-w-xl mx-auto my-12">
          <div className="w-16 h-16 rounded-2xl bg-[#02090D] border border-white/10 flex items-center justify-center mx-auto mb-4">
            <Fish className="w-8 h-8 text-[#64D8E5] opacity-60" />
          </div>

          <h3 className="text-xl font-bold font-['Syne'] text-white mb-2">
            No Species Found
          </h3>

          <p className="text-xs sm:text-sm text-[#A7BDC6] leading-relaxed mb-6">
            We couldn't find any species matching your current search parameters. Try expanding your salinity filters or clearing your search query.
          </p>

          <button
            onClick={handleClearFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};
