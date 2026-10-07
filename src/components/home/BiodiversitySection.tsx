import React, { useState } from 'react';
import { Droplet, Sun, Anchor } from 'lucide-react';
import { CornerAccents } from '../common/CornerAccents';

interface DepthZone {
  id: string;
  name: string;
  meters: string;
  description: string;
  lightLevel: string;
  typicalInhabitants: string;
  pressure: string;
  temp: string;
}

const depthZones: DepthZone[] = [
  {
    id: 'epipelagic',
    name: 'Epipelagic (Sunlight Zone)',
    meters: '0 – 200 meters',
    description: 'The sunlit surface layer where 90% of all marine life thrives. Photosynthesis powers vast phytoplankton blooms that sustain ocean food chains.',
    lightLevel: 'Full daylight penetration',
    typicalInhabitants: 'Coral reefs, clownfish, manta rays, whale sharks, yellow tangs',
    pressure: '1 to 20 atm',
    temp: '12°C to 30°C'
  },
  {
    id: 'mesopelagic',
    name: 'Mesopelagic (Twilight Zone)',
    meters: '200 – 1,000 meters',
    description: 'Faint blue twilight where sunlight fades into eternal twilight. Inhabitants have evolved oversized tubular eyes and bioluminescent counterillumination.',
    lightLevel: 'Minimal faint blue photons',
    typicalInhabitants: 'Lanternfish, hatchetfish, giant squids, snipe eels',
    pressure: '20 to 100 atm',
    temp: '4°C to 12°C'
  },
  {
    id: 'bathypelagic',
    name: 'Bathypelagic (Midnight Zone)',
    meters: '1,000 – 4,000 meters',
    description: 'Complete pitch darkness except for biological luminescence. Organisms endure near-freezing temperatures and crushing hydrostatic pressure.',
    lightLevel: 'Bioluminescence only',
    typicalInhabitants: 'Anglerfish, gulper eels, vampire squids, gulper sharks',
    pressure: '100 to 400 atm',
    temp: '1°C to 4°C'
  },
  {
    id: 'abyssopelagic',
    name: 'Abyssopelagic (The Abyss)',
    meters: '4,000 – 6,000+ meters',
    description: 'The immense ocean floor plains and deep trenches. Organisms rely entirely on "marine snow" — organic detritus falling from the sunlit world above.',
    lightLevel: 'Absolute zero solar photons',
    typicalInhabitants: 'Tripod fish, deep-sea amphipods, xenophyophores, grenadiers',
    pressure: 'Exceeding 600 atm',
    temp: 'Near 0°C to 2°C'
  }
];

