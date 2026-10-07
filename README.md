# AQUORA — Discover Life Beneath the Surface

**AQUORA** is an immersive, responsive marine exploration and ocean biodiversity platform built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **GSAP**. The visual design and motion language are inspired by the cinematic "Creative Fish Website Landing Page Design" reference.

---

## 🌊 Visual System & Defining Characteristics

- **Oceanic Palette**: Deep abyssal background (`#02090D`), dark oceanic surface (`#071C25`), ocean teal (`#0B5363`), electric cyan accent (`#64D8E5`), and restrained coral/pink highlights (`#F35B83`).
- **Hero Frame & Depth Overlap**: A large, dark translucent glassmorphism panel (`bg-[#071C25]/65 backdrop-blur-xl`) with cybernetic corner accent lines. Oversized monolithic **"FISH"** typography on the left and a photorealistic 3D fish composition on the right that visually crosses and extends outside the rectangular panel boundary.
- **Cinematic Motion**: Gentle vertical underwater drift, subtle rotation, pointer parallax on desktop (with automatic fallback respecting `prefers-reduced-motion`), and smooth GSAP slide coordination.
- **Atmospheric Environment**: Ambient caustic light rays piercing the surface, sparse floating micro-bubbles, and radial depth lighting.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended, tested on v24)
- npm (v9+)

### Installation
```bash
# Clone or navigate into the project directory
cd "fish sell frontend"

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be accessible at: `http://localhost:5173/`

### Production Build
```bash
# Type check and bundle for production
npm run build

# Preview the production build locally
npm run preview
```

---

## 🧭 Pages & Features

### 1. Home (`/`)
- **Cinematic Hero**:
  - Oversized display heading: **"FISH"**
  - Spaced uppercase eyebrow: `"BEAUTY OF THE OCEAN"`
  - Three switchable slides featuring realistic specimens:
    1. *Betta splendens* (Halfmoon Siamese Fighting Fish - identified correctly as freshwater)
    2. *Symphysodon aequifasciatus* (Blue Diamond Discus - Amazonian freshwater)
    3. *Synchiropus splendidus* (Psychedelic Mandarinfish - marine reef dweller)
  - Interactive slide controls: Previous, Next, numerical pagination (`01 / 03`), and play/pause toggle for auto-advance.
  - Desktop pointer parallax and smooth GSAP transitions.
  - Animated scroll indicator linking to the featured section.
- **Featured Species**: Curated cards with taxonomic family, water type badges, and quick links.
- **Ocean Strata & Biodiversity**: Interactive visualizer covering the Epipelagic (Sunlight), Mesopelagic (Twilight), Bathypelagic (Midnight), and Abyssopelagic (Abyss) oceanic depth layers with planetary facts.
- **Field Encounters Teaser**: Preview of expeditions with eco-certification marks.
- **Conservation & Stewardship**: Tangible marine preservation pillars (MPA corridors, coral micro-fragmentation, passive observation code, open ocean research).
- **Ocean Dispatch Newsletter**: Input with client-side regex email validation and demo confirmation feedback.
- **Comprehensive Footer**: Navigation columns, ecosystem links, and non-extractive stewardship disclaimer.

### 2. All Fishes Catalog (`/fishes`)
- Search input for real-time filtering across common names, scientific names, and families.
- Salinity dropdown filter (`All`, `Marine (Saltwater)`, `Freshwater`).
- Habitat dropdown filter (`Coral Reef`, `Freshwater Rivers & Streams`, `Open Pelagic`, `Coastal & Mangrove`, `Kelp Forests`).
- Sorting by name (A–Z and Z–A).
- Persistent favorites toggle (filtered to bookmarked specimens only).
- Dynamic results count and one-click "Reset Filters" action.
- Empty state with helpful reset action if no specimens match.
- 14 realistic, typed species records distinguishing freshwater vs marine accurately.

### 3. Species Detail Page (`/fishes/:slug`)
- High-resolution specimen hero image with salinity and depth tags.
- Detailed common and scientific binomial names, family, and catalog ID.
- In-depth natural history description.
- Metric quick cards (approximate size, depth range, estimated lifespan).
- Ecological & Biological Profile table (geographic distribution, primary habitat, diet, social temperament, conservation notes).
- Fascinating natural facts list.
- Field captures image gallery with interactive full-screen lightbox modal.
- Related species recommendations based on shared habitat and water salinity.
- Graceful 404 fallback for unrecognized species slugs.

### 4. Ocean Experiences (`/experiences`)
- 4 curated expeditions:
  1. *Coral Reef Snorkeling Expedition*
  2. *Offshore Guided Deep Diving*
  3. *Aquarium & Research Discovery Walk*
  4. *Pelagic Marine Photography Workshop*
- Details including duration, difficulty level, location, depth, inclusions, and highlights.
- **Accessible Enquiry Modal**: Triggered by "Enquire About Expedition", prefilling the selected experience. Includes validation for full name, email, participants, date, and message, plus a clear frontend demo notice.

