import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedSpecies } from '../../data/speciesData';
import { SpeciesCard } from '../common/SpeciesCard';

export const FeaturedSpecies: React.FC = () => {
  const featured = getFeaturedSpecies().slice(0, 4);

  return (
    <section id="featured-species" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Syne'] text-[#F5FAFC] tracking-tight">
            Featured Marine Species
          </h2>
          <p className="text-[#A7BDC6] text-sm sm:text-base mt-2 max-w-xl">
            From fragile freshwater tributaries to deep pelagic currents, discover extraordinary aquatic organisms adapted to life beneath the waves.
          </p>
        </div>

        <Link
          to="/fishes"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64D8E5] hover:text-white transition-colors group self-start md:self-end"
        >
          <span>Explore All 14 Species</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((species) => (
          <SpeciesCard key={species.id} species={species} />
        ))}
      </div>
    </section>
  );
};
