import { useState } from 'react';
import { Clock, MapPin, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { experiencesList } from '../data/experiencesData';
import type { OceanExperience } from '../types/species';
import { Badge } from '../components/common/Badge';
import { CornerAccents } from '../components/common/CornerAccents';
import { EnquiryModal } from '../components/experiences/EnquiryModal';

export const ExperiencesPage: React.FC = () => {
  useDocumentTitle('Ocean Experiences | Field Expeditions');
  const [selectedExperience, setSelectedExperience] = useState<OceanExperience | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenEnquiry = (exp: OceanExperience) => {
    setSelectedExperience(exp);
    setModalOpen(true);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="relative mb-16 bg-[#071C25]/60 border border-[#0B5363]/60 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md overflow-hidden">
        <CornerAccents size={16} color="#64D8E5" />

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-['Syne'] text-[#F5FAFC] tracking-tight">
            Ocean Experiences & Field Expeditions
          </h1>

          <p className="text-sm sm:text-base text-[#A7BDC6] mt-4 leading-relaxed">
            Move beyond digital observation. Step into active marine field encounters guided by certified marine naturalists, adhering strictly to non-extractive, low-impact stewardship principles.
          </p>
        </div>
      </div>

      {/* Experiences Detailed Editorial Cards */}
      <div className="space-y-12">
        {experiencesList.map((exp, index) => {
          const isEven = index % 2 === 0;
          return (
            <article
              key={exp.id}
              className="relative bg-[#071C25]/75 border border-[#0B5363]/75 rounded-3xl overflow-hidden backdrop-blur-md shadow-2xl shadow-black/60 transition-all duration-300 hover:border-[#64D8E5]/50"
            >
              <CornerAccents size={14} color="#64D8E5" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Image Section */}
                <div
                  className={`lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] overflow-hidden bg-[#02090D] ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071C25] via-transparent to-transparent opacity-60" />

                  <div className="absolute top-4 left-4">
                    <Badge label={exp.difficulty} variant="cyan" size="md" />
                  </div>
                </div>

                {/* Content Section */}
                <div
                  className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    {/* Top Metadata */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#64D8E5] uppercase tracking-wider mb-2">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5 text-cyan-200">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                      <span>•</span>
                      <span>DEPTH: {exp.depthRange}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold font-['Syne'] text-white mb-2 leading-tight">
                      {exp.title}
                    </h2>

                    <p className="text-xs sm:text-sm italic text-[#64D8E5] mb-4">
                      "{exp.tagline}"
                    </p>

                    <p className="text-xs sm:text-sm text-[#A7BDC6] leading-relaxed mb-6">
                      {exp.overview}
                    </p>

                    {/* Highlights bullet points */}
                    <div className="mb-6">
                      <span className="text-[11px] font-mono tracking-wider text-white uppercase block mb-2.5 font-semibold">
                        Expedition Highlights:
                      </span>
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#A7BDC6]"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-[#64D8E5] shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Inclusions */}
                    <div className="p-3.5 rounded-xl bg-[#02090D]/60 border border-white/5 mb-6 text-xs text-[#A7BDC6]">
                      <span className="font-mono text-[10px] text-cyan-300 uppercase block mb-1">
                        Included In Package:
                      </span>
                      <p>{exp.included.join(' • ')}</p>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="pt-4 border-t border-[#0B5363]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[11px] font-mono text-[#A7BDC6]/70 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      Strict no-touch wildlife code enforced
                    </span>

                    <button
                      onClick={() => handleOpenEnquiry(exp)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-[#64D8E5] text-[#02090D] hover:bg-white transition-all shadow-lg shadow-cyan-500/20"
                    >
                      <span>Enquire About Expedition</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        experience={selectedExperience}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
