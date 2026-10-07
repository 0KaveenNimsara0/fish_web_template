export type WaterType = 'Freshwater' | 'Marine (Saltwater)' | 'Brackish';

export type Habitat = 
  | 'Coral Reef'
  | 'Deep Ocean'
  | 'Coastal & Mangrove'
  | 'Freshwater Rivers & Streams'
  | 'Open Pelagic'
  | 'Kelp Forests';

export interface Species {
  id: string;
  slug: string;
  commonName: string;
  scientificName: string;
  family: string;
  waterType: WaterType;
  habitat: Habitat;
  depthRange: string;
  approxSize: string;
  diet: string;
  geographicDistribution: string;
  description: string;
  shortDescription: string;
  heroImage: string;
  transparentImage?: string;
  gallery: {
    url: string;
    caption: string;
  }[];
  interestingFacts: string[];
  temperament: string;
  lifespan: string;
  conservationStatusNote: string;
  featured?: boolean;
}

export interface HeroSlideData {
  id: string;
  slideNumber: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  speciesName: string;
  scientificName: string;
  waterType: WaterType;
  habitat: Habitat;
  description: string;
  image: string;
  video?: string;
  accentColor: string; // e.g. #F35B83 or #64D8E5
  accentGlow: string;
  slug: string;
}

export interface OceanExperience {
  id: string;
  title: string;
  tagline: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Ages';
  location: string;
  depthRange: string;
  image: string;
  overview: string;
  highlights: string[];
  included: string[];
  recommendedGear: string;
}

export interface EnquiryFormData {
  experienceId: string;
  experienceTitle: string;
  fullName: string;
  email: string;
  participants: number;
  preferredDate: string;
  message: string;
}
