import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { heroSlides } from '../../data/heroSlides';
import { TransparentVideoFish } from './TransparentVideoFish';

export const HeroSection: React.FC = () => {
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const fishContainerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);

  // Single featured specimen (Betta splendens live video)
  const activeSlide = heroSlides[0];

  // GSAP transition when slide changes
  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Animate fish in with cinematic scale and fade
      if (fishContainerRef.current) {
        gsap.fromTo(
          fishContainerRef.current,
          { opacity: 0.2, scale: 0.92, x: 50 },
          { opacity: 1, scale: 1, x: 0, duration: 1.1, ease: 'power3.out' }
        );
      }

      // Animate heading letters
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0.3, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
        );
      }

      // Animate supporting text
      if (textContentRef.current) {
        gsap.fromTo(
          textContentRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' }
        );
      }
    }, heroContainerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroContainerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
      aria-label="Aquora Featured Hero"
    >
      {/* Dynamic ambient radial lighting: deep ocean teal & cyan (no red tint) */}
      <div
        className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20 pointer-events-none -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, #0B5363 0%, rgba(100,216,229,0.12) 40%, transparent 70%)',
        }}
      />

      {/* Main Hero Content directly on background without card container */}
      <div className="relative w-full max-w-7xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col justify-between py-4">


          {/* Middle Content Layout: Split Left Typography and Right Fish */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-4 pt-4 sm:pt-8 lg:pt-12">
            {/* Left Typography Block */}
            <div className="lg:col-span-7 relative z-20 flex flex-col justify-center">
              {/* Eyebrow text matching video: "BEAUTY OF THE OCEAN" */}
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[1px] bg-[#64D8E5]/70" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.35em] text-[#64D8E5]">
                  {activeSlide.eyebrow}
                </span>
              </div>

              {/* Huge Monolithic "FISH" Heading matching video reference */}
              <div className="overflow-visible py-1">
                <h1
                  ref={titleRef}
                  className="font-black font-['Syne'] text-7xl sm:text-8xl md:text-9xl lg:text-[11.5rem] leading-[0.88] tracking-tighter text-[#F5FAFC] drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)] uppercase select-none"
                >
                  {activeSlide.title}
                </h1>
              </div>

              {/* Species Identification & Description */}
              <div ref={textContentRef} className="mt-4 sm:mt-6 max-w-xl">
                <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-[#F5FAFC] mb-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full bg-[#64D8E5]"
                  />
                  <span>{activeSlide.speciesName}</span>
                  <span className="text-xs font-normal italic text-[#A7BDC6]">
                    ({activeSlide.scientificName})
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#A7BDC6] leading-relaxed mb-8">
                  {activeSlide.description}
                </p>

                {/* Primary & Secondary Call to Action Buttons */}
                <div className="flex flex-wrap items-center gap-4">
                  {/* Primary CTA */}
                  <Link
                    to="/fishes"
                    className="group relative inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-[#02090D] bg-[#64D8E5] hover:bg-white transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Explore Species</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {/* Secondary CTA */}
                  <Link
                    to="/experiences"
                    className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-[#F5FAFC] bg-[#071C25]/80 hover:bg-[#0B5363]/60 border border-[#64D8E5]/40 hover:border-[#64D8E5] transition-all duration-300 backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64D8E5]"
                  >
                    <Compass className="w-4 h-4 text-[#64D8E5]" />
                    <span>Discover the Ocean</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side: The Realistic Animated Fish Video Crossing The Boundary */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
              <div
                ref={fishContainerRef}
                className="relative w-full max-w-[460px] sm:max-w-[540px] lg:max-w-none lg:w-[700px] xl:w-[800px] 2xl:w-[860px] lg:absolute lg:right-0 xl:-right-8 2xl:-right-16 lg:-top-52 lg:translate-y-0 pointer-events-none -mt-6 sm:-mt-8 lg:mt-0"
              >
                {/* Soft ambient cyan glow behind fish (no red) */}
                <div
                  className="absolute inset-0 rounded-full blur-[80px] opacity-25 -z-10 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(100,216,229,0.3) 0%, transparent 65%)',
                  }}
                />

                {/* Animated Floating Fish Video without borders */}
                <div className="animate-underwater-drift">
                  <TransparentVideoFish
                    videoSrc={activeSlide.video || `${import.meta.env.BASE_URL}assets/fish/betta.mp4`}
                    posterSrc={activeSlide.image}
                    alt={`${activeSlide.speciesName} specimen swimming`}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator linking to next section */}
          <div className="flex justify-center mt-6">
            <a
              href="#featured-species"
              className="group inline-flex flex-col items-center gap-1.5 text-xs font-mono tracking-widest text-[#A7BDC6]/70 hover:text-[#64D8E5] transition-colors focus:outline-none"
              aria-label="Scroll down to featured species section"
            >
              <span className="text-[10px] uppercase">Scroll Down</span>
              <div className="w-6 h-9 rounded-full border border-[#0B5363] flex items-start justify-center p-1 group-hover:border-[#64D8E5] transition-colors">
                <ArrowDown className="w-3.5 h-3.5 text-[#64D8E5] animate-bounce" />
              </div>
            </a>
          </div>
        </div>
    </section>
  );
};
