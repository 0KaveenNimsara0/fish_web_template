import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { OceanBackground } from './components/layout/OceanBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/layout/BackToTop';
import { ScrollToTopOnNavigate } from './components/common/ScrollToTopOnNavigate';

import { HomePage } from './pages/HomePage';
import { FishesPage } from './pages/FishesPage';
import { SpeciesDetailPage } from './pages/SpeciesDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <FavoritesProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <ScrollToTopOnNavigate />
        <div className="relative min-h-screen flex flex-col bg-[#02090D] text-[#F5FAFC] selection:bg-[#64D8E5]/30 selection:text-white">
          {/* Layered oceanic backdrop */}
          <OceanBackground />

          {/* Navigation header */}
          <Navbar />

          {/* Page body */}
          <main className="flex-1 relative">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/fishes" element={<FishesPage />} />
              <Route path="/fishes/:slug" element={<SpeciesDetailPage />} />
              <Route path="/experiences" element={<ExperiencesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Complete site footer */}
          <Footer />

          {/* Smooth back-to-top button */}
          <BackToTop />
        </div>
      </Router>
    </FavoritesProvider>
  );
}

export default App;
