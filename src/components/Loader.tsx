import React, { useState, useEffect, useRef } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [isExploding, setIsExploding] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Skip handler
  const handleSkip = () => {
    setProgress(100);
  };

  // Keyboard skip
  useEffect(() => {
    const handleKeyDown = () => {
      if (showSkip) handleSkip();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSkip]);

  // Progress Counter (takes 2.5s)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkip(true);
    }, 1200);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = Math.floor(Math.random() * 5) + 3;
        return Math.min(prev + step, 100);
      });
    }, 80);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  // Text RGB Glitch effect on random intervals
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 150);
    }, 1600);

    return () => clearInterval(glitchInterval);
  }, []);

  // Trigger Particle Burst & Complete
  useEffect(() => {
    if (progress === 100) {
      setIsExploding(true);
      // Let explosion play for 500ms, then flash white, then trigger onComplete
      const timeout = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  // Canvas Particle Burst
  useEffect(() => {
    if (!isExploding || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
    }

    const particles: Particle[] = [];
    const colors = ['#00E5FF', '#FF5722', '#FFC107', '#00E676', '#FFFFFF'];

    // Generate particles in a circle outward
    for (let i = 0; i < 150; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 4;
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
      });
    }

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.alpha -= p.decay;

        if (p.alpha > 0) {
          active = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      if (active) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [isExploding]);

  // SVG parameters for Progress Ring
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`fixed inset-0 bg-black z-9999 flex flex-col items-center justify-center transition-opacity duration-500 overflow-hidden ${isExploding ? 'animate-pulse' : ''}`}>
      {/* Background Matrix/Grid lines for deep space vibe */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Light glow from center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-cyan/5 blur-[80px] pointer-events-none" />

      {/* Particle Canvas */}
      {isExploding && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10 pointer-events-none" />
      )}

      {/* Screen White Flash at 100% */}
      {progress === 100 && (
        <div className="absolute inset-0 bg-white z-50 animate-[fadeOut_0.5s_ease-out_forwards] pointer-events-none" />
      )}

      {/* Main Container */}
      <div className={`relative z-20 flex flex-col items-center justify-center transition-transform duration-500 ${isExploding ? 'scale-150 opacity-0' : 'scale-100'}`}>
        
        {/* Animated Progress Ring & Metallic Dumbbell */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          
          {/* Progress Ring SVG */}
          <svg className="absolute w-full h-full rotate-270" viewBox="0 0 200 200">
            <defs>
              <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Background Circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              className="stroke-neutral-900 fill-none"
              strokeWidth="4"
            />
            {/* Active Circle with Cyan Glow */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              className="stroke-brand-cyan fill-none transition-all duration-100 ease-out"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              filter="url(#cyanGlow)"
            />
          </svg>

          {/* 3D Metallic Dumbbell representation rotating via CSS 3D */}
          <div className="absolute flex items-center justify-center animate-[spin_4s_linear_infinite]" style={{ transformStyle: 'preserve-3d', perspective: '500px' }}>
            <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">
              {/* Shaded metallic grip handle */}
              <rect x="30" y="47" width="40" height="6" rx="2" fill="url(#metalGrip)" />
              {/* Left Plates */}
              <rect x="22" y="30" width="8" height="40" rx="3" fill="url(#metalPlate)" />
              <rect x="14" y="24" width="8" height="52" rx="4" fill="url(#metalPlate)" />
              <rect x="10" y="38" width="4" height="24" rx="1" fill="url(#metalEnd)" />
              {/* Right Plates */}
              <rect x="70" y="30" width="8" height="40" rx="3" fill="url(#metalPlate)" />
              <rect x="78" y="24" width="8" height="52" rx="4" fill="url(#metalPlate)" />
              <rect x="86" y="38" width="4" height="24" rx="1" fill="url(#metalEnd)" />
              {/* Ring Highlights */}
              <line x1="38" y1="47" x2="38" y2="53" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
              <line x1="46" y1="47" x2="46" y2="53" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
              <line x1="54" y1="47" x2="54" y2="53" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
              <line x1="62" y1="47" x2="62" y2="53" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />

              <defs>
                <linearGradient id="metalGrip" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="40%" stopColor="#808090" />
                  <stop offset="70%" stopColor="#40404a" />
                  <stop offset="100%" stopColor="#202025" />
                </linearGradient>
                <linearGradient id="metalPlate" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1E2028" />
                  <stop offset="30%" stopColor="#3C3F4D" />
                  <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.4" />
                  <stop offset="70%" stopColor="#5B6075" />
                  <stop offset="100%" stopColor="#101115" />
                </linearGradient>
                <linearGradient id="metalEnd" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#808090" />
                  <stop offset="50%" stopColor="#D0E0FF" />
                  <stop offset="100%" stopColor="#202025" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Core monospaced loading counter inside ring */}
          <div className="absolute font-oswald text-4xl font-bold tracking-tight text-white mt-1">
            {progress}<span className="text-brand-cyan text-xl">%</span>
          </div>
        </div>

        {/* Loading Text with RGB Glitch effect */}
        <div className="mt-8 flex flex-col items-center">
          <div className="relative">
            <span className={`font-heading text-xs uppercase tracking-[0.25em] text-neutral-400 ${isGlitching ? 'text-red-500 translate-x-[2px]' : ''}`}>
              INITIALIZING YOUR EXPERIENCE
            </span>
            {isGlitching && (
              <span className="absolute left-0 top-0 font-heading text-xs uppercase tracking-[0.25em] text-brand-cyan -translate-x-[2px] opacity-75">
                INITIALIZING YOUR EXPERIENCE
              </span>
            )}
          </div>
          
          <div className="h-1.5 w-48 bg-neutral-900 rounded-full mt-4 overflow-hidden relative">
            <div 
              className="absolute left-0 top-0 h-full bg-brand-cyan shadow-[0_0_10px_#00E5FF] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Dynamic pulsing EKG Heartbeat line at bottom */}
      <div className="absolute bottom-16 w-full max-w-sm px-6 flex flex-col items-center">
        <svg className="w-full h-12 text-brand-cyan" viewBox="0 0 200 40">
          <path
            d="M 0 20 L 50 20 L 55 20 L 60 10 L 65 30 L 70 5 L 75 35 L 80 20 L 85 20 L 130 20 L 135 20 L 140 10 L 145 30 L 150 5 L 155 35 L 160 20 L 200 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="stroke-brand-cyan"
            style={{
              strokeDasharray: 600,
              strokeDashoffset: 0,
              animation: 'ekg-pulse 3s linear infinite',
              filter: 'drop-shadow(0 0 3px #00E5FF)'
            }}
          />
        </svg>
      </div>

      {/* Interactive Skip Button */}
      {showSkip && (
        <button
          onClick={handleSkip}
          className="absolute bottom-6 font-heading text-[10px] uppercase tracking-[0.2em] text-neutral-500 hover:text-brand-cyan cursor-pointer transition-colors"
          id="skip-loader-btn"
        >
          [ Click / Press any key to skip ]
        </button>
      )}

      {/* Inline styles for custom SVG EKG animation */}
      <style>{`
        @keyframes ekg-pulse {
          0% { stroke-dashoffset: 600; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
