import React from 'react';
import { Shield, Sparkles, Anchor, HeartHandshake, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CornerAccents } from '../common/CornerAccents';

export const ConservationPillars: React.FC = () => {
  const pillars = [
    {
      icon: <Shield className="w-6 h-6 text-[#64D8E5]" />,
      title: 'Habitat Stewardship & MPA Corridors',
      description: 'Advocating for interconnected Marine Protected Areas that safeguard essential migratory bottlenecks and nursery mangrove lagoons.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#F35B83]" />,
      title: 'Coral Micro-Fragmentation',
      description: 'Supporting resilient coral cultivation techniques that accelerate growth rates up to 40x, rehabilitating damaged barrier formations.'
    },
    {
      icon: <Anchor className="w-6 h-6 text-cyan-300" />,
      title: 'Low-Impact Marine Encounters',
      description: 'Strict passive-observation protocols ensuring wild megafauna, manta rays, and nesting species remain unharassed and secure.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#64D8E5]" />,
      title: 'Open Ocean Research & Education',
      description: 'Democratizing taxonomic knowledge, telemetry tracking data, and marine literacy for coastal communities and future marine stewards.'
    }
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative bg-[#071C25]/60 border border-[#0B5363]/60 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md overflow-hidden">
        <CornerAccents size={16} color="#64D8E5" />

        {/* Ambient glow */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[140px] bg-[#0B5363]/40 pointer-events-none" />

        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Syne'] text-white tracking-tight">
            Preserving Life Beneath the Surface
          </h2>
          <p className="text-sm sm:text-base text-[#A7BDC6] mt-4 leading-relaxed">
            True exploration begins with reverence. We believe understanding marine biodiversity is the first step toward safeguarding oceanic equilibrium for generations to come.
          </p>
        </div>

        {/* Grid of pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-[#041219]/70 border border-white/5 hover:border-[#64D8E5]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-xl bg-white/5 inline-flex mb-4">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#A7BDC6] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action strip */}
        <div className="mt-12 pt-8 border-t border-[#0B5363]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-mono text-[#A7BDC6]">
            Every expedition adheres strictly to Global Sustainable Tourism Council (GSTC) ocean principles.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#64D8E5] hover:text-white transition-colors shrink-0"
          >
            <span>Learn About Our Mission</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
