import React from 'react';
import { Map, Mail, Phone, Heart, Sparkles } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const { general } = siteContent;

  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-textMain text-white/90 pt-16 pb-24 md:pb-12 border-t border-white/5 relative z-10">
      
      {/* Editorial Decorative Background Map lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:24px_24px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/10 items-start">
          
          {/* Brand Pillar Column */}
          <div className="md:col-span-5 text-left space-y-4">
            <a 
              href="#top"
              onClick={(e) => handleNavClick(e, '#top')}
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="bg-primary text-white p-2 rounded-xl">
                <Map className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-white leading-none tracking-tight">
                  Incredible India
                </span>
                <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-surfaceAlt">
                  Bespoke Tours
                </span>
              </div>
            </a>
            
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              We design premium and highly protective end-to-end luxury land packages for discerning international and NRI families, couples, and solo travelers.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-white/50">
              <Sparkles className="w-3.5 h-3.5 text-surfaceAlt" />
              <span>Tailor-made itineraries crafted daily.</span>
            </div>
          </div>

          {/* Quick Anchor Links Column */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-surfaceAlt">
              Explore Journeys
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a 
                  href="#itineraries" 
                  onClick={(e) => handleNavClick(e, '#itineraries')} 
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Top Itineraries
                </a>
              </li>
              <li>
                <a 
                  href="#why-us" 
                  onClick={(e) => handleNavClick(e, '#why-us')} 
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Why Our Guides Vetted
                </a>
              </li>
              <li>
                <a 
                  href="#trip-planner" 
                  onClick={(e) => handleNavClick(e, '#trip-planner')} 
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Route Blueprint Builder
                </a>
              </li>
              <li>
                <a 
                  href="#stories" 
                  onClick={(e) => handleNavClick(e, '#stories')} 
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Traveler Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Corporate / Contact Info Column */}
          <div className="md:col-span-4 text-left space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-surfaceAlt">
              Head Office Contact
            </h4>
            
            <div className="space-y-2.5 text-sm text-white/70">
              <p className="flex items-start gap-2.5">
                <span className="font-semibold text-white/95">Address:</span>
                <span className="leading-snug">{general.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="font-semibold text-white/95">Support:</span>
                <span>{general.emailPlaceholder}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="font-semibold text-white/95">Call Line:</span>
                <span>{general.phoneDisplay}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Fine legal and credits strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p className="text-left font-medium">
            © {currentYear} Incredible India Tours Co. Ltd. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-accent fill-accent" /> for seekers of true hospitality.
          </p>

          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Protection</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
