import React, { useState, useEffect } from 'react';
import { 
  Heart, Baby, User, Users, Calendar, 
  MapPin, Check, Sparkles, MessageSquare, Send, ArrowRight, CornerDownRight, Landmark
} from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { Reveal } from './Reveal';

interface CustomTripSectionProps {
  selectedItineraryPreset: string | null;
  onClearPreset: () => void;
}

export const CustomTripSection: React.FC<CustomTripSectionProps> = ({ 
  selectedItineraryPreset,
  onClearPreset 
}) => {
  const { planner } = siteContent;

  const [travelers, setTravelers] = useState<string>('couple');
  const [duration, setDuration] = useState<string>('medium');
  const [interests, setInterests] = useState<string[]>(['heritage', 'culinary']);
  const [budget, setBudget] = useState<string>('luxury');
  const [clientName, setClientName] = useState<string>('');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // If user clicked standard itinerary "Customise Trip" above, we pre-fill and focus
  useEffect(() => {
    if (selectedItineraryPreset) {
      setCustomNotes(`I am interested in customizing the "${selectedItineraryPreset}" itinerary template.`);
      // Try to intelligently pre-set some items
      if (selectedItineraryPreset.includes("Kerala")) {
        setInterests(['wellness', 'culinary', 'offbeat']);
      } else if (selectedItineraryPreset.includes("Sacred")) {
        setInterests(['spiritual', 'heritage']);
        setBudget('classic');
      } else if (selectedItineraryPreset.includes("Citadel")) {
        setDuration('long');
        setInterests(['heritage', 'offbeat']);
      }
    }
  }, [selectedItineraryPreset]);

  const handleInterestToggle = (value: string) => {
    if (interests.includes(value)) {
      setInterests(interests.filter(i => i !== value));
    } else {
      setInterests([...interests, value]);
    }
  };

  const getReadableLabel = (category: 'travelers' | 'duration' | 'budget', value: string) => {
    if (category === 'travelers') {
      return planner.steps.travelers.options.find(o => o.value === value)?.label || value;
    }
    if (category === 'duration') {
      return planner.steps.duration.options.find(o => o.value === value)?.label || value;
    }
    if (category === 'budget') {
      return planner.steps.budget.options.find(o => o.value === value)?.label || value;
    }
    return value;
  };

  const generateWhatsAppMessage = () => {
    const interestLabels = interests.map(val => {
      return planner.steps.interests.options.find(o => o.value === val)?.label || val;
    }).join(', ');

    const text = `Hi Incredible India Tours! I'd like to sketch a custom itinerary proposal.
*Travel details:*
• Name: ${clientName || 'Traveller'}
• Companions: ${getReadableLabel('travelers', travelers)}
• Length: ${getReadableLabel('duration', duration)}
• Main Interests: ${interestLabels || 'Customized'}
• Budget Tier: ${getReadableLabel('budget', budget)}
• Shared Notes: ${customNotes || 'None. Let\'s consult!'}
Please design my free initial draft. Thank you!`;

    return encodeURIComponent(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setTravelers('couple');
    setDuration('medium');
    setInterests(['heritage', 'culinary']);
    setBudget('luxury');
    setClientName('');
    setCustomNotes('');
    setFormSubmitted(false);
    onClearPreset();
  };

  // Helper icons for traveler options
  const renderTravelerIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-5 h-5 shrink-0" />;
      case 'Baby': return <Baby className="w-5 h-5 shrink-0" />;
      case 'User': return <User className="w-5 h-5 shrink-0" />;
      case 'Users': return <Users className="w-5 h-5 shrink-0" />;
      default: return <Users className="w-5 h-5 shrink-0" />;
    }
  };

  return (
    <section 
      id="trip-planner" 
      className="py-16 md:py-24 bg-gradient-to-br from-surface to-bg relative border-b border-borderSubtle/60"
    >
      <div className="absolute top-1/2 right-5 w-72 h-72 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12">
          <Reveal delay={100}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold text-primary mb-3 block">
              {planner.eyebrow}
            </span>
          </Reveal>
          
          <Reveal delay={200}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-textMain leading-tight">
              {planner.title}
            </h2>
          </Reveal>

          <Reveal delay={250}>
            <p className="text-base md:text-lg text-textMuted mt-4 leading-relaxed">
              {planner.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Dynamic Reset Indicator if preset is selected */}
        {selectedItineraryPreset && (
          <Reveal delay={50} className="mb-8">
            <div className="bg-accent/10 border border-accent/40 rounded-xl px-5 py-3.5 flex items-center justify-between text-left">
              <div className="flex items-center gap-2">
                <div className="bg-accent text-white p-1 rounded">
                  <Landmark className="w-4 h-4" />
                </div>
                <p className="text-xs md:text-sm font-semibold text-textMain">
                  Customizing template: <strong className="text-accent">"{selectedItineraryPreset}"</strong>
                </p>
              </div>
              <button 
                onClick={onClearPreset}
                className="text-xs text-primary font-bold hover:underline"
              >
                Clear template
              </button>
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* STEPPER FORM COLUMN */}
          <div className="lg:col-span-7 bg-white rounded-card p-6 md:p-8 border border-borderSubtle shadow-soft text-left">
            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* 1. TRAVELERS */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-bold text-primary mb-3 flex items-center gap-2">
                    <span className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                    {planner.steps.travelers.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {planner.steps.travelers.options.map((opt) => (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => setTravelers(opt.value)}
                        className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                          travelers === opt.value
                            ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                            : 'border-borderSubtle bg-white hover:bg-black/5 text-textMain'
                        }`}
                      >
                        <span className={`${travelers === opt.value ? 'text-primary' : 'text-textMuted'}`}>
                          {renderTravelerIcon(opt.icon)}
                        </span>
                        <span className="text-sm font-semibold">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. DURATION */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-bold text-primary mb-3 flex items-center gap-2">
                    <span className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                    {planner.steps.duration.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {planner.steps.duration.options.map((opt) => (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => setDuration(opt.value)}
                        className={`p-4 rounded-xl border text-left flex flex-col justify-between h-24 transition-all ${
                          duration === opt.value
                            ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                            : 'border-borderSubtle bg-white hover:bg-black/5 text-textMain'
                        }`}
                      >
                        <span className="text-xs text-textMuted font-bold uppercase tracking-wider">Pacing</span>
                        <div>
                          <span className="text-sm font-semibold block leading-tight">{opt.label}</span>
                          <span className="text-[11px] text-textMuted mt-0.5 block">{opt.sub}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. INTERESTS */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-bold text-primary mb-3 flex items-center gap-2">
                    <span className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                    {planner.steps.interests.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {planner.steps.interests.options.map((opt) => {
                      const active = interests.includes(opt.value);
                      return (
                        <button
                          type="button"
                          key={opt.value}
                          onClick={() => handleInterestToggle(opt.value)}
                          className={`p-3 rounded-xl border text-center font-medium text-xs md:text-sm transition-all ${
                            active
                              ? 'border-accent bg-accent/5 text-accent font-semibold ring-1 ring-accent'
                              : 'border-borderSubtle bg-white hover:bg-black/5 text-textMain'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[11px] text-textMuted block mt-2.5">
                    💡 Our drivers can adjust stops daily depending on how you feel on the road.
                  </span>
                </div>

                {/* 4. BUDGET */}
                <div>
                  <h3 className="text-sm uppercase tracking-wider font-bold text-primary mb-3 flex items-center gap-2">
                    <span className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center text-xs">4</span>
                    {planner.steps.budget.title}
                  </h3>
                  <div className="space-y-3">
                    {planner.steps.budget.options.map((opt) => (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => setBudget(opt.value)}
                        className={`p-4 rounded-xl border w-full text-left flex items-center justify-between gap-4 transition-all ${
                          budget === opt.value
                            ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                            : 'border-borderSubtle bg-white hover:bg-black/5 text-textMain'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${budget === opt.value ? 'border-primary' : 'border-textMuted'}`}>
                            {budget === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                          </div>
                          <div>
                            <span className="text-sm font-semibold block leading-tight">{opt.label}</span>
                            <span className="text-xs text-textMuted mt-0.5 block leading-tight">{opt.sub}</span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-primary uppercase shrink-0">
                          {opt.value === 'classic' ? 'Premium Heritage' : opt.value === 'luxury' ? 'Historic Palace' : 'Ultra Luxury'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. NOTES AND NAME */}
                <div className="pt-6 border-t border-borderSubtle space-y-4">
                  <div>
                    <label htmlFor="client-name" className="text-xs uppercase tracking-wider font-bold text-textMain block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="client-name"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-bg border border-borderSubtle rounded-xl px-4 py-3 text-sm text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="custom-notes" className="text-xs uppercase tracking-wider font-bold text-textMain block mb-2">
                      Specific Requests, Dates, or Heritage Roots Search
                    </label>
                    <textarea
                      id="custom-notes"
                      rows={3}
                      placeholder="e.g. We are visiting for a silver anniversary, prefer slow driving paces, need non-spicy foods, or want to map out local ancestry temple locations."
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      className="w-full bg-bg border border-borderSubtle rounded-xl px-4 py-3 text-sm text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-[#cf631b] text-white py-4 rounded-full font-semibold flex items-center justify-center gap-2 shadow-soft text-base transition-all duration-200"
                >
                  <Send className="w-5 h-5" />
                  <span>Generate Custom Trip Blueprint</span>
                </button>

              </form>
            ) : (
              /* SUCCESS STATE SCREEN */
              <div className="text-center py-8 space-y-6">
                <div className="mx-auto bg-[#059669]/10 text-[#059669] w-16 h-16 rounded-full flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-heading font-bold text-textMain">
                    Trip Blueprint Draft Generated!
                  </h3>
                  <p className="text-sm text-textMuted max-w-md mx-auto">
                    We have successfully formulated your custom tour framework. To refine it live with a Delhi planner, send it directly to WhatsApp with one click below:
                  </p>
                </div>

                {/* Recaps inside box */}
                <div className="bg-bg border border-borderSubtle rounded-xl p-5 text-left max-w-md mx-auto space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-textMuted font-bold block">
                    Blueprint Breakdown:
                  </span>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-textMuted block">Traveller:</span>
                      <strong className="text-textMain font-semibold">{getReadableLabel('travelers', travelers)}</strong>
                    </div>
                    <div>
                      <span className="text-textMuted block">Duration:</span>
                      <strong className="text-textMain font-semibold">{getReadableLabel('duration', duration)}</strong>
                    </div>
                    <div>
                      <span className="text-textMuted block">Budget Standard:</span>
                      <strong className="text-textMain font-semibold">{getReadableLabel('budget', budget)}</strong>
                    </div>
                    <div>
                      <span className="text-textMuted block">Client Name:</span>
                      <strong className="text-textMain font-semibold">{clientName || 'Valued Guest'}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 justify-center max-w-md mx-auto pt-4">
                  <a
                    href={`https://wa.me/919876543210?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-whatsapp hover:bg-[#1ebe5f] text-white py-4 rounded-full font-semibold flex items-center justify-center gap-2.5 shadow-md text-base"
                  >
                    <MessageSquare className="w-5 h-5 fill-white/10" />
                    <span>Send Blueprint to WhatsApp</span>
                  </a>
                  
                  <button
                    onClick={handleReset}
                    className="text-xs text-textMuted hover:text-primary font-semibold underline text-center"
                  >
                    Customize other details / Start over
                  </button>
                </div>

                <p className="text-[11px] text-textMuted max-w-xs mx-auto italic">
                  *A local representative will also review this framework and email a detailed custom PDF proposal in 24 hours.
                </p>
              </div>
            )}
          </div>

          {/* DYNAMIC BLUEPRINT PREVIEW PANEL */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-gradient-to-br from-primary/95 to-primarySoft text-white rounded-card p-6 md:p-8 shadow-soft text-left relative overflow-hidden">
              {/* Backglow element */}
              <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-accent/20 rounded-full filter blur-2xl" />
              
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-surfaceAlt fill-surfaceAlt/20" />
                <span className="text-xs font-bold uppercase tracking-widest text-surfaceAlt">
                  Interactive Live Draft Preview
                </span>
              </div>

              <h4 className="text-2xl font-heading font-bold text-white mb-2 pb-4 border-b border-white/20">
                Your Indian Odyssey
              </h4>

              <div className="space-y-5 relative z-10 pt-2">
                
                {/* 1. Companions */}
                <div className="flex items-start gap-3">
                  <div className="bg-white/10 p-2 rounded-lg text-white mt-1 shrink-0">
                    <Users className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-surfaceAlt uppercase tracking-wider block font-semibold">Companions Standard</span>
                    <p className="text-sm font-semibold">{getReadableLabel('travelers', travelers)}</p>
                  </div>
                </div>

                {/* 2. Duration */}
                <div className="flex items-start gap-3">
                  <div className="bg-white/10 p-2 rounded-lg text-white mt-1 shrink-0">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-surfaceAlt uppercase tracking-wider block font-semibold">Pacing Length</span>
                    <p className="text-sm font-semibold">{getReadableLabel('duration', duration)}</p>
                  </div>
                </div>

                {/* 3. Interests Tag tokens */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2 rounded-lg text-white mt-1 shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[11px] text-surfaceAlt uppercase tracking-wider block font-semibold mb-1.5">Selected Spheres</span>
                    <div className="flex flex-wrap gap-1.5">
                      {interests.length > 0 ? (
                        interests.map(item => {
                          const label = planner.steps.interests.options.find(o => o.value === item)?.label || item;
                          return (
                            <span key={item} className="bg-white/15 text-[11px] font-medium px-2 py-0.5 rounded-full border border-white/10">
                              {label}
                            </span>
                          );
                        })
                      ) : (
                        <span className="text-xs text-white/50 italic">None selected yet.</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 4. Luxury Standard */}
                <div className="flex items-start gap-3">
                  <div className="bg-white/10 p-2 rounded-lg text-white mt-1 shrink-0">
                    <CornerDownRight className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-surfaceAlt uppercase tracking-wider block font-semibold">Luxury & Stay Comfort</span>
                    <p className="text-sm font-semibold">
                      {getReadableLabel('budget', budget)}
                    </p>
                  </div>
                </div>

              </div>

              {/* Curated Reassurance Points */}
              <div className="mt-8 border-t border-white/20 pt-6 space-y-3 text-xs text-white/90">
                <div className="flex gap-2.5">
                  <Check className="w-4 h-4 text-surfaceAlt shrink-0 mt-0.5" />
                  <span>Includes airport priority welcome & host pick-up.</span>
                </div>
                <div className="flex gap-2.5">
                  <Check className="w-4 h-4 text-surfaceAlt shrink-0 mt-0.5" />
                  <span>Clean executive private vehicle with driver included daily.</span>
                </div>
                <div className="flex gap-2.5">
                  <Check className="w-4 h-4 text-surfaceAlt shrink-0 mt-0.5" />
                  <span>24-hour operations emergency line.</span>
                </div>
              </div>

              {/* Visual Decorative */}
              <div className="mt-6 bg-accent/90 text-white rounded-xl p-3 text-center text-xs font-semibold uppercase tracking-wider">
                🎁 Free proposal with stays & quote in 24h
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
