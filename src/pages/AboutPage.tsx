import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, Shield, Eye, HeartHandshake, ArrowRight, Sparkles } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CornerAccents } from '../components/common/CornerAccents';

export const AboutPage: React.FC = () => {
  useDocumentTitle('About AQUORA | Our Mission & Marine Story');

  const coreValues = [
    {
      icon: <Eye className="w-5 h-5 text-[#64D8E5]" />,
      title: 'Illuminating the Cryptic',
      desc: 'Most marine organisms pass their lives unseen in murky mangroves or crushing bathyal depths. We believe illuminating these marvels inspires planetary empathy.'
    },
    {
      icon: <Shield className="w-5 h-5 text-[#F35B83]" />,
      title: 'Non-Extractive Admiration',
      desc: 'We advocate strictly for observational appreciation and habitat protection over commercial live specimen capture and habitat fragmentation.'
    },
    {
      icon: <Waves className="w-5 h-5 text-cyan-300" />,
      title: 'Scientific Accuracy',
      desc: 'Every taxonomic profile, salinity parameter, and habitat range is curated in close alignment with peer-reviewed marine biology and verified field data.'
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-[#64D8E5]" />,
      title: 'Community Stewardship',
      desc: 'Supporting localized coastal communities whose traditional knowledge and stewardship are indispensable to preserving global reefs.'
    }
  ];

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="relative mb-16 bg-[#071C25]/60 border border-[#0B5363]/60 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md overflow-hidden">
        <CornerAccents size={16} color="#64D8E5" />

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Syne'] text-[#F5FAFC] tracking-tight">
            The AQUORA Odyssey
          </h1>

          <p className="text-sm sm:text-base text-[#A7BDC6] mt-4 leading-relaxed">
            Born from a profound awe of the benthic abyss and sunlit reef canopies, AQUORA is an independent digital marine sanctuary built to bridge scientific taxonomy with cinematic visual discovery.
          </p>
        </div>
      </div>

      {/* Brand Story & Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20">
        <div className="lg:col-span-7 bg-[#071C25]/70 border border-[#0B5363]/70 rounded-3xl p-8 sm:p-12 backdrop-blur-md flex flex-col justify-between">
          <CornerAccents size={14} color="#64D8E5" />

          <div>
            <span className="text-xs font-mono text-[#64D8E5] tracking-widest uppercase block mb-3">
              OUR MISSION
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-['Syne'] text-white tracking-tight mb-6 leading-snug">
              "Discover life beneath the surface."
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-[#A7BDC6] leading-relaxed">
              <p>
                The ocean is not a barren expanse; it is Earth's largest living circulatory system. Yet human perception frequently stops at the mirror reflection of the surface waves. Beneath that boundary exists an architectural world of bioluminescent signalers, ancient bony fish lineages, and intricate symbiosis.
              </p>
              <p>
                AQUORA was conceptualized as a modern marine exploration platform to make high-fidelity aquatic education visceral and memorable. We document freshwater floodplains and coral pinnacles with equal rigor, demonstrating how water connectivity binds global ecosystems.
              </p>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-[#0B5363]/40 flex items-center justify-between">
            <div>
              <span className="font-mono text-xs text-white font-semibold block">Founded 2026</span>
              <span className="text-[11px] font-mono text-[#A7BDC6]">Independent Ocean Initiative</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#0B5363]/40 border border-[#64D8E5]/40 flex items-center justify-center">
              <Waves className="w-6 h-6 text-[#64D8E5]" />
            </div>
          </div>
        </div>

        {/* Visually Rich Underwater Scenery Card */}
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#0B5363]/70 bg-[#071C25] min-h-[380px] flex flex-col justify-end p-8">
          <img
            src={`${import.meta.env.BASE_URL}assets/images/ocean-depths.jpg`}
            alt="Deep oceanic abyss rays"
            className="absolute inset-0 w-full h-full object-cover filter brightness-75 contrast-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02090D] via-[#02090D]/40 to-transparent" />

          <div className="relative z-10">
            <span className="text-[11px] font-mono text-[#64D8E5] uppercase tracking-wider block mb-1">
              PELAGIC HORIZON
            </span>
            <h3 className="text-xl font-bold font-['Syne'] text-white mb-2">
              The Unmapped Abyss
            </h3>
            <p className="text-xs text-[#A7BDC6] leading-relaxed">
              We have better maps of the surface of Mars than of the ocean floor. Every expedition uncovers organisms adapted to pressures that would crush steel submarines.
            </p>
          </div>
        </div>
      </div>

      {/* Core Values Grid */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono text-[#64D8E5] tracking-widest uppercase block mb-2">
            GUIDING PRINCIPLES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Syne'] text-white tracking-tight">
            Our Exploration Values
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#071C25]/60 border border-[#0B5363]/60 hover:border-[#64D8E5]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-xl bg-white/5 inline-flex mb-4">
                  {val.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {val.title}
                </h3>
                <p className="text-xs text-[#A7BDC6] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Big Visual CTA Strip */}
      <div className="relative bg-[#071C25]/80 border border-[#64D8E5]/40 rounded-3xl p-8 sm:p-14 text-center backdrop-blur-md overflow-hidden">
        <CornerAccents size={16} color="#64D8E5" />

        <div className="max-w-2xl mx-auto relative z-10">
          <Sparkles className="w-8 h-8 text-[#64D8E5] mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black font-['Syne'] text-white tracking-tight mb-4">
            Ready to Explore the Archive?
          </h2>
          <p className="text-xs sm:text-sm text-[#A7BDC6] leading-relaxed mb-8">
            Dive into our species catalog to learn about vibrant bettas, psychedelic mandarinfish, and gentle whale sharks.
          </p>

          <Link
            to="/fishes"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-all shadow-xl shadow-cyan-500/25"
          >
            <span>Browse All Fish Species</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
