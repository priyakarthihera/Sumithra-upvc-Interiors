import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { KitchenErgonomics } from './components/KitchenErgonomics';
import { ProjectGallery } from './components/ProjectGallery';
import { ProjectsProof } from './components/ProjectsProof';
import { QuoteEstimator } from './components/QuoteEstimator';
import { ServicesShowcase } from './components/ServicesShowcase';
import { StudioVisitingCard } from './components/StudioVisitingCard';
import { DEFAULT_STUDIO_CARD, SERVICES, StudioCardInfo } from './data/studioData';

const STORAGE_KEY = 'sumithra_upvc_studio_card_v2';

export default function App() {
  const [studioCard, setStudioCard] = useState<StudioCardInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STUDIO_CARD, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors and use default
    }
    return DEFAULT_STUDIO_CARD;
  });

  const [selectedQuoteServiceIds, setSelectedQuoteServiceIds] = useState<string[]>([
    SERVICES[1].id,
    SERVICES[2].id,
    SERVICES[3].id,
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studioCard));
    } catch {
      // Ignore storage errors
    }
  }, [studioCard]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleQuoteService = (serviceId: string) => {
    setSelectedQuoteServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#141517]">
      <Header
        businessName={studioCard.businessName}
        onBookVisit={() => scrollToSection('quote-estimator')}
      />

      <main className="flex-1">
        <Hero
          studioCard={studioCard}
          onExploreServices={() => scrollToSection('services')}
          onBookVisit={() => scrollToSection('quote-estimator')}
        />

        <ServicesShowcase
          selectedQuoteServiceIds={selectedQuoteServiceIds}
          onToggleQuoteService={handleToggleQuoteService}
          onProceedToEstimate={() => scrollToSection('quote-estimator')}
        />

        <ProjectGallery />

        <KitchenErgonomics />

        <ProjectsProof />

        <StudioVisitingCard
          studioCard={studioCard}
          onUpdateCard={(updated) => setStudioCard(updated)}
          onResetCard={() => setStudioCard(DEFAULT_STUDIO_CARD)}
        />

        <QuoteEstimator
          studioCard={studioCard}
          selectedServiceIds={selectedQuoteServiceIds}
          onToggleService={handleToggleQuoteService}
        />
      </main>

      <Footer studioCard={studioCard} />
    </div>
  );
}
