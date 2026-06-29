import React, { useState, useEffect, useRef } from 'react';
import { testimonials } from '../data';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(2); // Start on third card (center)
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Autoplay intervals (5 seconds, pauses on mouse hover)
  useEffect(() => {
    if (isHovered) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    } else {
      autoPlayRef.current = window.setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isHovered]);

  return (
    <section
      id="testimonials"
      className="relative w-full py-24 md:py-32 bg-midnight overflow-hidden"
    >
      {/* Visual backlights */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-brand-orange/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 md:mb-24">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            THE VOICES
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            WHAT OUR MEMBERS SAY
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Read direct reports and experience diaries from the athletes who chose to forge their legacy with us.
          </p>
        </div>

        {/* 3D CAROUSEL CANVAS STAGE */}
        <div 
          className="relative w-full h-[420px] md:h-[450px] flex items-center justify-center select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {testimonials.map((test, index) => {
            // Calculate relative offset around active index
            let offset = index - activeIndex;
            
            // Handle circular wrapping so items flow around seamlessly
            if (offset < -2) offset += testimonials.length;
            if (offset > 2) offset -= testimonials.length;

            // Determine rendering style properties based on computed 3D offset
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            // Styling variables for 3D curved arrangement
            let translateX = '0px';
            let scale = 1;
            let zIndex = 1;
            let opacity = 0;
            let blur = '0px';

            if (isVisible) {
              opacity = isCenter ? 1 : absOffset === 1 ? 0.6 : 0.25;
              scale = isCenter ? 1.1 : absOffset === 1 ? 0.9 : 0.75;
              zIndex = 10 - absOffset;
              blur = isCenter ? '0px' : '2px';
              
              // Set responsive offset spacing
              const multiplier = window.innerWidth > 768 ? 260 : 130;
              translateX = `${offset * multiplier}px`;
            }

            return (
              <div
                key={test.id}
                onClick={() => setActiveIndex(index)}
                className={`absolute w-[300px] md:w-[420px] rounded-2xl glass-panel p-6 md:p-8 flex flex-col justify-between text-left transition-all duration-500 ease-out border border-white/5 shadow-2xl overflow-hidden ${
                  isCenter ? 'hover:border-brand-cyan/20 cursor-default' : 'cursor-pointer'
                }`}
                style={{
                  transform: `translateX(${translateX}) scale(${scale})`,
                  zIndex: zIndex,
                  opacity: isVisible ? opacity : 0,
                  filter: `blur(${blur})`,
                  pointerEvents: isVisible ? 'auto' : 'none'
                }}
              >
                {/* Large Background Quote Symbol mark */}
                <Quote className="absolute right-6 top-6 w-16 h-16 text-brand-cyan/5 -scale-y-100 pointer-events-none" />

                {/* Rating row */}
                <div className="flex items-center gap-1 text-brand-gold mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>

                {/* Testimonial Quote text */}
                <p className="font-sans text-sm md:text-base text-neutral-300 italic leading-relaxed mb-6">
                  "{test.quote}"
                </p>

                {/* Member Profile info footer */}
                <div className="flex items-center gap-4 mt-4 border-t border-white/5 pt-4">
                  <img
                    src={test.photo}
                    alt={test.name}
                    className="w-12 h-12 rounded-full object-cover border border-brand-cyan"
                  />
                  <div>
                    <h4 className="font-display text-sm md:text-base tracking-wide text-white uppercase leading-none">
                      {test.name}
                    </h4>
                    <span className="font-heading text-[9px] font-bold text-brand-cyan tracking-widest uppercase mt-1 block">
                      {test.transformation.toUpperCase()}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Tactical Arrow Controls Row */}
        <div className="flex items-center justify-center gap-6 mt-8 select-none">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full border border-white/5 bg-midnight hover:border-brand-cyan/30 hover:bg-brand-cyan/10 text-white hover:text-brand-cyan cursor-pointer transition-all scale-100 active:scale-95"
            aria-label="Previous Testimonial"
            id="testimonial-prev-btn"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {/* Navigation Dot indicators */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-brand-cyan w-6'
                    : 'bg-neutral-800 hover:bg-neutral-600'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full border border-white/5 bg-midnight hover:border-brand-cyan/30 hover:bg-brand-cyan/10 text-white hover:text-brand-cyan cursor-pointer transition-all scale-100 active:scale-95"
            aria-label="Next Testimonial"
            id="testimonial-next-btn"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
