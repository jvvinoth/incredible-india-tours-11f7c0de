import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import languages from './i18n/languages';

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TopItinerariesSection } from './components/TopItinerariesSection';
import { WhySection } from './components/WhySection';
import { CustomTripSection } from './components/CustomTripSection';
import { StoriesSection } from './components/StoriesSection';
import { ContactFAQ } from './components/ContactFAQ';
import { Footer } from './components/Footer';
import { FloatingMobileCTA } from './components/FloatingMobileCTA';

function App() {
  const { i18n } = useTranslation();
  const [selectedItineraryPreset, setSelectedItineraryPreset] = useState<string | null>(null);

  useEffect(() => {
    const lang = languages.find((l) => l.code === i18n.language);
    document.documentElement.dir = lang?.dir ?? 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const handleSelectItinerary = (title: string) => {
    setSelectedItineraryPreset(title);
  };

  const handleClearPreset = () => {
    setSelectedItineraryPreset(null);
  };

  return (
    <div className="relative min-h-screen bg-bg selection:bg-primary/20 selection:text-primary">
      {/* Global Header */}
      <Header />

      {/* Hero Section Banner */}
      <HeroSection />

      {/* Main Sections flow */}
      <main>
        {/* Curated Itinerary Templates */}
        <TopItinerariesSection onSelectItinerary={handleSelectItinerary} />

        {/* Brand Core Strengths / Unique Selling Value */}
        <WhySection />

        {/* Live Configurator & Custom trip builder */}
        <CustomTripSection 
          selectedItineraryPreset={selectedItineraryPreset} 
          onClearPreset={handleClearPreset} 
        />

        {/* Genuine Traveler Reviews & Statistics */}
        <StoriesSection />

        {/* Accordion FAQ Matrix & Contact Desks */}
        <ContactFAQ />
      </main>

      {/* Footer System */}
      <Footer />

      {/* Floating Interactive Mobile Quick actions */}
      <FloatingMobileCTA />
    </div>
  );
}

export default App;
