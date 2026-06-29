import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Menu, X, ChevronRight, Shield } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenJoinNow: () => void;
  onOpenVault: () => void;
}

export default function Navbar({ activeSection, onNavigate, cartCount, onOpenCart, onOpenJoinNow, onOpenVault }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const joinBtnRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { label: 'HOME', id: 'home' },
    { label: 'PROGRAMS', id: 'programs' },
    { label: 'TRAINERS', id: 'trainers' },
    { label: 'SCHEDULE', id: 'schedule' },
    { label: 'CHALLENGES', id: 'challenges' },
    { label: 'PRICING', id: 'pricing' },
    { label: 'FAQ', id: 'faq' },
    { label: 'BLOG', id: 'blog' },
    { label: 'CONTACT', id: 'contact' },
  ];

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Magnetic button effect
  useEffect(() => {
    const button = joinBtnRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const distance = Math.sqrt(x * x + y * y);
      if (distance < 60) {
        // Pull button towards cursor within 60px boundary
        button.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px) scale(1.04)`;
        button.style.boxShadow = '0 0 25px rgba(0, 229, 255, 0.5)';
      } else {
        button.style.transform = 'translate(0px, 0px) scale(1)';
        button.style.boxShadow = 'none';
      }
    };

    const handleMouseLeave = () => {
      button.style.transform = 'translate(0px, 0px) scale(1)';
      button.style.boxShadow = 'none';
    };

    window.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleMobileNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full h-[72px] z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
          scrolled
            ? 'bg-void-black/85 backdrop-blur-md border-b border-white/5 shadow-2xl'
            : 'bg-transparent'
        }`}
        id="navbar-command-center"
      >
        {/* Left Side: Brand Logo */}
        <div
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative font-display text-3xl font-normal tracking-[0.1em] text-white">
            APEX
            <span className="text-brand-cyan relative">
              _
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-brand-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </span>
          </div>
          <span className="font-heading text-[10px] tracking-[0.25em] text-neutral-500 mt-2 hidden sm:block">
            EST. 2019
          </span>
        </div>

        {/* Center: Desktop Nav Links (Hidden below 900px) */}
        <div className="hidden min-[900px]:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative font-sans text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer py-2 transition-colors duration-300 ${
                  isActive ? 'text-brand-cyan' : 'text-neutral-400 hover:text-brand-cyan'
                }`}
              >
                {link.label}
                {/* Underline drawing from center */}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-brand-cyan transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                  }`}
                  style={{
                    transformOrigin: 'center'
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Right Side: Join button + Cart + Hamburger */}
        <div className="flex items-center gap-4">
          {/* ACCESS VAULT Button */}
          <button
            onClick={onOpenVault}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-green/30 bg-brand-green/5 text-brand-green text-[9.5px] font-mono font-bold uppercase tracking-widest cursor-pointer hover:bg-brand-green/10 hover:border-brand-green/50 transition-all duration-300"
            id="nav-vault-btn"
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ACCESS VAULT</span>
          </button>

          {/* Shopping Cart Icon with pulsing notification badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full border border-white/5 bg-white/3 hover:bg-brand-cyan/10 hover:border-brand-cyan/20 cursor-pointer transition-all duration-300 group"
            aria-label="Shopping Cart"
            id="nav-cart-btn"
          >
            <ShoppingBag className="w-4 h-4 text-white group-hover:text-brand-cyan transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-pulse shadow-[0_0_8px_rgba(255,87,34,0.6)]">
                {cartCount}
              </span>
            )}
          </button>

          {/* JOIN NOW Magnetic Button (Hidden on Mobile) */}
          <button
            ref={joinBtnRef}
            onClick={onOpenJoinNow}
            className="hidden min-[900px]:block bg-brand-cyan text-void-black font-sans font-bold text-xs uppercase tracking-wider py-3 px-7 rounded-full cursor-pointer hover:bg-[#00c5db] transition-colors duration-300 ease-out z-20"
            id="nav-join-btn"
          >
            JOIN NOW
          </button>

          {/* Hamburger Menu Trigger (Visible below 900px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[900px]:hidden p-2.5 rounded-full border border-white/5 bg-white/3 hover:bg-white/10 cursor-pointer transition-colors"
            aria-label="Toggle Mobile Menu"
            id="nav-mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Navigation Menu Overlay */}
      <div
        className={`fixed inset-0 bg-void-black/95 z-40 flex flex-col justify-between p-8 backdrop-blur-2xl transition-all duration-500 ease-in-out min-[900px]:hidden ${
          mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
        id="mobile-navigation-overlay"
      >
        {/* Animated Cybergrid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />

        {/* Top spacer */}
        <div className="h-16" />

        {/* Navigation links container with staggering effects */}
        <div className="flex flex-col gap-6 relative z-10 my-auto">
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleMobileNavClick(link.id)}
                className={`flex items-center justify-between text-left font-display text-4xl tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  isActive ? 'text-brand-cyan translate-x-4' : 'text-neutral-400 hover:text-white'
                }`}
                style={{
                  transitionDelay: `${idx * 0.05}s`,
                  transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-50px)',
                  opacity: mobileMenuOpen ? 1 : 0
                }}
              >
                <span>{link.label}</span>
                <ChevronRight className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'text-brand-cyan translate-x-0' : 'text-transparent -translate-x-4'}`} />
              </button>
            );
          })}
        </div>

        {/* Footer info in Mobile menu */}
        <div className="flex flex-col gap-4 relative z-10 border-t border-white/5 pt-6">
          <div className="flex justify-between items-center text-xs text-neutral-500">
            <span>FORGE YOUR LEGACY</span>
            <span className="text-brand-cyan font-bold">APEX FITNESS</span>
          </div>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenJoinNow();
            }}
            className="w-full h-14 bg-brand-cyan hover:bg-[#00c5db] text-void-black text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(0,229,255,0.2)]"
          >
            JOIN NOW
          </button>
        </div>
      </div>

      {/* Floating Bottom Bar (Join Now on Mobile / small screens only) */}
      <div className="fixed bottom-0 left-0 w-full h-14 min-[900px]:hidden bg-void-black/80 backdrop-blur-md border-t border-white/5 z-40 flex">
        <button
          onClick={onOpenJoinNow}
          className="w-full h-full bg-brand-cyan text-void-black font-sans font-extrabold text-sm uppercase tracking-[0.15em] hover:bg-[#00c5db] active:scale-95 transition-all flex items-center justify-center cursor-pointer"
          id="mobile-sticky-join-btn"
        >
          JOIN THE LEGION NOW
        </button>
      </div>
    </>
  );
}
