import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { experiencesList } from '../../data/experiencesData';
import { Badge } from '../common/Badge';
import { CornerAccents } from '../common/CornerAccents';

export const ExperiencesTeaser: React.FC = () => {
  const teasers = experiencesList.slice(0, 3);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Syne'] text-[#F5FAFC] tracking-tight">
            Curated Ocean Experiences
          </h2>
          <p className="text-[#A7BDC6] text-sm sm:text-base mt-2 max-w-xl">
            Immerse yourself directly into aquatic wilderness. From shallow sunlit barrier reefs to pelagic blue drop-offs.
          </p>
        </div>

        <Link
          to="/experiences"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64D8E5] hover:text-white transition-colors group self-start md:self-end"
        >
          <span>View All Field Expeditions</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teasers.map((exp) => (
          <div
            key={exp.id}
            className="group relative flex flex-col bg-[#071C25]/70 border border-[#0B5363]/60 hover:border-[#64D8E5]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-950/40 backdrop-blur-sm"
          >
            <CornerAccents size={10} color="rgba(100, 216, 229, 0.3)" />

            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#02090D]">
              <img
                src={exp.image}
                alt={exp.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071C25] via-transparent to-transparent opacity-80" />

              <div className="absolute top-3 left-3">
                <Badge label={exp.difficulty} variant="cyan" size="sm" />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-cyan-200">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#64D8E5]" />
                  {exp.duration}
                </span>
                <span>{exp.depthRange}</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#64D8E5] transition-colors mb-2">
                  {exp.title}
                </h3>
                <p className="text-xs text-[#A7BDC6] line-clamp-3 leading-relaxed mb-4">
                  {exp.overview}
                </p>
              </div>

              <div className="pt-4 border-t border-[#0B5363]/40 flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#A7BDC6]/70 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Eco-Certified
                </span>

                <Link
                  to="/experiences"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#64D8E5] hover:text-white transition-colors"
                >
                  <span>Explore Expedition</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