export const BiodiversitySection: React.FC = () => {
  const [activeZone, setActiveZone] = useState<DepthZone>(depthZones[0]);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold font-['Syne'] text-[#F5FAFC] tracking-tight">
          The Strata of Ocean Biodiversity
        </h2>
        <p className="text-[#A7BDC6] text-sm sm:text-base mt-4 leading-relaxed">
          Over 71% of Earth is cradled by water, holding 99% of our planet's living space. Journey downward through the vertical layers that harbor life.
        </p>
      </div>

      {/* Main Interactive Editorial Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Zone Selection Buttons */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="text-xs font-mono text-[#A7BDC6]/70 uppercase tracking-wider px-2">
            Select Oceanic Stratum
          </span>
          {depthZones.map((zone, idx) => {
            const isSelected = activeZone.id === zone.id;
            return (
              <button
                key={zone.id}
                onClick={() => setActiveZone(zone)}
                className={`relative p-5 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#071C25] border-[#64D8E5] shadow-lg shadow-cyan-950/50'
                    : 'bg-[#041219]/60 hover:bg-[#071C25]/80 border-[#0B5363]/50 hover:border-[#64D8E5]/40 text-[#A7BDC6]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#64D8E5]">
                    0{idx + 1} //
                  </span>
                  <span className="text-xs font-mono text-cyan-200/70">{zone.meters}</span>
                </div>
                <h3
                  className={`text-base sm:text-lg font-bold mt-2 ${
                    isSelected ? 'text-white' : 'text-[#F5FAFC]/90'
                  }`}
                >
                  {zone.name.split(' ')[0]}
                </h3>
                <span className="text-xs text-[#A7BDC6] mt-0.5">
                  {zone.name.replace(zone.name.split(' ')[0], '')}
                </span>

                {isSelected && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#64D8E5] shadow-sm shadow-[#64D8E5]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Active Zone In-depth Explorer Card */}
        <div className="lg:col-span-8 relative bg-[#071C25]/80 border border-[#0B5363]/80 rounded-3xl p-6 sm:p-10 flex flex-col justify-between backdrop-blur-md shadow-2xl overflow-hidden">
          <CornerAccents size={14} color="#64D8E5" />

          {/* Background depth ambient illustration */}
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-20"
            style={{
              background:
                activeZone.id === 'epipelagic'
                  ? 'radial-gradient(circle, #64D8E5, transparent)'
                  : activeZone.id === 'mesopelagic'
                  ? 'radial-gradient(circle, #0B5363, transparent)'
                  : 'radial-gradient(circle, #F35B83, transparent)',
            }}
          />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono font-bold tracking-widest text-[#64D8E5] uppercase">
                STRATUM METRICS
              </span>
              <span className="text-xs font-mono text-[#A7BDC6]">• {activeZone.meters}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold font-['Syne'] text-white tracking-tight mb-4">
              {activeZone.name}
            </h3>

            <p className="text-sm sm:text-base text-[#A7BDC6] leading-relaxed mb-8 max-w-2xl">
              {activeZone.description}
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-[#02090D]/70 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#64D8E5] mb-1">
                  <Sun className="w-3.5 h-3.5" />
                  <span>LIGHT PENETRATION</span>
                </div>
                <p className="text-xs font-medium text-white">{activeZone.lightLevel}</p>
              </div>

              <div className="bg-[#02090D]/70 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F35B83] mb-1">
                  <Anchor className="w-3.5 h-3.5" />
                  <span>HYDROSTATIC PRESSURE</span>
                </div>
                <p className="text-xs font-medium text-white">{activeZone.pressure}</p>
              </div>

              <div className="bg-[#02090D]/70 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-1">
                  <Droplet className="w-3.5 h-3.5" />
                  <span>TEMPERATURE RANGE</span>
                </div>
                <p className="text-xs font-medium text-white">{activeZone.temp}</p>
              </div>
            </div>

            {/* Key Inhabitants */}
            <div className="p-4 rounded-xl bg-[#041219]/60 border border-[#0B5363]/50">
              <span className="text-[11px] font-mono tracking-wider text-[#A7BDC6]/70 uppercase block mb-1">
                Typical Biomass Inhabitants
              </span>
              <p className="text-sm text-cyan-200">{activeZone.typicalInhabitants}</p>
            </div>
          </div>

          {/* Bottom Planetary Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-8 border-t border-[#0B5363]/40 text-center">
            <div>
              <span className="block text-xl sm:text-2xl font-black font-['Syne'] text-white">
                71%
              </span>
              <span className="text-[11px] font-mono text-[#A7BDC6]/80">Global Coverage</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black font-['Syne'] text-[#64D8E5]">
                95%
              </span>
              <span className="text-[11px] font-mono text-[#A7BDC6]/80">Unmapped Abyssal Floor</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black font-['Syne'] text-[#F35B83]">
                240k+
              </span>
              <span className="text-[11px] font-mono text-[#A7BDC6]/80">Cataloged Species</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black font-['Syne'] text-cyan-200">
                50-80%
              </span>
              <span className="text-[11px] font-mono text-[#A7BDC6]/80">Atmospheric Oxygen</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
