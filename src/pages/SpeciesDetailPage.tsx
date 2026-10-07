import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Compass,
  MapPin,
  Utensils,
  Ruler,
  Clock,
  ShieldAlert,
  Sparkles,
  Layers,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getSpeciesBySlug, getRelatedSpecies } from '../data/speciesData';
import { useFavorites } from '../context/FavoritesContext';
import { Badge } from '../components/common/Badge';
import { CornerAccents } from '../components/common/CornerAccents';
import { SpeciesCard } from '../components/common/SpeciesCard';

export const SpeciesDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [activeModalImage, setActiveModalImage] = useState<string | null>(null);

  const species = slug ? getSpeciesBySlug(slug) : undefined;

  useDocumentTitle(species ? `${species.commonName} (${species.scientificName})` : 'Species Not Found');

  // Gracefully handle unknown species URLs
  if (!species) {
    return (
      <div className="pt-36 pb-24 px-4 max-w-xl mx-auto text-center">
        <div className="p-12 rounded-3xl bg-[#071C25]/80 border border-[#0B5363]/80 backdrop-blur-md">
          <ShieldAlert className="w-12 h-12 text-[#F35B83] mx-auto mb-4" />
          <h1 className="text-2xl font-bold font-['Syne'] text-white mb-2">
            Specimen Not Located
          </h1>
          <p className="text-sm text-[#A7BDC6] mb-6">
            The requested species record <code className="text-[#64D8E5]">"{slug}"</code> could not be found in the AQUORA archive.
          </p>
          <Link
            to="/fishes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Species Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const favorited = isFavorite(species.slug);
  const relatedSpecies = getRelatedSpecies(species, 3);

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/fishes"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#A7BDC6] hover:text-[#64D8E5] transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to All Species</span>
        </Link>

        {/* Favorite Action Button */}
        <button
          onClick={() => toggleFavorite(species.slug)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border backdrop-blur-md transition-all ${
            favorited
              ? 'bg-[#F35B83]/20 border-[#F35B83] text-[#F35B83] shadow-md shadow-[#F35B83]/30'
              : 'bg-[#071C25] border-[#0B5363] text-[#A7BDC6] hover:text-[#F35B83] hover:border-[#F35B83]/50'
          }`}
          aria-label={favorited ? 'Remove from saved favorites' : 'Add to saved favorites'}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-[#F35B83]' : ''}`} />
          <span>{favorited ? 'Saved to Favorites' : 'Add to Favorites'}</span>
        </button>
      </div>

      {/* Main Specimen Showcase Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        {/* Left: Specimen Imagery Container */}
        <div className="lg:col-span-6 relative">
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full rounded-3xl bg-[#071C25]/80 border border-[#0B5363]/80 p-8 flex items-center justify-center backdrop-blur-md overflow-hidden shadow-2xl shadow-black/80">
            <CornerAccents size={16} color="#64D8E5" />

            {/* Ambient biological glow */}
            <div className="absolute inset-0 bg-radial from-[#0B5363]/30 via-transparent to-transparent pointer-events-none" />

            {/* Specimen Presentation */}
            <img
              src={species.heroImage}
              alt={species.commonName}
              className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] z-10"
              loading="eager"
            />

            {/* Water Type Badge */}
            <div className="absolute bottom-4 left-4 z-20">
              <Badge
                label={species.waterType}
                variant={species.waterType === 'Freshwater' ? 'coral' : 'cyan'}
                size="md"
              />
            </div>
          </div>
        </div>

        {/* Right: Specimen Core Taxonomy & Description */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-xs font-mono text-[#64D8E5] tracking-widest uppercase mb-2">
            <span>FAMILY: {species.family}</span>
            <span>•</span>
            <span>CATALOG ID: {species.id.toUpperCase()}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-['Syne'] text-white tracking-tight leading-tight mb-2">
            {species.commonName}
          </h1>

          <p className="text-lg italic text-[#64D8E5] font-light mb-6">
            {species.scientificName}
          </p>

          <p className="text-sm sm:text-base text-[#A7BDC6] leading-relaxed mb-8">
            {species.description}
          </p>

          {/* Key Quick Fact Metric Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-6 border-t border-[#0B5363]/40">
            <div className="p-3.5 rounded-xl bg-[#071C25]/60 border border-white/5">
              <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#64D8E5] mb-1">
                <Ruler className="w-3.5 h-3.5" />
                APPROX SIZE
              </span>
              <p className="text-xs font-semibold text-white">{species.approxSize}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#071C25]/60 border border-white/5">
              <span className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 mb-1">
                <Compass className="w-3.5 h-3.5" />
                DEPTH RANGE
              </span>
              <p className="text-xs font-semibold text-white">{species.depthRange}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#071C25]/60 border border-white/5">
              <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#F35B83] mb-1">
                <Clock className="w-3.5 h-3.5" />
                EST. LIFESPAN
              </span>
              <p className="text-xs font-semibold text-white">{species.lifespan}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Biological Dossier & Environmental Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Left: Detailed Parameters Table */}
        <div className="lg:col-span-7 bg-[#071C25]/70 border border-[#0B5363]/70 rounded-3xl p-6 sm:p-10 backdrop-blur-md">
          <CornerAccents size={14} color="#64D8E5" />

          <h2 className="text-xl sm:text-2xl font-bold font-['Syne'] text-white mb-6 flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#64D8E5]" />
            <span>Ecological & Biological Profile</span>
          </h2>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[#02090D]/60 border border-white/5 gap-2">
              <span className="flex items-center gap-2 text-xs font-mono text-[#A7BDC6]">
                <MapPin className="w-4 h-4 text-[#64D8E5]" />
                Geographic Distribution
              </span>
              <span className="text-xs font-medium text-white sm:text-right max-w-sm">
                {species.geographicDistribution}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[#02090D]/60 border border-white/5 gap-2">
              <span className="flex items-center gap-2 text-xs font-mono text-[#A7BDC6]">
                <Compass className="w-4 h-4 text-cyan-300" />
                Primary Habitat
              </span>
              <span className="text-xs font-medium text-white sm:text-right max-w-sm">
                {species.habitat}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[#02090D]/60 border border-white/5 gap-2">
              <span className="flex items-center gap-2 text-xs font-mono text-[#A7BDC6]">
                <Utensils className="w-4 h-4 text-amber-400" />
                Dietary Niche
              </span>
              <span className="text-xs font-medium text-white sm:text-right max-w-sm">
                {species.diet}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[#02090D]/60 border border-white/5 gap-2">
              <span className="flex items-center gap-2 text-xs font-mono text-[#A7BDC6]">
                <Sparkles className="w-4 h-4 text-[#F35B83]" />
                Social Temperament
              </span>
              <span className="text-xs font-medium text-white sm:text-right max-w-sm">
                {species.temperament}
              </span>
            </div>

            {/* Conservation Status Note */}
            <div className="p-4 rounded-xl bg-[#041219]/80 border border-[#0B5363]/80">
              <span className="text-[11px] font-mono tracking-wider text-[#64D8E5] uppercase block mb-1">
                Ecosystem & Conservation Note
              </span>
              <p className="text-xs text-[#A7BDC6] leading-relaxed">
                {species.conservationStatusNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interesting Behavioral Facts */}
        <div className="lg:col-span-5 bg-[#071C25]/70 border border-[#0B5363]/70 rounded-3xl p-6 sm:p-10 backdrop-blur-md flex flex-col justify-between">
          <CornerAccents size={14} color="#F35B83" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Syne'] text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#F35B83]" />
              <span>Interesting Natural Facts</span>
            </h2>

            <ul className="space-y-4">
              {species.interestingFacts.map((fact, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#02090D]/60 border border-white/5"
                >
                  <span className="font-mono text-xs font-bold text-[#64D8E5] shrink-0 mt-0.5">
                    0{index + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-[#A7BDC6] leading-relaxed">
                    {fact}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-[#0B5363]/40">
            <p className="text-[11px] font-mono text-[#A7BDC6]/70">
              Taxonomic data curated in alignment with global marine biological records.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Gallery */}
      {species.gallery && species.gallery.length > 0 && (
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#64D8E5] uppercase">
                FIELD CAPTURES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Syne'] text-white tracking-tight">
                Specimen Visual Gallery
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {species.gallery.map((item, index) => (
              <div
                key={index}
                onClick={() => setActiveModalImage(item.url)}
                className="group relative rounded-2xl overflow-hidden bg-[#071C25] border border-[#0B5363]/60 cursor-pointer aspect-video"
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs text-white font-medium drop-shadow-md">
                    {item.caption}
                  </span>
                  <Maximize2 className="w-4 h-4 text-[#64D8E5] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox / Modal for gallery image */}
      {activeModalImage && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setActiveModalImage(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-white/20">
            <button
              onClick={() => setActiveModalImage(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:text-[#64D8E5] z-10"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeModalImage}
              alt=""
              className="w-full h-auto max-h-[85vh] object-contain"
            />
          </div>
        </div>,
        document.body
      )}

      {/* Related Species Recommendations */}
      {relatedSpecies.length > 0 && (
        <div className="pt-12 border-t border-[#0B5363]/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#64D8E5] uppercase">
                COHABITANTS & ALLIES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Syne'] text-white tracking-tight">
                Related {species.habitat} Species
              </h2>
            </div>
            <Link
              to="/fishes"
              className="text-xs font-mono text-[#64D8E5] hover:underline flex items-center gap-1"
            >
              <span>Explore All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedSpecies.map((rel) => (
              <SpeciesCard key={rel.id} species={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
