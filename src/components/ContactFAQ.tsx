import React, { useState } from 'react';
import { 
  ChevronDown, HelpCircle, Phone, Mail, 
  MapPin, Clock, MessageSquare, Copy, Check, Send
} from 'lucide-react';
import { siteContent, FAQ } from '../lib/siteContent';
import { Reveal } from './Reveal';

export const ContactFAQ: React.FC = () => {
  const { faq, general } = siteContent;
  const [openIndex, setOpenOpenIndex] = useState<number | null>(0);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleToggle = (index: number) => {
    if (openIndex === index) {
      setOpenOpenIndex(null);
    } else {
      setOpenOpenIndex(index);
    }
  };

  const handleCopy = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  return (
    <section 
      id="contact" 
      className="py-16 md:py-24 bg-gradient-to-b from-bg to-surface relative border-t border-borderSubtle/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* GRID: FAQs Left side, Contact Frame Right side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE: Accordion FAQs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <Reveal delay={100}>
                <span className="text-xs tracking-[0.2em] uppercase font-semibold text-primary mb-3 block">
                  {faq.eyebrow}
                </span>
              </Reveal>

              <Reveal delay={200}>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-textMain leading-tight">
                  {faq.title}
                </h2>
              </Reveal>

              <Reveal delay={250}>
                <p className="text-base text-textMuted mt-3">
                  Everything you need to know about safety, hygiene, booking parameters, and land transits.
                </p>
              </Reveal>
            </div>

            <div className="space-y-3 pt-6">
              {faq.list.map((item: FAQ, index: number) => {
                const isOpen = openIndex === index;
                return (
                  <Reveal 
                    key={index} 
                    delay={index * 80}
                    className="border border-borderSubtle bg-white rounded-xl overflow-hidden hover:border-primary/20 transition-all duration-200"
                  >
                    <button
                      onClick={() => handleToggle(index)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3.5 pr-4">
                        <HelpCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="font-semibold text-sm md:text-base text-textMain leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown 
                        className={`w-5 h-5 text-textMuted shrink-0 transform transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-primary' : 'rotate-0'
                        }`} 
                      />
                    </button>

                    <div 
                      className={`transition-all duration-300 ease-in-out ${
                        isOpen 
                          ? 'max-h-[500px] border-t border-borderSubtle/60' 
                          : 'max-h-0 pointer-events-none'
                      } overflow-hidden`}
                    >
                      <div className="p-5 text-sm md:text-[15px] text-textMuted leading-relaxed bg-bg/40">
                        {item.answer}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Support & Direct Consultation Card */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={300} className="bg-white border border-borderSubtle rounded-card p-6 md:p-8 shadow-soft text-left relative overflow-hidden">
              {/* Soft visual accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full pointer-events-none" />
              
              <span className="text-[10px] uppercase tracking-widest text-[#E36F1E] font-bold bg-[#E36F1E]/15 px-3 py-1 rounded-md inline-block mb-3">
                Concierge Desk
              </span>

              <h3 className="text-xl md:text-2xl font-heading font-bold text-textMain mb-2">
                Talk to a Travel Stylist
              </h3>
              
              <p className="text-sm text-textMuted leading-relaxed mb-6">
                Prefer to lay out your dates or questions via text or call? Our direct assistance center is ready to coordinate.
              </p>

              {/* Direct Contacts Grid */}
              <div className="space-y-4">
                
                {/* WHATSAPP CONSULTATION */}
                <div className="bg-whatsapp/10 border border-whatsapp/20 hover:border-whatsapp/40 rounded-xl p-4 flex items-start gap-3.5 transition-colors">
                  <div className="bg-whatsapp text-white p-2 rounded-xl mt-1 shrink-0 shadow-sm">
                    <MessageSquare className="w-5 h-5 fill-white/10" />
                  </div>
                  <div className="flex-grow">
                    <span className="text-[11px] text-whatsapp font-bold uppercase tracking-wider block">Recommended Choice</span>
                    <h4 className="font-bold text-sm text-textMain">WhatsApp Live Planner</h4>
                    <span className="text-xs text-textMuted">Response time: Usually within 15 mins</span>
                    <a
                      href={general.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-whatsapp hover:underline"
                    >
                      Start active chat
                      <Send className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* EMAIL HELP */}
                <div className="border border-borderSubtle hover:border-primary/20 rounded-xl p-4 flex items-start gap-3.5 transition-colors bg-bg/30">
                  <div className="bg-primary/10 text-primary p-2 rounded-xl mt-1 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <span className="text-[11px] text-textMuted font-bold uppercase tracking-widest block">Detailed Enquiries</span>
                    <h4 className="font-bold text-sm text-textMain">{general.emailPlaceholder}</h4>
                    <span className="text-xs text-textMuted block mt-0.5">Perfect for sending flight specs or sheets.</span>
                    
                    <div className="flex gap-3 mt-2">
                      <a
                        href={`mailto:${general.emailPlaceholder}`}
                        className="text-xs text-primary font-semibold hover:underline"
                      >
                        Send email
                      </a>
                      <button 
                        onClick={() => handleCopy(general.emailPlaceholder, 'email')}
                        className="text-xs text-textMuted hover:text-textMain font-semibold flex items-center gap-1"
                      >
                        {copiedText === 'email' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-success" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* PHONE CALL DIRECT */}
                <div className="border border-borderSubtle hover:border-primary/20 rounded-xl p-4 flex items-start gap-3.5 transition-colors bg-bg/30">
                  <div className="bg-primary/10 text-primary p-2 rounded-xl mt-1 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <span className="text-[11px] text-textMuted font-bold uppercase tracking-widest block">Delhi Head Office Call Desk</span>
                    <h4 className="font-bold text-sm text-textMain">{general.phoneDisplay}</h4>
                    <span className="text-xs text-textMuted block mt-0.5">Call line active daily (9:00 AM — 6:00 PM IST)</span>
                    
                    <div className="flex gap-3 mt-2">
                      <a
                        href={`tel:${general.phonePlaceholder}`}
                        className="text-xs text-primary font-semibold hover:underline"
                      >
                        Call now
                      </a>
                      <button 
                        onClick={() => handleCopy(general.phoneDisplay, 'phone')}
                        className="text-xs text-textMuted hover:text-textMain font-semibold flex items-center gap-1"
                      >
                        {copiedText === 'phone' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-success" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy call code</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Physical Address details */}
              <div className="mt-6 border-t border-borderSubtle/60 pt-6 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-textMuted shrink-0 mt-0.5" />
                <div className="text-left text-xs font-semibold text-textMuted">
                  <span className="text-textMain block uppercase tracking-wider text-[10px] font-bold">Incredible India Tours Head Office</span>
                  <span className="font-normal block mt-1 leading-normal">{general.address}</span>
                </div>
              </div>

            </Reveal>
          </div>

        </div>

      </div>
    </section>
  );
};
