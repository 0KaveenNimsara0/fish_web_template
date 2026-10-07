import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../components/hero/HeroSection';
import { FeaturedSpecies } from '../components/home/FeaturedSpecies';
import { BiodiversitySection } from '../components/home/BiodiversitySection';
import { ExperiencesTeaser } from '../components/home/ExperiencesTeaser';
import { ConservationPillars } from '../components/home/ConservationPillars';

export const HomePage: React.FC = () => {
  useDocumentTitle('AQUORA — Discover Life Beneath the Surface');

  return (
    <div className="relative">
      {/* Hero Section inspired directly by reference video */}
      <HeroSection />

      {/* Featured Species Showcase */}
      <FeaturedSpecies />

      {/* Ocean Biodiversity Editorial & Depth Strata */}
      <BiodiversitySection />

      {/* Ocean Experiences Teaser */}
      <ExperiencesTeaser />

      {/* Conservation & Stewardship Commitment */}
      <ConservationPillars />
    </div>
  );
};
