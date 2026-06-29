import React, { useState } from 'react';
import { Instagram, Youtube, ArrowRight, CheckCircle, Flame } from 'lucide-react';

const TiktokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="relative bg-void-black border-t border-white/5 py-16 md:py-24 overflow-hidden select-none">
      
      {/* Decorative vector overlays */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left relative z-10">
        
        {/* Column 1: Brand & Nickname (Col Span 4) */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-brand-cyan text-void-black flex items-center justify-center font-display text-xl font-black">
              A
            </div>
            <span className="font-display text-2xl tracking-wider text-white font-bold uppercase">
              APEX FITNESS
            </span>
          </div>
          
          <p className="font-sans text-xs md:text-sm text-neutral-500 leading-relaxed max-w-sm">
            APEX is the architectural crucible where premium diagnostics, world-champion expertise, and advanced physical parameters forge human peak achievements.
          </p>

          {/* Social Icons row with modern interactive glow effects */}
          <div className="flex items-center gap-4">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 rounded-lg border border-white/5 bg-midnight text-neutral-400 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#E1306C] hover:text-[#E1306C] hover:shadow-[0_0_20px_rgba(225,48,108,0.5)] hover:bg-[#E1306C]/5"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://tiktok.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 rounded-lg border border-white/5 bg-midnight text-neutral-400 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#00F2EA] hover:text-[#00F2EA] hover:shadow-[0_0_20px_rgba(0,242,234,0.5)] hover:bg-[#00F2EA]/5"
              aria-label="TikTok Profile"
            >
              <TiktokIcon className="w-4 h-4" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 rounded-lg border border-white/5 bg-midnight text-neutral-400 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#FF0000] hover:text-[#FF0000] hover:shadow-[0_0_20px_rgba(255,0,0,0.5)] hover:bg-[#FF0000]/5"
              aria-label="YouTube Channel"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Map (Col Span 3) */}
        <div className="md:col-span-3 space-y-4">
          <span className="font-heading text-[10px] tracking-[0.25em] text-white font-extrabold uppercase">
            TACTICAL NAVIGATION
          </span>
          <div className="flex flex-col gap-3 text-xs font-semibold text-neutral-500">
            <a href="#about" className="hover:text-brand-cyan transition-colors self-start">THE ORIGIN (ABOUT)</a>
            <a href="#programs" className="hover:text-brand-cyan transition-colors self-start">THE ARSENAL (PROGRAMS)</a>
            <a href="#equipment" className="hover:text-brand-cyan transition-colors self-start">THE LAB (EQUIPMENT)</a>
            <a href="#trainers" className="hover:text-brand-cyan transition-colors self-start">THE ARCHITECTS (TRAINERS)</a>
            <a href="#schedule" className="hover:text-brand-cyan transition-colors self-start">THE GRID (TIMETABLE)</a>
            <a href="#pricing" className="hover:text-brand-cyan transition-colors self-start">PRICING TABLES</a>
          </div>
        </div>

        {/* Column 3: Newsletter Sign Up (Col Span 5) */}
        <div className="md:col-span-5 space-y-4">
          <span className="font-heading text-[10px] tracking-[0.25em] text-white font-extrabold uppercase flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-brand-cyan" />
            INTEL SUBSCRIPTION
          </span>
          <p className="font-sans text-xs text-neutral-500 leading-relaxed">
            Register your coordinates below to receive elite nutritional blueprints, progressive strength charts, and exclusive workshop bookings.
          </p>

          <form onSubmit={handleSubscribe} className="relative flex items-center">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR@SECURE_EMAIL.COM"
              className="w-full h-12 bg-white/3 border border-white/10 rounded-xl px-4 pr-12 text-xs font-bold text-white tracking-widest focus:outline-none focus:border-brand-gold transition-all uppercase placeholder-neutral-600"
            />
            
            {/* Submit button inside input */}
            <button
              type="submit"
              className="absolute right-1.5 w-9 h-9 rounded-lg bg-brand-gold hover:bg-[#e0a800] text-void-black flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {submitted && (
            <div className="flex items-center gap-1.5 text-brand-green font-bold text-[10px] tracking-wider uppercase animate-pulse">
              <CheckCircle className="w-3.5 h-3.5" />
              INTELLIGENCE SECURED. CODENAME LOGGED
            </div>
          )}
        </div>

      </div>

      {/* Bottom Copyright and Legal disclaimer bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 md:mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-neutral-600 font-medium">
        
        <div className="flex items-center gap-1">
          <span>© 2026 APEX FITNESS. ALL HUMAN RIGHTS RESERVED.</span>
          <span>•</span>
          <span className="text-neutral-500">FORGED WITH MAXIMUM PRECISION.</span>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
          <a href="#" className="hover:text-brand-gold transition-colors">PRIVACY CODE</a>
          <a href="#" className="hover:text-brand-gold transition-colors">TERMS OF SERVICE</a>
          <a href="#" className="hover:text-brand-gold transition-colors">LIABILITY WAIVER</a>
          <a href="#" className="hover:text-brand-gold transition-colors">SECURITY ENCRYPTION</a>
        </div>

      </div>

    </footer>
  );
}
