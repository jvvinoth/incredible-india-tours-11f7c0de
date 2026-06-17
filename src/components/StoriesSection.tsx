import React from 'react';
import { Star, Quote, Heart, ArrowRight } from 'lucide-react';
import { siteContent, Review } from '../lib/siteContent';
import { Reveal } from './Reveal';

export const StoriesSection: React.FC = () => {
  const { stories } = siteContent;

  return (
    <section 
      id="stories" 
      className="py-16 md:py-24 bg-surface relative overflow-hidden border-b border-borderSubtle/60"
    >
      {/* Decorative floral/curated graphics backgrounds */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-bg/40 rounded-full mix-blend-multiply filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal delay={100}>
            <span className="text-xs tracking-[0.2em] uppercase font-semibold text-primary mb-3.5 block">
              {stories.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={200}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-textMain leading-tight">
              {stories.title}
            </h2>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-base md:text-lg text-textMuted mt-4 max-w-2xl mx-auto">
              {stories.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {stories.reviews.map((review: Review, index: number) => {
            return (
              <Reveal
                key={review.id}
                delay={index * 120}
                className="bg-bg border border-borderSubtle/80 rounded-card p-6 md:p-8 flex flex-col justify-between h-full hover:shadow-card hover:bg-white hover:border-primary/20 transition-all duration-300 relative group"
              >
                <div>
                  
                  {/* Rating Stars row */}
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4.5 h-4.5 ${
                          i < review.rating 
                            ? 'text-ratingGold fill-ratingGold' 
                            : 'text-borderSubtle'
                        }`} 
                      />
                    ))}
                  </div>

                  {/* Quote block */}
                  <div className="relative mb-6">
                    <Quote className="absolute -top-3.5 -left-3 w-8 h-8 text-primary/10 -scale-x-100" />
                    <p className="font-heading font-bold text-lg md:text-[20px] text-textMain leading-snug relative z-10 pt-1">
                      "{review.quote}"
                    </p>
                  </div>

                  {/* Full detailed review column */}
                  <p className="text-sm md:text-base text-textMuted leading-relaxed mb-6">
                    {review.fullReview}
                  </p>

                </div>

                {/* Profile detail bottom footer */}
                <div className="pt-6 border-t border-borderSubtle/80 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    {/* Circle avatar */}
                    <div className="w-11 h-11 bg-primary hover:bg-primarySoft text-white font-bold text-sm tracking-wide rounded-full flex items-center justify-center border border-primary/20">
                      {review.avatarText}
                    </div>
                    <div className="text-left">
                      <span className="font-bold text-textMain block text-sm leading-tight">
                        {review.name}
                      </span>
                      <span className="text-xs text-textMuted">
                        {review.location}
                      </span>
                    </div>
                  </div>
                  
                  {/* Intinerary label tag */}
                  <span className="text-[10px] bg-primary/10 text-primary font-semibold py-1 px-2.5 rounded-full uppercase tracking-wider text-right max-w-[130px] leading-tight truncate">
                    {review.date}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Live Trip Tracker Showcase Block */}
        <Reveal delay={250} className="mt-16 bg-primarySoft text-white rounded-card overflow-hidden shadow-card border border-primary relative">
          <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517235285750-77a41982b5af?auto=format&fit=crop&w=1200&q=80')` }} />
          
          <div className="p-8 md:p-12 relative z-10 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-surfaceAlt bg-white/10 px-3 py-1 rounded-full inline-block">
                  Live Operations
                </span>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                  98.6% of our travellers rate us 5 stars.
                </h3>
                <p className="text-sm md:text-base text-white/95 leading-relaxed max-w-xl">
                  We collect genuine feedback from every single group, couple, and solo guest who places their trust in our hands. Our physical Delhi operational office ensures continuous coordination so that your logistics behave with Swedish-like synchronization in the colorful backdrop of India.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/15">
                  <div className="text-2xl font-bold font-heading text-surfaceAlt">1,500+</div>
                  <div className="text-xs text-white/90 uppercase tracking-widest mt-0.5">International Guests Welcomed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/15">
                  <div className="text-2xl font-bold font-heading text-surfaceAlt">25+</div>
                  <div className="text-xs text-white/90 uppercase tracking-widest mt-0.5">Origin Countries Reached</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
