import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FloatingMobileCTA: React.FC = () => {
  const { general } = siteContent;

  const handleScrollClick = (e: React.MouseEvent<HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-4 inset-x-4 z-40 rounded-full bg-white/95 backdrop-blur-md shadow-soft px-2 py-2 flex gap-2 items-center border border-borderSubtle/60">
      {/* 65% width - Get Free Quote trigger */}
      <button
        onClick={(e) => handleScrollClick(e, '#trip-planner')}
        className="w-[65%] bg-accent hover:bg-[#cf631b] text-white text-xs font-bold rounded-full py-3 px-3 flex items-center justify-center gap-1.5 shadow-sm uppercase tracking-wider"
      >
        <Sparkles className="w-3.5 h-3.5 fill-white/10" />
        <span>Get free quote</span>
      </button>

      {/* 35% width - WhatsApp quick trigger */}
      <a
        href={general.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-[35%] bg-whatsapp hover:bg-[#1ebe5f] text-white text-xs font-bold rounded-full py-3 px-3 flex items-center justify-center gap-1.5 shadow-sm uppercase tracking-wider"
      >
        <MessageSquare className="w-3.5 h-3.5 fill-white/10" />
        <span>Chat</span>
      </a>
    </div>
  );
};