### 5. About AQUORA (`/about`)
- Brand story: *"The AQUORA Odyssey"*.
- Mission: *"Discover life beneath the surface."*
- Benthic abyss underwater photography and deep-sea exploration commentary.
- 4 guiding exploration values: Illuminating the Cryptic, Non-Extractive Admiration, Scientific Accuracy, and Community Stewardship.

### 6. Communications & Contact (`/contact`)
- Client-side validated contact form (name, email, subject, message).
- Inline error messages and accessible success screen.
- Clear explanation that the form is a frontend demonstration.
- Interactive FAQ accordion covering taxonomic verification, anti-trade stance, and educational access.

### 7. Shared Components & Functionality
- **Global Search Overlay (⌘K / Search button)**: Instant searchable modal across all 14 species with keyboard navigation (↑/↓, Enter, Escape).
- **Persistent Favorites**: Bookmarks saved in `localStorage`, synced across cards, detail pages, and navbar counter badge.
- **Back-to-Top**: Smooth scroll button appearing past 400px scroll depth.
- **Custom 404 Page**: Themed "Abyss Uncharted" page with recovery links.
- **Responsive Navigation**: Desktop floating pill navbar and mobile drawer menu.
- **Zero Horizontal Overflow**: Tested and verified at 360px, 390px, 768px, 1024px, and 1440px viewports.

---

## 🗂️ Project Structure

```
fish sell frontend/
├── public/
│   ├── assets/
│   │   ├── fish/                 # High-resolution transparent cutout hero fish assets
│   │   │   ├── hero-betta.png
│   │   │   ├── hero-discus.png
│   │   │   └── hero-mandarin.png
│   │   └── images/               # Curated marine photography
│   └── favicon.svg               # AQUORA brand favicon
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.tsx         # Salinity, habitat, and difficulty badges
│   │   │   ├── CornerAccents.tsx # Subtle cybernetic corner ticks from video reference
│   │   │   ├── ScrollToTopOnNavigate.tsx
│   │   │   ├── SearchModal.tsx   # Accessible global search overlay
│   │   │   └── SpeciesCard.tsx   # Card with favorite toggle and hover depth
│   │   ├── experiences/
│   │   │   └── EnquiryModal.tsx  # Accessible booking modal with validation
│   │   ├── hero/
│   │   │   └── HeroSection.tsx   # Translucent frame hero with crossing 3D fish
│   │   ├── home/
│   │   │   ├── BiodiversitySection.tsx  # Ocean strata & depth zone explorer
│   │   │   ├── ConservationPillars.tsx  # Marine stewardship pillars
│   │   │   ├── ExperiencesTeaser.tsx    # Field encounters preview
│   │   │   └── FeaturedSpecies.tsx      # Curated catalog preview
│   │   └── layout/
│   │       ├── BackToTop.tsx     # Smooth scroll to top button
│   │       ├── Footer.tsx        # Newsletter, links, and non-extractive disclaimer
│   │       ├── Navbar.tsx        # Responsive navigation, search, and favorites
│   │       └── OceanBackground.tsx # Layered caustic light rays & micro-bubbles
│   ├── context/
│   │   └── FavoritesContext.tsx  # React context with localStorage persistence
│   ├── data/
│   │   ├── experiencesData.ts    # 4 field expeditions
│   │   ├── heroSlides.ts         # 3 hero slides matching reference video
│   │   └── speciesData.ts        # 14 realistic typed marine & freshwater species
│   ├── hooks/
│   │   └── useDocumentTitle.ts   # Document title updater per route
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── ExperiencesPage.tsx
│   │   ├── FishesPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── SpeciesDetailPage.tsx
│   ├── types/
│   │   └── species.ts            # TypeScript interfaces
│   ├── App.tsx                   # Route definitions & layout wrappers
│   ├── index.css                 # Oceanic styling, Tailwind v4, & keyframes
│   └── main.tsx
├── package.json
├── tailwind.config.js / vite.config.ts
└── README.md
```

---

## 🎨 Asset Credits & Licensing

- **Transparent Fish Cutouts**:
  - Siamese Fighting Fish (*Betta splendens*), Blue Diamond Discus (*Symphysodon aequifasciatus*), and Psychedelic Mandarinfish (*Synchiropus splendidus*) created in high resolution with alpha masks and preserved anatomical features.
- **Underwater Photography**:
  - Curated marine photography sourced from Unsplash under the Unsplash License (free for commercial and non-commercial use).
  - Stored locally in `public/assets/images/` for fast, offline-capable delivery.
- **Typography**:
  - `Syne` and `Plus Jakarta Sans` via Google Fonts.
- **Icons**:
  - Lucide React open-source icon set.

---

## ℹ️ Demo-Only Forms Notice

- **Expedition Enquiry Form**: Provides interactive client-side form validation, prefilling of selected experiences, and confirmation states. No live financial transaction occurs and no sensitive data is transmitted.
- **Contact Dispatch Form**: Provides validation for inquiries. Submitted data is preserved locally in the current browser session.
- **Ocean Dispatch Newsletter**: Validates email format and confirms subscription locally.
