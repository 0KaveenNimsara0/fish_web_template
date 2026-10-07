const BASE = import.meta.env.BASE_URL;
import type { Species } from '../types/species';

export const speciesList: Species[] = [
  {
    id: 'sp-1',
    slug: 'siamese-fighting-fish',
    commonName: 'Siamese Fighting Fish (Betta)',
    scientificName: 'Betta splendens',
    family: 'Osphronemidae',
    waterType: 'Freshwater',
    habitat: 'Freshwater Rivers & Streams',
    depthRange: '0.1 – 1.5 meters',
    approxSize: '6.5 – 8 cm',
    diet: 'Carnivorous (small aquatic insects, zooplankton, mosquito larvae)',
    geographicDistribution: 'Southeast Asia (Mekong & Chao Phraya basins, Thailand, Cambodia)',
    shortDescription: 'Renowned for dramatic, flowing fins and dazzling iridescence, equipped with a labyrinth organ to breathe atmospheric air.',
    description: 'The Siamese fighting fish (Betta splendens) is a freshwater marvel native to the stagnant pools, slow-moving floodplains, and rice paddies of Southeast Asia. Beyond their brilliant coloration and expansive tail varieties, bettas possess a unique respiratory adaptation known as the labyrinth organ, enabling them to extract oxygen directly from atmospheric air at the surface of warm, oxygen-depleted waters.',
    heroImage: `${BASE}assets/fish/hero-betta.png`,
    transparentImage: `${BASE}assets/fish/hero-betta.png`,
    gallery: [
      { url: `${BASE}assets/fish/hero-betta.jpg`, caption: 'High-detail close-up of caudal fin iridescence' },
      { url: `${BASE}assets/images/tropical-shoal.jpg`, caption: 'Vegetation-rich freshwater riparian environment' }
    ],
    interestingFacts: [
      'Equipped with a specialized labyrinth organ, allowing them to breathe air from above the water line.',
      'Males construct elaborate bubble nests at the water surface to incubate fertilized eggs until hatching.',
      'Fiercely territorial males display expansive opercular flares and spread their fins when asserting territory.'
    ],
    temperament: 'Territorial and solitary (males)',
    lifespan: '3 – 5 years in optimal conditions',
    conservationStatusNote: 'Vulnerable in native wild wetlands due to urban development and agricultural runoff',
    featured: true
  },
  {
    id: 'sp-2',
    slug: 'blue-diamond-discus',
    commonName: 'Blue Diamond Discus',
    scientificName: 'Symphysodon aequifasciatus',
    family: 'Cichlidae',
    waterType: 'Freshwater',
    habitat: 'Freshwater Rivers & Streams',
    depthRange: '1.0 – 3.5 meters',
    approxSize: '15 – 20 cm',
    diet: 'Omnivorous (periphyton, aquatic micro-invertebrates, plant detritus)',
    geographicDistribution: 'South America (Amazon River Basin floodplains, Brazil, Peru, Colombia)',
    shortDescription: 'The celebrated "King of the Aquarium", featuring a disk-like compressed profile with electric teal striations.',
    description: 'Revered worldwide as the aristocrat of freshwater species, the Discus inhabits warm, calm backwaters and submerged tangle roots within the Amazon basin. Their laterally compressed, circular bodies allow effortless navigation between flooded forest timber. Discus exhibit remarkable parental care, with both parents secreting an epidermal nutrient mucus from their skin that nourishes their newly hatched fry.',
    heroImage: `${BASE}assets/fish/hero-discus.png`,
    transparentImage: `${BASE}assets/fish/hero-discus.png`,
    gallery: [
      { url: `${BASE}assets/fish/hero-discus.jpg`, caption: 'Iridescent cyan and amber lateral patterning' },
      { url: `${BASE}assets/images/ocean-depths.jpg`, caption: 'Submerged timber and slow river channels' }
    ],
    interestingFacts: [
      'Both parents nourish free-swimming fry directly from nutrient-rich mucus secreted on their skin.',
      'Extremely social cichlids that form tight-knit, hierarchical schooling pods among fallen trees.',
      'Display emotional color shifts; stress or contentment rapidly modulates stripe saturation.'
    ],
    temperament: 'Peaceful, calm schooling fish',
    lifespan: '10 – 15 years',
    conservationStatusNote: 'Native populations monitored amid regional deforestation and water siltation',
    featured: true
  },
  {
    id: 'sp-3',
    slug: 'mandarinfish',
    commonName: 'Mandarinfish (Psychedelic Dragonet)',
    scientificName: 'Synchiropus splendidus',
    family: 'Callionymidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '1 – 18 meters',
    approxSize: '6 – 7 cm',
    diet: 'Carnivorous (specialized micropredator feeding on harpacticoid copepods and amphipods)',
    geographicDistribution: 'Tropical Western Pacific (from the Ryukyu Islands down to Australia)',
    shortDescription: 'A psychedelic masterpiece of the reef, displaying cellular blue pigmentation and intricate labyrinthine motifs.',
    description: 'The Mandarinfish is one of the few known animal species possessing true blue cellular pigmentation (cyanophores) rather than structural physical coloration. Tucked into secluded reef crevices and silted silts, this secretive dragonet hops across dead coral heads foraging for tiny crustaceans. At twilight, bonded pairs ascend in a synchronized vertical courtship dance into the water column.',
    heroImage: `${BASE}assets/fish/hero-mandarin.png`,
    transparentImage: `${BASE}assets/fish/hero-mandarin.png`,
    gallery: [
      { url: `${BASE}assets/fish/hero-mandarin.jpg`, caption: 'Microscopic cellular pattern of cyanophores and orange rings' },
      { url: `${BASE}assets/images/coral-reef.jpg`, caption: 'Sheltered patch reef habitat with branching corals' }
    ],
    interestingFacts: [
      'Produces true blue cellular pigment (cyanophores), which is exceedingly rare in the animal kingdom.',
      'Lacks scales entirely; instead secretes a thick, pungent mucous coating containing bitter toxins that deter predators and parasites.',
      'Performs a synchronized ascending twilight ritual during which gametes are released into open current.'
    ],
    temperament: 'Shy, reclusive bottom-dweller',
    lifespan: '4 – 6 years',
    conservationStatusNote: 'Reef degradation and unmonitored ornamental trade impact local wild populations',
    featured: true
  },
  {
    id: 'sp-4',
    slug: 'clown-anemonefish',
    commonName: 'Ocellaris Clownfish',
    scientificName: 'Amphiprion ocellaris',
    family: 'Pomacentridae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '1 – 15 meters',
    approxSize: '8 – 11 cm',
    diet: 'Omnivorous (zooplankton, copepods, filamentous algae, sea anemone food scraps)',
    geographicDistribution: 'Indo-West Pacific (Eastern Indian Ocean to Northern Australia and Southeast Asia)',
    shortDescription: 'Iconic orange and white reef resident that lives in obligatory mutual symbiosis with venomous sea anemones.',
    description: 'The Ocellaris Clownfish thrives in an astonishing mutualistic relationship with giant sea anemones (such as Heteractis magnifica and Stichodactyla gigantea). Protected by a specialized mucus layer that lacks the biochemical triggers that fire anemone nematocysts (stinging cells), the clownfish receives sanctuary from predators while defending its host against corallivorous butterflyfishes.',
    heroImage: `${BASE}assets/images/clownfish.jpg`,
    gallery: [
      { url: `${BASE}assets/images/clownfish.jpg`, caption: 'Perched securely within venomous host tentacle clusters' },
      { url: `${BASE}assets/images/coral-reef.jpg`, caption: 'Sunlit barrier reef gardens' }
    ],
    interestingFacts: [
      'Born as sequential hermaphrodites (protandrous): all juveniles are male, with the largest individual in a group transitioning to female.',
      'Their protective mucus barrier prevents the host anemone from identifying them as prey or threat.',
      'Defends the host aggressively against butterflyfish and removes parasites and debris from the tentacles.'
    ],
    temperament: 'Semi-aggressive around host anemone',
    lifespan: '6 – 10 years in the wild (up to 20 in protected habitats)',
    conservationStatusNote: 'Vulnerable to warming seas causing coral and anemone bleaching events',
    featured: true
  },
  {
    id: 'sp-5',
    slug: 'regal-blue-tang',
    commonName: 'Regal Blue Tang (Palette Surgeonfish)',
    scientificName: 'Paracanthurus hepatus',
    family: 'Acanthuridae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '2 – 40 meters',
    approxSize: '20 – 31 cm',
    diet: 'Herbivorous & Planktivorous (grazes on benthic microalgae, zooplankton)',
    geographicDistribution: 'Indo-Pacific (East Africa to Japan, Great Barrier Reef, Samoa)',
    shortDescription: 'Cobalt-blue body accented with a dramatic black palette motif and a razor-sharp caudal defensive spine.',
    description: 'The Palette Surgeonfish is an active swimmer that darts along current-swept coral crests. As a surgeonfish, it bears sharp scalpel-like spines on both flanks of the caudal peduncle that can fold into grooves or erect defensively against predators. Juveniles form tight aggregations sheltering among branching Pocillopora coral branches.',
    heroImage: `${BASE}assets/images/blue-tang.jpg`,
    gallery: [
      { url: `${BASE}assets/images/blue-tang.jpg`, caption: 'Vivid royal blue body with bright yellow caudal fin' },
      { url: `${BASE}assets/images/reef-snorkeling.jpg`, caption: 'Clear tropical shallow lagoon' }
    ],
    interestingFacts: [
      'Equipped with venom-infused, razor-sharp caudal scalpels for self-defense when threatened.',
      'Plays a vital ecological role by grazing on turf algae, preventing reefs from becoming smothered.',
      'Can "play dead" when startled, lying completely motionless on its side among coral rubble.'
    ],
    temperament: 'Active, social cruiser',
    lifespan: '12 – 20 years',
    conservationStatusNote: 'Common across broad geographic ranges, though reliant on healthy coral cover',
    featured: true
  },
  {
    id: 'sp-6',
    slug: 'red-lionfish',
    commonName: 'Red Lionfish',
    scientificName: 'Pterois volitans',
    family: 'Scorpaenidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '2 – 55 meters',
    approxSize: '30 – 38 cm',
    diet: 'Carnivorous (ambush predator of juvenile reef fishes, crabs, and shrimp)',
    geographicDistribution: 'Native to Indo-Pacific; invasive across the Caribbean and Western Atlantic',
    shortDescription: 'Striking predatory beauty with venomous fan-like dorsal spines and hypnotic banded coloration.',
    description: 'With its elaborate feather-like fins and crimson zebra stripes, the Red Lionfish appears almost ethereal as it hovers above rocky ledges. Beneath its dramatic plumage lie eighteen defensive spines equipped with neuromuscular venom. Lionfishes use their oversized pectoral fins to corner prey before striking with lightning-fast suction feeding.',
    heroImage: `${BASE}assets/images/lionfish.jpg`,
    gallery: [
      { url: `${BASE}assets/images/lionfish.jpg`, caption: 'Extended feather-like dorsal rays and banded pectorals' },
      { url: `${BASE}assets/images/coral-reef.jpg`, caption: 'Drop-off overhang in tropical reef' }
    ],
    interestingFacts: [
      'Can expand its stomach up to 30 times its normal volume during a single feeding frenzy.',
      'Emits low-frequency vibrations with pectoral fin flutters to herd unsuspecting small fish.',
      'Has no natural predators in the Western Atlantic, where it is an ecologically disruptive invasive species.'
    ],
    temperament: 'Solitary, deliberate ambush hunter',
    lifespan: '10 – 15 years',
    conservationStatusNote: 'Abundant native populations; heavily managed as invasive in the Atlantic',
    featured: true
  },
  {
    id: 'sp-7',
    slug: 'whale-shark',
    commonName: 'Whale Shark',
    scientificName: 'Rhincodon typus',
    family: 'Rhincodontidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Open Pelagic',
    depthRange: '0 – 1,900 meters',
    approxSize: '10 – 14 meters',
    diet: 'Filter feeder (macro-zooplankton, krill, fish eggs, small squid, shoaling sardines)',
    geographicDistribution: 'Circumglobal across all tropical and warm-temperate oceans',
    shortDescription: 'The gentle giant of the ocean and the largest known extant non-mammalian vertebrate on Earth.',
    description: 'Reaching lengths exceeding 12 meters, the Whale Shark cruises pelagic waterways like a living constellation, its blue-grey back adorned with unique white spot patterns as distinctive as human fingerprints. Despite their colossal proportions, whale sharks are docile filter-feeders that pose zero danger to humans, filtering over 600,000 liters of water every hour through spongy gill rakers.',
    heroImage: `${BASE}assets/images/whale-shark.jpg`,
    gallery: [
      { url: `${BASE}assets/images/whale-shark.jpg`, caption: 'Colossal silhouette illuminated by surface sunlight' },
      { url: `${BASE}assets/images/guided-diving.jpg`, caption: 'Pelagic encounter along deep oceanic trenches' }
    ],
    interestingFacts: [
      'Each individual shark has a completely unique checkerboard pattern of spots used by biologists for computer-aided identification.',
      'Possesses dermal denticles on its eyeballs (tiny teeth-like scales) for physical ocular protection.',
      'Can dive to crushing depths of nearly 2,000 meters before returning to warm surface layers to bask.'
    ],
    temperament: 'Gentle, solitary pelagic nomad',
    lifespan: '80 – 130 years',
    conservationStatusNote: 'Classified as Endangered globally due to vessel strikes and historical fisheries',
    featured: true
  },
  {
    id: 'sp-8',
    slug: 'giant-oceanic-manta-ray',
    commonName: 'Giant Oceanic Manta Ray',
    scientificName: 'Mobula birostris',
    family: 'Mobulidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Open Pelagic',
    depthRange: '0 – 1,000 meters',
    approxSize: '4.5 – 7.0 meters wingspan',
    diet: 'Filter feeder (specialized on dense swarms of zooplankton)',
    geographicDistribution: 'Worldwide in tropical, subtropical, and temperate open ocean waters',
    shortDescription: 'Majestic oceanic flyer with broad pectoral wings and cephalic fins, renowned for extraordinary intelligence.',
    description: 'Gliding through open ocean blue with the grace of an eagle, the Giant Oceanic Manta Ray possesses the largest brain-to-body weight ratio of any cold-blooded fish. They unfurl flexible cephalic horn-like fins to channel plankton-dense waters into their broad mouths. Mantas regularly visit offshore seamounts and reef cleaning stations, where wrasses remove parasites.',
    heroImage: `${BASE}assets/images/manta-ray.jpg`,
    gallery: [
      { url: `${BASE}assets/images/manta-ray.jpg`, caption: 'Massive wingspan unfurled above deep sea current' },
      { url: `${BASE}assets/images/guided-diving.jpg`, caption: 'Approaching an offshore cleaning station' }
    ],
    interestingFacts: [
      'Possesses the largest brain of any fish species and has passed mirror self-recognition tests in cognitive studies.',
      'Regularly executes graceful barrel-roll maneuvers while feeding to stay inside dense plankton plumes.',
      'Unlike stingrays, manta rays possess no venomous barb or stinging spine on their tail.'
    ],
    temperament: 'Curious, peaceful oceanic wanderer',
    lifespan: '40 – 50 years',
    conservationStatusNote: 'Listed as Endangered due to targeted gill-plate trade and incidental fishing bycatch',
    featured: true
  },
  {
    id: 'sp-9',
    slug: 'leafy-seadragon',
    commonName: 'Leafy Seadragon',
    scientificName: 'Phycodurus eques',
    family: 'Syngnathidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Kelp Forests',
    depthRange: '3 – 50 meters',
    approxSize: '30 – 35 cm',
    diet: 'Carnivorous (mysid shrimp, sea lice, micro-crustaceans via tubular snout)',
    geographicDistribution: 'Southern and Western coasts of Australia (temperate coastal waters)',
    shortDescription: 'Master of camouflage with ornate, leaf-like appendages that mimic drifting kelp fronds.',
    description: 'The Leafy Seadragon is an astounding example of evolutionary mimicry. Native strictly to the cold, temperate waters of southern Australia, its body is embellished with complex leaf-like lobes that serve entirely as visual camouflage among kelp forests and seagrass meadows. Propulsion is achieved through nearly invisible translucent dorsal and pectoral fins fluttering up to 10 times per second.',
    heroImage: `${BASE}assets/images/seadragon.jpg`,
    gallery: [
      { url: `${BASE}assets/images/seadragon.jpg`, caption: 'Intricate leafy lobes swaying with ocean surge' },
      { url: `${BASE}assets/images/aquarium-discovery.jpg`, caption: 'Seagrass meadow ecosystem' }
    ],
    interestingFacts: [
      'The leaf-like appendages are not used for swimming; they serve solely as camouflage against predators.',
      'Similar to seahorses, the male carries the eggs on a specialized brood patch under his tail until they hatch.',
      'Protected under Australian federal law since 1991 to prevent illegal collection for aquaria.'
    ],
    temperament: 'Sedentary, passive camouflage master',
    lifespan: '6 – 8 years',
    conservationStatusNote: 'Near Threatened; sensitive to coastal runoff and loss of temperate seagrass beds',
    featured: false
  },
  {
    id: 'sp-10',
    slug: 'queen-angelfish',
    commonName: 'Queen Angelfish',
    scientificName: 'Holacanthus ciliaris',
    family: 'Pomacanthidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '2 – 70 meters',
    approxSize: '30 – 45 cm',
    diet: 'Spongivore (specializes in marine sponges, supplemented by tunicates and algae)',
    geographicDistribution: 'Western Atlantic (Florida, Bahamas, Caribbean Sea to Brazil)',
    shortDescription: 'Crowned by a brilliant blue electric ring with iridescent turquoise and gold body plumage.',
    description: 'One of the most regal sights in Caribbean reef ecosystems, the Queen Angelfish earns its moniker from the dark circular crest ringed in neon electric blue atop its forehead. It navigates complex coral drop-offs in search of its primary food source: fibrous marine sponges. Juveniles serve as cleaner fish, picking parasites from larger jacks and snappers.',
    heroImage: `${BASE}assets/images/angelfish.jpg`,
    gallery: [
      { url: `${BASE}assets/images/angelfish.jpg`, caption: 'Brilliant turquoise margins and majestic royal crown' },
      { url: `${BASE}assets/images/coral-reef.jpg`, caption: 'Caribbean patch reef pinnacle' }
    ],
    interestingFacts: [
      'The "crown" on its forehead is a dark spot edged with brilliant iridescent electric blue scales.',
      'Its digestive system produces specialized enzymes capable of breaking down tough structural sponge spicules.',
      'Often forms monogamous pairs that remain together for long breeding seasons.'
    ],
    temperament: 'Wary, moderately territorial',
    lifespan: '15 – 20 years',
    conservationStatusNote: 'Stable populations across the wider Caribbean and Gulf of Mexico',
    featured: false
  },
  {
    id: 'sp-11',
    slug: 'moorish-idol',
    commonName: 'Moorish Idol',
    scientificName: 'Zanclus cornutus',
    family: 'Zanclidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '3 – 180 meters',
    approxSize: '18 – 23 cm',
    diet: 'Omnivorous (encrusting sponges, benthic invertebrates, coral polyps, filamentous algae)',
    geographicDistribution: 'Indo-Pacific (Red Sea and East Africa to Hawaii, Gulf of California)',
    shortDescription: 'Distinctive compressed disc body with an elongated sickle-shaped dorsal streamer and yellow saddle.',
    description: 'The sole living member of the family Zanclidae, the Moorish Idol is an ancient lineage of tropical marine fish. It boasts vertical bands of black, white, and lemon yellow, culminating in an elongated dorsal pennant that can exceed its entire body length. They inhabit clear reef flats, lagoon slopes, and rocky drop-offs, often foraging in small groups.',
    heroImage: `${BASE}assets/images/tropical-shoal.jpg`,
    gallery: [
      { url: `${BASE}assets/images/tropical-shoal.jpg`, caption: 'High-contrast vertical banding and streamer fin' },
      { url: `${BASE}assets/images/reef-snorkeling.jpg`, caption: 'Reef flat with clear visibility' }
    ],
    interestingFacts: [
      'The elongated white dorsal filament is known as the "philamentous streamer" and shortens as they mature.',
      'Ancient lineage: closely related fossil specimens date back over 50 million years to the Eocene epoch.',
      'Possesses small horn-like projections above its eyes in mature adults.'
    ],
    temperament: 'Graceful, continuous traveler',
    lifespan: '8 – 12 years',
    conservationStatusNote: 'Widely distributed; vulnerable to extreme warming events that degrade sponge beds',
    featured: false
  },
  {
    id: 'sp-12',
    slug: 'neon-tetra',
    commonName: 'Neon Tetra',
    scientificName: 'Paracheirodon innesi',
    family: 'Characidae',
    waterType: 'Freshwater',
    habitat: 'Freshwater Rivers & Streams',
    depthRange: '0.2 – 1.0 meters',
    approxSize: '3 – 4 cm',
    diet: 'Omnivorous (tiny crustaceans, worms, insect larvae, fine plant matter)',
    geographicDistribution: 'Upper Amazon Basin (southeastern Colombia, eastern Peru, western Brazil)',
    shortDescription: 'Luminescent iridescent blue horizontal stripe coupled with a vibrant crimson lower flank.',
    description: 'The Neon Tetra is one of the most recognizable freshwater fishes on earth. Native to tea-colored blackwater tributaries sheltered by dense Amazonian rainforest canopies, its shimmering iridescent blue-green stripe reflects ambient light so shoal members can coordinate movements in murky, dimly-lit waters.',
    heroImage: `${BASE}assets/images/tropical-shoal.jpg`,
    gallery: [
      { url: `${BASE}assets/images/tropical-shoal.jpg`, caption: 'Luminescent blue and crimson reflection in blackwater' },
      { url: `${BASE}assets/images/ocean-depths.jpg`, caption: 'Flooded jungle riverbed' }
    ],
    interestingFacts: [
      'The luminous blue stripe changes shade and intensity depending on the time of day and water chemistry.',
      'During nocturnal rest periods, the fish extinguishes its bright colors to evade predatory catfish.',
      'Schooling behavior relies on visual flashing of light off adjacent fish flanks.'
    ],
    temperament: 'Peaceful, tightly schooling',
    lifespan: '5 – 8 years',
    conservationStatusNote: 'Sustainable in wild ranges; extensively bred globally in aquaculture',
    featured: false
  },
  {
    id: 'sp-13',
    slug: 'yellow-tang',
    commonName: 'Yellow Tang',
    scientificName: 'Zebrasoma flavescens',
    family: 'Acanthuridae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coral Reef',
    depthRange: '2 – 46 meters',
    approxSize: '15 – 20 cm',
    diet: 'Herbivorous (filamentous turf algae, microalgae, benthic weeds)',
    geographicDistribution: 'Central & Western Pacific (abundant along the Hawaiian archipelago and Mariana Islands)',
    shortDescription: 'Radiant uniform canary-yellow silhouette serving as an indispensable reef algae grazer.',
    description: 'The Yellow Tang is an energetic herbivore that glides along wave-washed reef terraces. Its intense, uniform yellow pigment glows brightly against dark basalt and coral heads. By continuously rasping filamentous turf algae from calcium carbonate substrates, the yellow tang keeps coral surfaces clean, allowing new coral spat to settle.',
    heroImage: `${BASE}assets/images/coral-reef.jpg`,
    gallery: [
      { url: `${BASE}assets/images/coral-reef.jpg`, caption: 'Canary-yellow disc grazing along sunlit coral reef crest' },
      { url: `${BASE}assets/images/reef-snorkeling.jpg`, caption: 'Surge zone with volcanic rock and corals' }
    ],
    interestingFacts: [
      'At night, their brilliant yellow color turns to a muted brownish shade with a prominent white stripe down the center.',
      'Plays a critical ecological role as an herbivorous grazer, preventing algae blooms on live coral reefs.',
      'Features a sharp defensive scalpel on each side of its caudal tail, highlighted by a subtle white accent.'
    ],
    temperament: 'Active, semi-territorial with other tangs',
    lifespan: '20 – 30 years in the wild',
    conservationStatusNote: 'Protected by strict marine management areas in Hawaii, supporting strong population recovery',
    featured: false
  },
  {
    id: 'sp-14',
    slug: 'blacktip-reef-shark',
    commonName: 'Blacktip Reef Shark',
    scientificName: 'Carcharhinus melanopterus',
    family: 'Carcharhinidae',
    waterType: 'Marine (Saltwater)',
    habitat: 'Coastal & Mangrove',
    depthRange: '0.3 – 75 meters',
    approxSize: '1.4 – 1.8 meters',
    diet: 'Carnivorous (small reef fishes, cephalopods, crustaceans)',
    geographicDistribution: 'Tropical Indo-Pacific and Mediterranean (via Suez Canal)',
    shortDescription: 'Sleek coastal apex predator with trademark inky black fin tips cruising shallow coral flats.',
    description: 'The Blacktip Reef Shark is one of the most familiar elasmobranchs of the tropical Indo-Pacific. Readily identified by the prominent black markings on the apex of its first dorsal and caudal fins, it hunts in surprisingly shallow waters, often patrolling ankle-deep reef flats and mangrove nurseries during high tides.',
    heroImage: `${BASE}assets/images/reef-snorkeling.jpg`,
    gallery: [
      { url: `${BASE}assets/images/reef-snorkeling.jpg`, caption: 'Cruising over shallow sand flats and coral outcrops' },
      { url: `${BASE}assets/images/marine-photography.jpg`, caption: 'Black-tipped dorsal fin cutting the surface film' }
    ],
    interestingFacts: [
      'Frequently seen hunting in water so shallow their dorsal fins are completely exposed to the open air.',
      'Highly timid around humans unless conditioned by food or provoked.',
      'Uses coastal mangrove estuaries as vital nurseries where pups are sheltered from larger sharks.'
    ],
    temperament: 'Active cruiser, inquisitive yet timid',
    lifespan: '12 – 15 years',
    conservationStatusNote: 'Vulnerable due to coastal habitat degradation and fishing pressure',
    featured: false
  }
];

export const getSpeciesBySlug = (slug: string): Species | undefined => {
  return speciesList.find((s) => s.slug.toLowerCase() === slug.toLowerCase());
};

export const getFeaturedSpecies = (): Species[] => {
  return speciesList.filter((s) => s.featured);
};

export const getRelatedSpecies = (currentSpecies: Species, limit = 3): Species[] => {
  return speciesList
    .filter((s) => s.id !== currentSpecies.id && (s.habitat === currentSpecies.habitat || s.waterType === currentSpecies.waterType))
    .slice(0, limit);
};
