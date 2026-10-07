import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight, Droplets, Compass } from 'lucide-react';
import type { Species } from '../../types/species';
import { useFavorites } from '../../context/FavoritesContext';
import { Badge } from './Badge';
import { CornerAccents } from './CornerAccents';

interface SpeciesCardProps {
  species: Species;
}

export const SpeciesCard: React.FC<SpeciesCardProps> = ({ species }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(species.slug);

  return (
    <article className="group relative flex flex-col bg-[#071C25]/70 hover:bg-[#071C25]/95 border border-[#0B5363]/50 hover:border-[#64D8E5]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/40 backdrop-blur-sm">
      {/* Corner cybernetic ticks */}
      <CornerAccents size={10} color="rgba(100, 216, 229, 0.25)" />

      {/* Card Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#02090D] flex items-center justify-center p-3">
        {/* Subtle radial glow behind specimen */}
        <div className="absolute inset-0 bg-radial from-[#0B5363]/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

        <img
          src={species.heroImage}
          alt={species.commonName}
          className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] group-hover:scale-108 group-hover:-translate-y-1 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            // fallback gracefully to a solid marine preview if any network issue
            (e.target as HTMLImageElement).src = `${import.meta.env.BASE_URL}assets/fish/hero-betta.png`;
          }}
        />

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(species.slug);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all z-10 ${
            favorited
              ? 'bg-[#F35B83]/20 border-[#F35B83]/60 text-[#F35B83] shadow-md shadow-[#F35B83]/20'
              : 'bg-[#02090D]/60 border-white/10 text-[#A7BDC6] hover:text-[#F35B83] hover:border-[#F35B83]/40'
          }`}
          aria-label={favorited ? `Remove ${species.commonName} from favorites` : `Add ${species.commonName} to favorites`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-[#F35B83]' : ''}`} />
        </button>

        {/* Water Type Badge */}
        <div className="absolute bottom-3 left-3 z-10">
          <Badge
            label={species.waterType === 'Freshwater' ? 'Freshwater' : 'Marine'}
            variant={species.waterType === 'Freshwater' ? 'coral' : 'cyan'}
            size="sm"
          />
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          {/* Scientific taxonomy family */}
          <div className="flex items-center justify-between text-[11px] font-mono text-[#A7BDC6]/70 uppercase tracking-wider mb-1.5">
            <span>{species.family}</span>
            <span className="flex items-center gap-1">
              <Compass className="w-3 h-3 text-[#64D8E5]" />
              {species.depthRange.split(' ')[0]}
            </span>
          </div>

          {/* Heading and Scientific name */}
          <h3 className="text-lg font-bold text-[#F5FAFC] group-hover:text-[#64D8E5] transition-colors leading-snug">
            {species.commonName}
          </h3>
          <p className="text-xs italic text-[#A7BDC6] mb-3">
            {species.scientificName}
          </p>

          {/* Habitat info */}
          <div className="flex items-center gap-1.5 text-xs text-[#A7BDC6] mb-3">
            <Droplets className="w-3.5 h-3.5 text-[#64D8E5] shrink-0" />
            <span className="truncate">{species.habitat}</span>
          </div>

          {/* Short description */}
          <p className="text-xs text-[#A7BDC6]/90 line-clamp-2 leading-relaxed mb-4">
            {species.shortDescription}
          </p>
        </div>

        {/* Footer Action link */}
        <div className="pt-3 border-t border-[#0B5363]/40 flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#A7BDC6]/70">
            Size: <strong className="text-white font-normal">{species.approxSize}</strong>
          </span>
          <Link
            to={`/fishes/${species.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#64D8E5] hover:text-white transition-colors group/link focus:outline-none focus-visible:underline"
          >
            <span>View Species</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
