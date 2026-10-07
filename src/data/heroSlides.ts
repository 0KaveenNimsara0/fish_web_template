import type { HeroSlideData } from '../types/species';

const BASE = import.meta.env.BASE_URL;

export const heroSlides: HeroSlideData[] = [
  {
    id: 'hero-1',
    slideNumber: '01',
    title: 'FISH',
    eyebrow: 'BEAUTY OF THE OCEAN',
    subtitle: 'Betta splendens — Freshwater Splendor',
    speciesName: 'Siamese Fighting Fish',
    scientificName: 'Betta splendens',
    waterType: 'Freshwater',
    habitat: 'Freshwater Rivers & Streams',
    description: 'Discover life beneath the surface. Journey into the aquatic sanctuary where vibrant life forms paint the abyss.',
    image: `${BASE}assets/fish/hero-betta.png`,
    video: `${BASE}assets/fish/betta.mp4`,
    accentColor: '#64D8E5', // vibrant cyan
    accentGlow: 'rgba(100, 216, 229, 0.35)',
    slug: 'siamese-fighting-fish'
  },
  {
    id: 'hero-2',
    slideNumber: '02',
    title: 'FISH',
    eyebrow: 'AMAZONIAN JEWELS',
    subtitle: 'Symphysodon aequifasciatus — Disc of the Flooded Forest',
    speciesName: 'Blue Diamond Discus',
    scientificName: 'Symphysodon aequifasciatus',
    waterType: 'Freshwater',
    habitat: 'Freshwater Rivers & Streams',
    description: 'Submerged royalty navigating ancient riverways, illuminated by electric cyan striations and calm oceanic grace.',
    image: `${BASE}assets/fish/hero-discus.png`,
    accentColor: '#64D8E5', // vibrant cyan
    accentGlow: 'rgba(100, 216, 229, 0.45)',
    slug: 'blue-diamond-discus'
  },
  {
    id: 'hero-3',
    slideNumber: '03',
    title: 'FISH',
    eyebrow: 'REEF KALEIDOSCOPE',
    subtitle: 'Synchiropus splendidus — True Cellular Blue',
    speciesName: 'Psychedelic Mandarinfish',
    scientificName: 'Synchiropus splendidus',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    description: 'Psychedelic dragonets dancing at twilight across fragile coral sanctuaries, bearing rare cellular azure pigments.',
    image: `${BASE}assets/fish/hero-mandarin.png`,
    accentColor: '#F35B83',
    accentGlow: 'rgba(243, 91, 131, 0.45)',
    slug: 'mandarinfish'
  }
];
