import React, { useState } from 'react';
import { Calendar, Tag, ArrowRight, Check, Compass, DollarSign, BedDouble, Info } from 'lucide-react';
import { siteContent, Itinerary } from '../lib/siteContent';
import { Reveal } from './Reveal';

interface TopItinerariesSectionProps {
  onSelectItinerary: (title: string) => void;
}

export const TopItinerariesSection: React.FC<TopItinerariesSectionProps> = ({ onSelectItinerary }) => {
  const { itineraries } = siteContent;
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedItineraryId, setSelectedItineraryId] = useState<string | null>(null);

  // Filter distinct tags
  const tags = ['all', ...Array.from(new Set(itineraries.map(i => i.tag)))];

  const filteredItineraries = activeTab === 'all' 
    ? itineraries 
    : itineraries.filter(i => i.tag === activeTab);

  const handleCustomizeAction = (itineraryTitle: string) => {
    onSelectItinerary(itineraryTitle);
    
    // Smooth scroll to the trip planner
    const plannerEl = document.querySelector('#trip-planner');
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="itineraries" 
      className="py-16 md:py-24 bg-surface border-t border-borderSubtle/70 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Section Title Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl text-left">
            <Reveal delay={100}>
              <span className="text-xs tracking-[0.18em] uppercase font-semibold text-primary mb-3.5 block">
                Signature Experiences
              </span>
            </Reveal>

            <Reveal delay={200}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-textMain leading-tight">
                Top India journeys our travellers love.
              </h2>
            </Reveal>

            <Reveal delay={250}>
              <p className="text-base md:text-lg text-textMuted mt-4">
                These hand-planned base routes cover incredible milestones. They can be booked as-is or tailored 100% to match your pacing, luxury level, and companion sizes.
              </p>
            </Reveal>
          </div>

          {/* Tab Filters */}
          <Reveal delay={300} className="shrink-0">
            <div className="flex flex-wrap gap-1.5 bg-bg p-1.5 rounded-2xl border border-borderSubtle max-w-sm sm:max-w-none">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTab(tag)}
                  className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all duration-200 capitalize ${
                    activeTab === tag
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-textMuted hover:text-textMain hover:bg-black/5'
                  }`}
                >
                  {tag === 'all' ? 'All Journeys' : tag}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Itineraries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredItineraries.map((itinerary: Itinerary, index: number) => {
            const isSelected = selectedItineraryId === itinerary.id;
            
            return (
              <Reveal 
                key={itinerary.id} 
                delay={index * 100} 
                className="flex flex-col h-full bg-bg border border-borderSubtle/70 rounded-card overflow-hidden hover:shadow-card hover:border-primary/20 transition-all duration-300"
              >
                {/* Upper Frame & Image */}
                <div className="relative h-64 overflow-hidden group">
                  <img
                    src={itinerary.image}
                    alt={itinerary.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
                  
                  {/* Tag badge floating */}
                  <div className="absolute top-4 left-4 bg-primary text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm">
                    {itinerary.tag}
                  </div>

                  {/* Highlights overview badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-1.5 text-xs font-semibold bg-black/45 backdrop-blur-sm px-2.5 py-1.5 rounded-lg">
                      <Calendar className="w-4.5 h-4.5 mr-0.5 text-surfaceAlt" />
                      {itinerary.duration}
                    </div>
                    <div className="text-xs font-semibold bg-accent text-white px-2.5 py-1.5 rounded-lg shadow-sm">
                      Best Time: {itinerary.bestTime}
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Header Details */}
                    <div className="mb-4">
                      <h3 className="text-xl md:text-2xl font-heading font-bold text-textMain leading-snug">
                        {itinerary.title}
                      </h3>
                      <p className="text-xs text-primary font-bold tracking-widest uppercase mt-1.5">
                        {itinerary.cities.join(' • ')}
                      </p>
                    </div>

                    <p className="text-sm md:text-base text-textMuted mb-6 leading-relaxed">
                      {itinerary.subtitle}
                    </p>

                    {/* Highly Structured Highlights Box */}
                    <div className="mb-6 bg-white/85 border border-borderSubtle/50 rounded-xl p-4">
                      <span className="text-[11px] uppercase tracking-[0.12em] font-bold text-textMuted block mb-3">
                        Featured Experiences Included:
                      </span>
                      <ul className="space-y-2.5">
                        {itinerary.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-textMain font-medium">
                            <span className="bg-[#059669]/10 text-[#059669] p-0.5 rounded mt-0.5 shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Vetted Accommodations Info Badge */}
                    <div className="flex items-center gap-2.5 bg-primary/5 text-primarySoft px-4 py-3 rounded-xl border border-primary/10 mb-6">
                      <BedDouble className="w-4.5 h-4.5 text-primary shrink-0" />
                      <div className="text-xs">
                        <strong className="font-semibold block">Vetted Accommodation Standard:</strong>
                        {itinerary.accommodationType}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Action Strip */}
                  <div className="pt-4 border-t border-borderSubtle/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-auto">
                    <div>
                      <span className="text-xs text-textMuted font-medium block">Private land rate from</span>
                      <span className="text-xl font-bold text-primary font-heading">
                        USD {itinerary.priceFrom}{' '}
                        <span className="text-xs text-textMuted font-sans font-normal">/ person (twin-share)</span>
                      </span>
                    </div>
                    
                    <button
                      onClick={() => handleCustomizeAction(itinerary.title)}
                      className="bg-accent hover:bg-[#cf631b] text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 shadow-soft inline-flex items-center justify-center gap-2 group"
                    >
                      <span>Customise Trip</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Special Reassuring Strip */}
        <Reveal delay={200} className="mt-16 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-primary hover:bg-primarySoft text-white p-3 rounded-xl shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-lg font-bold font-heading text-primary">Need a totally blank-slate custom itinerary?</h4>
              <p className="text-sm text-textMuted mt-1 max-w-xl">
                Whether you want to combine elements from multiple itineraries, visit local ancestral heritage sites, track wildlife, or explore remote villages — our team can build it from scratch!
              </p>
            </div>
          </div>
          <button
            onClick={() => handleCustomizeAction("Blank-slate Tailor-Made Itinerary")}
            className="border border-primary text-primary hover:bg-primary hover:text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all whitespace-nowrap shrink-0"
          >
            Start custom drafting
          </button>
        </Reveal>

      </div>
    </section>
  );
};
