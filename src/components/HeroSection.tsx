import React from 'react';
import { ArrowRight, MessageSquare, Star, Shield, Clock, Award, Compass, Landmark, Ship, Sparkles } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { Reveal } from './Reveal';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper to resolve trust badges icons
  const trustIcons = [
    <Star className="w-4 h-4 text-ratingGold fill-ratingGold" key="star" />,
    <MessageSquare className="w-4 h-4 text-primary fill-primary/10" key="whatsapp" />,
    <Shield className="w-4 h-4 text-[#059669]" key="vetted" />,
    <Award className="w-4 h-4 text-accent" key="guides" />
  ];

  return (
    <section 
      id="top" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-surfaceAlt/20 via-bg to-surface"
    >
      {/* Editorial Decorative Background Elements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#F2E3C6]/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Values, Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <Reveal delay={100}>
              <span className="text-xs tracking-[0.18em] uppercase font-semibold text-primary mb-4 inline-block bg-primary/10 px-3 py-1 rounded-full">
                {hero.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={200}>
              <h1 className="text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.1] font-heading font-bold text-textMain tracking-tight mb-6">
                Discover your India — we handle <span className="text-primary underline decoration-accent/65 decoration-wavy decoration-3 underline-offset-8">every detail</span>.
              </h1>
            </Reveal>

            <Reveal delay={300}>
              <p className="text-lg md:text-[19px] leading-relaxed text-textMuted mb-8 max-w-xl">
                {hero.subtext}
              </p>
            </Reveal>

            {/* CTA action buttons */}
            <Reveal delay={400} className="w-full">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-4">
                <a
                  href="#trip-planner"
                  onClick={(e) => handleCtaClick(e, '#trip-planner')}
                  className="bg-accent hover:bg-[#cf631b] text-white rounded-full px-7 py-4 text-base font-semibold shadow-soft inline-flex items-center justify-center gap-2.5 transition-all duration-200 group text-center"
                >
                  <span>{hero.ctaPrimary}</span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform duration-200" />
                </a>

                <a
                  href={siteContent.general.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-whatsapp hover:bg-[#1ebe5f] text-white rounded-full px-6 py-4 text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 shadow-sm text-center"
                >
                  <MessageSquare className="w-5 h-5 fill-white/10" />
                  <span>{hero.ctaSecondary}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={485}>
              <p className="text-xs md:text-sm text-textMuted italic mb-10 max-w-lg">
                ✨ {hero.reassuranceText}
              </p>
            </Reveal>

            {/* Trust strip */}
            <Reveal delay={550} className="w-full">
              <div className="border-t border-borderSubtle/70 pt-8 w-full">
                <p className="text-[13px] tracking-wider uppercase font-semibold text-textMain/80 mb-4">
                  {hero.trustStrip.headline}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {hero.trustStrip.badges.map((badge, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white/80 backdrop-blur-sm border border-borderSubtle/60 rounded-xl p-3 flex flex-col gap-1.5 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-2">
                        {trustIcons[idx % trustIcons.length]}
                        <span className="text-[12px] font-bold text-textMain leading-snug">
                          {badge.label}
                        </span>
                      </div>
                      <span className="text-[10px] text-textMuted uppercase tracking-wider font-semibold pl-6">
                        {badge.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Highly curated trip summary snapshot card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <Reveal delay={350} className="w-full max-w-sm lg:max-w-md">
              <div className="bg-surface shadow-soft rounded-card overflow-hidden border border-borderSubtle relative group hover:border-primary/30 transition-all duration-300">
                {/* Visual Accent Banner */}
                <div className="relative h-48 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80')` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute top-4 left-4 bg-accent/90 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                    {hero.sampleCard.label}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white text-xl md:text-2xl font-heading font-bold leading-tight flex items-center gap-1.5">
                      {hero.sampleCard.title}
                    </h3>
                    <p className="text-xs text-surfaceAlt font-medium tracking-wide mt-1">
                      {hero.sampleCard.route}
                    </p>
                  </div>
                </div>

                {/* Bullets */}
                <div className="p-6 md:p-8 space-y-4 bg-white">
                  <div className="flex gap-3">
                    <div className="mt-1 bg-primary/10 text-primary p-2 rounded-lg shrink-0">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider">Heritage Exploring</p>
                      <p className="text-sm font-medium text-textMain mt-0.5">{hero.sampleCard.inclusions[0]}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-1 bg-accent/10 text-accent p-2 rounded-lg shrink-0">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-accent uppercase tracking-wider">Handpicked Luxury</p>
                      <p className="text-sm font-medium text-textMain mt-0.5">{hero.sampleCard.inclusions[1]}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-1 bg-[#059669]/10 text-[#059669] p-2 rounded-lg shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#059669] uppercase tracking-wider">VIP Service</p>
                      <p className="text-sm font-medium text-textMain mt-0.5">{hero.sampleCard.inclusions[2]}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-borderSubtle flex items-center justify-between">
                    <div>
                      <span className="text-xs text-textMuted uppercase tracking-widest font-semibold block">Land rate</span>
                      <span className="text-base font-bold text-primary font-heading mt-0.5 inline-block">{hero.sampleCard.price}</span>
                    </div>
                    <div className="text-[11px] text-right text-textMuted font-medium max-w-[140px] leading-tight">
                      *Includes private car, stays, guides & entry fees
                    </div>
                  </div>

                  <div className="bg-surfaceAlt/30 border border-surfaceAlt/60 rounded-xl p-3.5 text-center">
                    <p className="text-xs text-textMain font-medium leading-relaxed">
                      💡 <strong>Flexible Planning:</strong> Click <em>Get a free quote</em> below to personalize this exact trip structure for your custom budget and interests.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};
