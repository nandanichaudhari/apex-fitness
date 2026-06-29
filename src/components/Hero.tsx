import React, { useState, useEffect } from 'react';
import { Play, ArrowRight, MousePointerClick, Calendar } from 'lucide-react';

interface HeroProps {
  onStartJourney: () => void;
  onViewSchedule: () => void;
}

export default function Hero({ onStartJourney, onViewSchedule }: HeroProps) {
  const [activeMembers, setActiveMembers] = useState(1247);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Simulate real-time fluctuating active members
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMembers((prev) => {
        const flux = Math.floor(Math.random() * 11) - 5; // -5 to +5
        return Math.max(1210, Math.min(prev + flux, 1290));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Parallax background reaction to mouse movement (Desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth > 1024) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 10px shift
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        setMousePos({ x, y });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Split headline text helper for letter stagger animation
  const word1 = "FORGE YOUR".split("");

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[650px] flex items-center justify-center overflow-hidden bg-void-black select-none"
    >
      {/* LAYER 1: Cinematic Ambient Gym Image with slow Ken Burns + Mouse Parallax */}
      <div 
        className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out scale-105 pointer-events-none"
        style={{
          transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) scale(1.08)`,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920"
          alt="Cinematic Gym background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-[0.3] contrast-[1.15]"
        />
      </div>

      {/* LAYER 2: Advanced Radial Vignette + Bottom Linear Shadow Fade */}
      <div className="absolute inset-0 vignette-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-void-black/30 via-void-black/60 to-void-black pointer-events-none" />

      {/* LAYER 3: Interactive Moving Volumetric Light Beams */}
      <div 
        className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] light-ray opacity-20 pointer-events-none"
        style={{
          transform: `rotate(${-15 + mousePos.x * 0.1}deg) translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          transition: 'transform 1s cubic-bezier(0.1, 0.8, 0.3, 1)'
        }}
      />

      {/* LAYER 4: Digital cyber-grid grid matrix */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.006)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.006)_1px,transparent_1px)] bg-[size:50px_50px] opacity-60 pointer-events-none" />

      {/* CONTENT HERO CONTAINER */}
      <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center justify-center text-center">
        
        {/* Eyebrow Badge */}
        <div 
          className="flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 animate-[fadeInUp_0.8s_ease-out_forwards]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping" />
          <span className="font-heading text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-brand-cyan">
            EST. 2019 • PREMIUM FITNESS STUDIO
          </span>
        </div>

        {/* Title Headline Line 1: Stagger letter elements */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-[110px] font-normal leading-none tracking-[0.1em] text-white select-none text-glow-cyan">
          {word1.map((char, index) => (
            <span
              key={index}
              className="inline-block animate-[heroLetterReveal_0.8s_cubic-bezier(0.19,1,0.22,1)_both]"
              style={{
                animationDelay: `${0.1 + index * 0.04}s`,
                marginRight: char === " " ? "0.3em" : "0.02em"
              }}
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Title Headline Line 2: Fluid color-cycling gradient word with floating oscillation */}
        <div className="relative mt-2 mb-6">
          <h2 
            className="font-display text-7xl md:text-9xl lg:text-[140px] leading-none tracking-[0.15em] font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-orange to-brand-gold bg-[size:200%_auto] animate-[gradientShift_8s_linear_infinite,floatOscillation_4s_ease-in-out_infinite]"
            style={{
              textShadow: '0 0 45px rgba(0, 229, 255, 0.2)'
            }}
          >
            LEGEND
          </h2>
        </div>

        {/* Subheadline Word-by-word reveal container */}
        <p className="font-sans text-sm md:text-lg text-neutral-400 font-normal leading-relaxed max-w-[580px] mb-12 animate-[fadeInUp_1s_ease-out_1s_both]">
          Where <span className="text-white font-medium">iron meets discipline</span>. Where sweat becomes glory. Your absolute physical reconstruction starts with a single rep.
        </p>

        {/* CTA Button Grid Group */}
        <div className="flex flex-col sm:flex-row items-center gap-6 animate-[fadeInUp_1s_ease-out_1.3s_both]">
          
          {/* Primary CTA button */}
          <button
            onClick={onStartJourney}
            className="group relative h-14 px-8 rounded-full bg-brand-cyan text-void-black font-sans font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 overflow-hidden hover:scale-105 hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] cursor-pointer transition-all duration-300"
            id="hero-start-journey-btn"
          >
            {/* Specular sheen flash effect */}
            <span className="absolute inset-0 w-full h-full bg-white/20 -skew-x-12 translate-x-[-100%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out" />
            
            <span>START YOUR JOURNEY</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>

          {/* Secondary Watch Our Story button */}
          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="group h-14 px-8 rounded-full bg-transparent border border-white/20 hover:border-brand-cyan/40 hover:bg-brand-cyan/5 text-white font-sans font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-3 cursor-pointer transition-all duration-300"
            id="hero-watch-story-btn"
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute w-7 h-7 rounded-full border border-white/20 animate-ping opacity-45" />
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-cyan/10 transition-colors">
                <Play className="w-3.5 h-3.5 text-white fill-white group-hover:text-brand-cyan group-hover:fill-brand-cyan transition-colors ml-0.5" />
              </div>
            </div>
            <span>WATCH OUR STORY</span>
          </button>

          {/* Ghost: View Schedule button */}
          <button
            onClick={onViewSchedule}
            className="group relative text-neutral-400 hover:text-brand-cyan font-sans font-bold text-xs uppercase tracking-[0.15em] py-2 cursor-pointer transition-colors"
            id="hero-view-schedule-link"
          >
            VIEW SCHEDULE
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-cyan group-hover:w-full transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Floating Active Live counter (Absolute bottom-right) */}
      <div className="absolute bottom-20 md:bottom-10 right-6 md:right-12 z-20 flex items-center gap-3 bg-midnight/80 backdrop-blur-md px-5 py-3 rounded-xl border border-white/5 shadow-2xl">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green"></span>
        </span>
        <div className="text-left font-sans select-none">
          <div className="font-oswald text-lg font-bold text-white tracking-wider leading-none">
            {activeMembers.toLocaleString()}
          </div>
          <div className="text-[9px] text-neutral-500 uppercase tracking-widest leading-none mt-1">
            MEMBERS IN ARENA NOW
          </div>
        </div>
      </div>

      {/* Scroll to Explore Indicator (Absolute bottom-center) */}
      <div 
        onClick={onViewSchedule}
        className="absolute bottom-18 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
      >
        <span className="font-heading text-[8px] uppercase tracking-[0.3em] text-neutral-500">
          SCROLL TO EXPLORE
        </span>
        <div className="w-5 h-8 border border-neutral-700 rounded-full flex justify-center p-1.5">
          <div className="w-1 h-2 bg-brand-cyan rounded-full animate-[scrollIndicator_1.8s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Cinematic Story Overlay Video Modal */}
      {isVideoModalOpen && (
        <div 
          className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-4 backdrop-blur-2xl animate-[fadeIn_0.3s_ease-out_forwards]"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-4xl h-0 pb-[56.25%] bg-midnight rounded-2xl border border-white/10 shadow-2xl overflow-hidden scale-95 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/60 hover:bg-brand-cyan/20 border border-white/10 hover:border-brand-cyan/30 text-white hover:text-brand-cyan transition-all cursor-pointer rotate-0 hover:rotate-90 duration-300"
              aria-label="Close Video Modal"
            >
              <XIcon />
            </button>

            {/* Simulated cinematic athletic trailer loading inside iframe */}
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/U8D_B5_Oshc?autoplay=1&mute=1&controls=0&loop=1&playlist=U8D_B5_Oshc"
              title="APEX Fitness Cinematic Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Cinematic Animation Keyframes (CSS embedded directly) */}
      <style>{`
        @keyframes heroLetterReveal {
          0% {
            opacity: 0;
            transform: translateY(40px) skewY(5deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) skewY(0deg);
          }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatOscillation {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes scrollIndicator {
          0% { transform: translateY(0px); opacity: 1; }
          50% { transform: translateY(6px); opacity: 0.3; }
          100% { transform: translateY(0px); opacity: 1; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}

// Small custom helper icon to prevent unnecessary lucide importing inside this file
function XIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
