import React, { useState, useEffect } from 'react';

export default function MarqueeBanner() {
  const [skewVal, setSkewVal] = useState(0);

  // Dynamic skew value based on scroll velocity
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timer: number;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      // Calculate tilt proportional to scroll speed, capped at 3 degrees
      const computedSkew = Math.max(-3, Math.min(diff * 0.03, 3));
      setSkewVal(computedSkew);

      // Return smoothly to 0 after scroll stops
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        setSkewVal(0);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const marqueeText = "STRENGTH • POWER • ENDURANCE • DISCIPLINE • RESULTS • TRANSFORMATION • LEGACY • COMMUNITY • ";

  return (
    <div 
      className="relative w-full h-[72px] bg-brand-cyan/5 border-y border-brand-cyan/10 flex items-center overflow-hidden z-20 select-none transition-transform duration-300 ease-out"
      style={{
        transform: `skewY(${skewVal}deg)`,
      }}
      id="marquee-energy-strip"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-void-black via-transparent to-void-black z-10 pointer-events-none" />

      {/* Infinite Scrolling Marquee Elements */}
      <div className="animate-marquee whitespace-nowrap flex py-2 text-glow-cyan">
        {/* Double render strings for clean seamless repeat loops */}
        <span 
          className="font-display text-4xl tracking-widest text-transparent uppercase font-normal transition-colors duration-300 select-none"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.25)',
          }}
          onMouseEnter={(e) => e.currentTarget.style.WebkitTextStroke = '1px #00E5FF'}
          onMouseLeave={(e) => e.currentTarget.style.WebkitTextStroke = '1px rgba(255, 255, 255, 0.25)'}
        >
          {marqueeText.repeat(4)}
        </span>
        <span 
          className="font-display text-4xl tracking-widest text-transparent uppercase font-normal transition-colors duration-300 select-none"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.25)',
          }}
          onMouseEnter={(e) => e.currentTarget.style.WebkitTextStroke = '1px #00E5FF'}
          onMouseLeave={(e) => e.currentTarget.style.WebkitTextStroke = '1px rgba(255, 255, 255, 0.25)'}
        >
          {marqueeText.repeat(4)}
        </span>
      </div>
    </div>
  );
}
