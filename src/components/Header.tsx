import React, { useState, useEffect } from 'react';
import { Map, Menu, X, MessageSquare, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: "Top Itineraries", href: "#itineraries" },
    { label: "Why Us", href: "#why-us" },
    { label: "Custom Trip", href: "#trip-planner" },
    { label: "Traveller Stories", href: "#stories" },
    { label: "FAQ & Contact", href: "#contact" }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface/95 backdrop-blur-md shadow-md py-3.5 border-b border-borderSubtle/60'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="bg-primary hover:bg-primarySoft text-white p-2 rounded-xl transition-colors duration-200">
            <Map className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg md:text-xl text-textMain leading-none tracking-tight">
              Incredible India
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-primary">
              Bespoke Tours
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-textMain/85 hover:text-primary font-medium text-[15px] transition-colors duration-150 relative after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteContent.general.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-whatsapp bg-whatsapp/10 rounded-full hover:bg-whatsapp/20 transition-all duration-200"
            aria-label="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 fill-whatsapp/10" />
            <span>Support Live</span>
          </a>
          <a
            href="#trip-planner"
            onClick={(e) => handleNavClick(e, '#trip-planner')}
            className="bg-accent hover:bg-[#cf631b] text-white px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold shadow-soft inline-flex items-center gap-2 group transition-all duration-200"
          >
            <span>Get a free quote</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Fast WhatsApp mobile header icon */}
          <a
            href={siteContent.general.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-whatsapp bg-whatsapp/10 rounded-full hover:bg-whatsapp/20 transition-colors"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-5 h-5 fill-whatsapp/5" />
          </a>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-textMain hover:bg-black/5 rounded-xl transition-all"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-[60px] bg-white z-40 flex flex-col justify-between transition-all duration-300 transform ${
          isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}
        style={{ height: 'calc(100vh - 60px)' }}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          <div className="text-xs uppercase tracking-[0.15em] font-semibold text-textMuted border-b pb-2">
            Navigate Journey
          </div>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-textMain font-medium text-lg hover:text-primary transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="p-6 bg-bg border-t border-borderSubtle flex flex-col gap-4">
          <a
            href={siteContent.general.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full justify-center bg-whatsapp text-white py-3.5 rounded-full font-semibold flex items-center gap-2.5 shadow-md"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href="#trip-planner"
            onClick={(e) => handleNavClick(e, '#trip-planner')}
            className="w-full text-center bg-accent hover:bg-[#cf631b] text-white py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 shadow-soft"
          >
            <span>Plan My Custom Trip</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-center text-xs text-textMuted mt-1">
            Free custom proposal in 24 hours
          </p>
        </div>
      </div>
    </header>
  );
};
