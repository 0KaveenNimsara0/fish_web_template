import type { OceanExperience } from '../types/species';

const BASE = import.meta.env.BASE_URL;

export const experiencesList: OceanExperience[] = [
  {
    id: 'exp-reef-snorkeling',
    title: 'Coral Reef Snorkeling Expedition',
    tagline: 'Glide above vibrant barrier reefs teeming with biodiversity.',
    duration: '3.5 Hours',
    difficulty: 'Beginner',
    location: 'Protected Atoll Marine Reserve',
    depthRange: '1 – 5 meters',
    image: `${BASE}assets/images/coral-snorkeling.jpg`,
    overview: 'An accessible, sunlit marine safari through shallow coral gardens. Led by marine naturalists, you will observe anemone colonies, grazing schools of surgeonfish, and harmless blacktip reef sharks resting over white sand channels.',
    highlights: [
      'Encounters with clownfishes, butterflyfishes, and sea turtles',
      'Gentle drift over intact Acropora coral fields',
      'Small group size (maximum 6 explorers per marine guide)'
    ],
    included: [
      'High-grade anti-fog mask, snorkel, and fins',
      'Eco-certified buoyancy vest',
      'Educational marine briefing and post-swim ID debrief',
      'Fresh tropical refreshments & hydration'
    ],
    recommendedGear: 'Reef-safe sunscreen, rash guard, and underwater camera'
  },
  {
    id: 'exp-guided-diving',
    title: 'Offshore Guided Deep Diving',
    tagline: 'Descend along oceanic drop-offs into pelagic blue territory.',
    duration: 'Full Day (2 Dives)',
    difficulty: 'Intermediate',
    location: 'Outer Seamount Pinnacles',
    depthRange: '18 – 30 meters',
    image: `${BASE}assets/images/guided-diving.jpg`,
    overview: 'Journey out to oceanic seamounts where nutrient-rich upwellings attract pelagic megafauna. Glide alongside majestic giant manta rays, schooling barracudas, and wandering whale sharks patrolling open currents.',
    highlights: [
      'Stationary observation at natural pelagic cleaning stations',
      'Diving along dramatic vertical coral walls plunging hundreds of meters',
      'Experienced dive master leading with surface-marker safety support'
    ],
    included: [
      'Dual tank dive excursions with enriched air nitrox option',
      'Complete dive computer and regulator setup inspection',
      'Marine biologist host discussing ocean currents and migrations',
      'Nutritious onboard lunch and warm surface deck towels'
    ],
    recommendedGear: 'Valid Open Water / Advanced certification card, logbook, 3mm wetsuit'
  },
  {
    id: 'exp-aquarium-discovery',
    title: 'Aquarium & Research Discovery Walk',
    tagline: 'An intimate behind-the-scenes encounter with marine conservationists.',
    duration: '2.5 Hours',
    difficulty: 'All Ages',
    location: 'AQUORA Marine Biology Research Center',
    depthRange: 'Surface Lab & Glass Observatories',
    image: `${BASE}assets/images/aquarium-discovery.jpg`,
    overview: 'Step behind closed laboratory doors to witness active coral micro-fragmentation experiments, seahorse breeding nurseries, and veterinary rehabilitation tanks. Ideal for families and curious minds wanting to understand ocean stewardship.',
    highlights: [
      'Hands-on microscopic inspection of live coral polyp larvae',
      'Visit to the private endangered freshwater and saltwater propagation labs',
      'Interactive Q&A session with resident marine biologists'
    ],
    included: [
      'Full VIP access to private lab wings and surface catwalks',
      'Interactive specimen identification field handbook',
      'Commemorative ocean conservation certificate'
    ],
    recommendedGear: 'Comfortable flat walking shoes, curiosity, notebook'
  },
  {
    id: 'exp-marine-photography',
    title: 'Pelagic Marine Photography Workshop',
    tagline: 'Master underwater composition, natural light, and animal behavior.',
    duration: '5 Hours',
    difficulty: 'Intermediate',
    location: 'Sunken Lagoon & Pinnacle Flats',
    depthRange: '3 – 15 meters',
    image: `${BASE}assets/images/marine-photography.jpg`,
    overview: 'Crafted for photographers eager to capture the subtle poetry of light beneath the sea. Learn how to work with underwater strobes, backscatter reduction, wide-angle silhouettes, and macro portraits of cryptic reef species.',
    highlights: [
      'Private 1-on-1 critique and compositional guidance from a published marine photographer',
      'Opportunities for split-level (over-under) surface imagery during golden hour',
      'Hands-on color grading workshop for RAW underwater captures'
    ],
    included: [
      'Dedicated photography chase boat with specialized camera wash stations',
      'Color calibration charts and lens port cleaning kits',
      'Digital underwater editing preset pack by AQUORA artists'
    ],
    recommendedGear: 'Underwater camera housing with dome or macro port, dual strobes or video lights'
  }
];
