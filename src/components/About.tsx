import React, { useState, useEffect, useRef } from 'react';

export default function About() {
  const [years, setYears] = useState(0);
  const [transformations, setTransformations] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Intersection Observer to trigger count-up stats
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          // Years count up to 15
          let startY = 0;
          const intervalY = setInterval(() => {
            startY += 1;
            if (startY >= 15) {
              setYears(15);
              clearInterval(intervalY);
            } else {
              setYears(startY);
            }
          }, 60);

          // Transformations count up to 50 (for 50K+)
          let startT = 0;
          const intervalT = setInterval(() => {
            startT += 2;
            if (startT >= 50) {
              setTransformations(50);
              clearInterval(intervalT);
            } else {
              setTransformations(startT);
            }
          }, 30);

          // Satisfaction count up to 98%
          let startS = 40;
          const intervalS = setInterval(() => {
            startS += 2;
            if (startS >= 98) {
              setSatisfaction(98);
              clearInterval(intervalS);
            } else {
              setSatisfaction(startS);
            }
          }, 25);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden"
    >
      {/* Background radial spotlights */}
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] rounded-full bg-brand-cyan/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-brand-orange/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT COLUMN: Narrative & Dynamic Stats (45% -> 5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-start text-left relative z-10">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            OUR STORY
          </span>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-wider uppercase mb-8">
            BUILT BY ATHLETES.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-gold">FORGED FOR CHAMPIONS.</span>
          </h2>

          <div className="space-y-6 font-sans text-sm md:text-base text-neutral-400 leading-relaxed max-w-lg mb-10">
            <p>
              Founded in 2019 by former competitive athletes, <strong className="text-white font-medium">APEX FITNESS</strong> was born from a simple, unyielding belief: everyone deserves access to world-class coaching parameters and athletic-caliber infrastructure.
            </p>
            <p>
              Our flagship 15,000 sq ft performance grid features elite high-velocity resistance training modules, professional Olympic lifting platforms, recovery suites, and designated zones specialized for every modern training methodology.
            </p>
            <p>
              With over 50 accredited fitness architects and a track record of 50,000+ documented life modifications, we are not just a gymnasium facility — we are a self-governing community of absolute physical refinement.
            </p>
          </div>

          <a
            href="#pricing"
            className="group font-sans font-bold text-xs uppercase tracking-[0.2em] text-brand-cyan flex items-center gap-2 hover:text-white transition-colors py-1 cursor-pointer relative"
          >
            <span>JOIN THE LEGION TODAY</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-brand-cyan group-hover:w-full transition-all duration-300" />
          </a>

          {/* Dynamic Grid Counters */}
          <div className="grid grid-cols-3 gap-6 md:gap-8 w-full mt-16 border-t border-white/5 pt-8 select-none">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-start">
              <div className="font-oswald text-4xl md:text-5xl font-bold text-brand-cyan">
                {years}
                <span className="text-brand-cyan text-xl md:text-2xl font-semibold">+</span>
              </div>
              <div className="font-heading text-[10px] tracking-wider text-neutral-500 uppercase mt-2">
                YEARS ACTIVE
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-start border-l border-white/5 pl-6 md:pl-8">
              <div className="font-oswald text-4xl md:text-5xl font-bold text-brand-gold">
                {transformations}
                <span className="text-brand-gold text-xl md:text-2xl font-semibold">K+</span>
              </div>
              <div className="font-heading text-[10px] tracking-wider text-neutral-500 uppercase mt-2">
                RECONSTRUCTIONS
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-start border-l border-white/5 pl-6 md:pl-8">
              <div className="font-oswald text-4xl md:text-5xl font-bold text-brand-green">
                {satisfaction}
                <span className="text-brand-green text-xl md:text-2xl font-semibold">%</span>
              </div>
              <div className="font-heading text-[10px] tracking-wider text-neutral-500 uppercase mt-2">
                SATISFACTION
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Parallax Image Showcase with Floating CSS 3D vectors (55% -> 7 cols) */}
        <div className="lg:col-span-7 flex justify-center relative w-full h-[320px] md:h-[480px]">
          
          {/* Main Conic Rotating Border Frame Container */}
          <div className="relative w-[90%] h-full rounded-2xl overflow-hidden glass-panel p-[3px] shadow-[0_30px_70px_rgba(0,0,0,0.7)] group">
            
            {/* The Conic Rotating Background Border Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-cyan via-brand-orange to-brand-gold opacity-30 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
            
            {/* Core Image container */}
            <div className="relative w-full h-full bg-void-black rounded-[13px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000"
                alt="APEX Gym Facility Grid"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* "Since 2019" circular gold rotating badge */}
            <div 
              className="absolute -bottom-6 -right-4 w-20 h-20 md:w-24 md:h-24 bg-brand-gold text-void-black rounded-full shadow-[0_10px_30px_rgba(255,193,7,0.4)] flex items-center justify-center animate-[spin_20s_linear_infinite] pointer-events-none z-20"
            >
              <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] fill-void-black">
                <path id="textPath" d="M 50 10 A 40 40 0 1 1 49.9 10" fill="none" />
                <text className="font-display font-medium text-[11px] tracking-[0.22em]">
                  <textPath href="#textPath" startOffset="0%">
                    APEX FITNESS • FORGE LEGACY • EST 2019 •
                  </textPath>
                </text>
              </svg>
              {/* Inner core circle */}
              <div className="absolute w-[45%] h-[45%] bg-void-black rounded-full flex items-center justify-center text-brand-gold font-display text-sm font-bold tracking-widest">
                X
              </div>
            </div>
          </div>

          {/* FLOATING 3D ELEMENTS (CSS 3D Vector Drawings) */}

          {/* Element A: Metallic Dumbbell - top left */}
          <div 
            className="absolute -top-6 left-2 w-16 h-16 drop-shadow-[0_10px_20px_rgba(0,229,255,0.4)] animate-[floatDumbbell_6s_ease-in-out_infinite] hover:scale-110 hover:[animation-play-state:paused] transition-transform duration-300 z-20 select-none"
            style={{ transformStyle: 'preserve-3d', perspective: '500px' }}
          >
            <svg viewBox="0 0 60 60" className="w-full h-full">
              <rect x="18" y="27" width="24" height="6" fill="url(#dbMetal)" rx="1" />
              <rect x="12" y="16" width="6" height="28" fill="url(#dbPlates)" rx="2" />
              <rect x="6" y="10" width="6" height="40" fill="url(#dbPlates)" rx="3" />
              <rect x="4" y="20" width="2" height="20" fill="#a0a0b0" rx="0.5" />
              <rect x="42" y="16" width="6" height="28" fill="url(#dbPlates)" rx="2" />
              <rect x="48" y="10" width="6" height="40" fill="url(#dbPlates)" rx="3" />
              <rect x="54" y="20" width="2" height="20" fill="#a0a0b0" rx="0.5" />
              <defs>
                <linearGradient id="dbMetal" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#12121a" />
                </linearGradient>
                <linearGradient id="dbPlates" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1c1c24" />
                  <stop offset="50%" stopColor="#3c3c4a" />
                  <stop offset="100%" stopColor="#0a0a0f" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Element B: Kettlebell - bottom left */}
          <div 
            className="absolute -bottom-8 left-10 w-20 h-20 drop-shadow-[0_15px_25px_rgba(255,87,34,0.35)] animate-[floatKettlebell_5s_ease-in-out_infinite] hover:scale-110 hover:[animation-play-state:paused] transition-transform duration-300 z-20 select-none"
          >
            <svg viewBox="0 0 60 60" className="w-full h-full">
              {/* Handle */}
              <path d="M 20 28 A 12 12 0 0 1 40 28" fill="none" stroke="url(#kbHandle)" strokeWidth="6" strokeLinecap="round" />
              {/* Body */}
              <circle cx="30" cy="38" r="16" fill="url(#kbBody)" />
              {/* Weight Indicator stamp */}
              <text x="30" y="42" textAnchor="middle" fill="#FFFFFF" fontFamily="Oswald" fontSize="8" fontWeight="bold" opacity="0.8">
                24KG
              </text>
              <defs>
                <linearGradient id="kbHandle" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff7d50" />
                  <stop offset="100%" stopColor="#FF5722" />
                </linearGradient>
                <linearGradient id="kbBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF5722" />
                  <stop offset="40%" stopColor="#7d2800" />
                  <stop offset="100%" stopColor="#1a0900" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Element C: Shaker Bottle - middle right */}
          <div 
            className="absolute top-1/3 -right-6 w-14 h-20 drop-shadow-[0_12px_22px_rgba(255,193,7,0.3)] animate-[floatShaker_7s_ease-in-out_infinite] hover:scale-110 hover:[animation-play-state:paused] transition-transform duration-300 z-20 select-none"
          >
            <svg viewBox="0 0 50 70" className="w-full h-full">
              {/* Cap cover loop */}
              <rect x="22" y="4" width="6" height="8" fill="#FFC107" rx="1" />
              {/* Lid */}
              <polygon points="10,22 40,22 36,12 14,12" fill="url(#shakerLid)" />
              {/* Bottle body */}
              <polygon points="12,22 38,22 34,64 16,64" fill="url(#shakerBody)" opacity="0.95" />
              {/* Scale marks */}
              <line x1="16" y1="30" x2="20" y2="30" stroke="rgba(255,193,7,0.4)" strokeWidth="1" />
              <line x1="16" y1="40" x2="22" y2="40" stroke="rgba(255,193,7,0.4)" strokeWidth="1" />
              <line x1="16" y1="50" x2="20" y2="50" stroke="rgba(255,193,7,0.4)" strokeWidth="1" />
              <defs>
                <linearGradient id="shakerLid" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFC107" />
                  <stop offset="100%" stopColor="#9a7100" />
                </linearGradient>
                <linearGradient id="shakerBody" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,193,7,0.25)" />
                  <stop offset="30%" stopColor="rgba(255,193,7,0.05)" />
                  <stop offset="70%" stopColor="rgba(255,193,7,0.15)" />
                  <stop offset="100%" stopColor="rgba(154,113,0,0.55)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

        </div>

      </div>

      <style>{`
        @keyframes floatDumbbell {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(10deg); }
        }
        @keyframes floatKettlebell {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-8deg); }
        }
        @keyframes floatShaker {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(15deg); }
        }
      `}</style>
    </section>
  );
}
