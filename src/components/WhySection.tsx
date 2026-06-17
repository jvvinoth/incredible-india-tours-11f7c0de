import React from 'react';
import { Home, Car, MessageSquare, ShoppingBag, Users, BookOpen, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';
import { siteContent, Feature } from '../lib/siteContent';
import { Reveal } from './Reveal';

export const WhySection: React.FC = () => {
  const { whyUs } = siteContent;

  // Manual icon rendering helper based on feature's specified iconName string
  const renderIcon = (iconName: string) => {
    const defaultStyles = "w-6 h-6 text-primary";
    switch (iconName) {
      case 'Home':
        return <Home className={defaultStyles} />;
      case 'Car':
        return <Car className={defaultStyles} />;
      case 'MessageSquare':
        return <MessageSquare className={defaultStyles} />;
      case 'ShoppingBag':
        return <ShoppingBag className={defaultStyles} />;
      case 'Users':
        return <Users className={defaultStyles} />;
      case 'BookOpen':
        return <BookOpen className={defaultStyles} />;
      default:
        return <Sparkles className={defaultStyles} />;
    }
  };

  return (
    <section 
      id="why-us" 
      className="py-16 md:py-24 bg-gradient-to-b from-bg via-surface to-bg relative border-t border-b border-borderSubtle/60"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#e36f1e05_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Header Alignment */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal delay={100}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold text-primary mb-3 block">
              {whyUs.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={200}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-textMain leading-tight">
              {whyUs.title}
            </h2>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-base md:text-lg text-textMuted mt-4 leading-relaxed">
              {whyUs.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyUs.features.map((feature: Feature, index: number) => {
            return (
              <Reveal
                key={feature.id}
                delay={index * 80}
                className="bg-white rounded-card p-6 md:p-8 border border-borderSubtle shadow-soft hover:shadow-card hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="text-left">
                  {/* Icon Circle */}
                  <div className="bg-primary/5 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-primary/10">
                    {renderIcon(feature.iconName)}
                  </div>

                  <h3 className="text-lg md:text-xl font-heading font-bold text-textMain mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-sm md:text-base text-textMuted leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Fine bottom accent line */}
                <div className="w-8 h-1 bg-surfaceAlt/80 rounded-full mt-6" />
              </Reveal>
            );
          })}
        </div>

        {/* Dynamic Reassurance Block on NRI and Hygiene safety */}
        <Reveal delay={400} className="mt-16 bg-[#F2E3C6]/25 border border-[#F2E3C6] rounded-2xl p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-8">
              <span className="text-[10px] tracking-widest uppercase font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-md inline-block mb-3">
                Family & Safety Certified
              </span>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-textMain mb-3">
                NRI Heritage Searches & SeniorsComfort™ Pace
              </h3>
              <p className="text-sm md:text-base text-textMuted leading-relaxed">
                We understand that multi-generational NRI trips are extremely sentimental. We design special slow-paced itineraries with step-free pathways, handpicked low-spice gourmet kitchens, child car-seats, and custom-routed visits to your ancestral villages or temples across India.
              </p>
            </div>
            
            <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-borderSubtle">
                <ShieldCheck className="w-5 h-5 text-success shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-textMain">100% Secure Insured Escorts</span>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-borderSubtle">
                <HeartPulse className="w-5 h-5 text-[#E36F1E] shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-textMain">Physician-on-Call Network</span>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
