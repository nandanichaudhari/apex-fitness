import React, { useState, useEffect, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if touch device
    const checkDevice = () => {
      const touch = window.matchMedia('(max-width: 1024px)').matches || 
                    ('ontouchstart' in window) || 
                    (navigator.maxTouchPoints > 0);
      setIsMobile(touch);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Track click state
    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      
      // Add ripple
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY
      };
      setRipples((prev) => [...prev, newRipple].slice(-5)); // Keep last 5 ripples max
    };

    const handleMouseUp = () => {
      setIsClicked(false);
    };

    // Listeners for hover elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = target.tagName === 'A' || 
                            target.tagName === 'BUTTON' || 
                            target.closest('a') || 
                            target.closest('button') || 
                            target.classList.contains('interactive-hover') ||
                            target.getAttribute('role') === 'button';
                            
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile]);

  // Clean up ripples after animation finishes
  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = setTimeout(() => {
      setRipples((prev) => prev.slice(1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [ripples]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]">
      {/* Click Ripples */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute rounded-full border border-brand-cyan/80 pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            left: ripple.x,
            top: ripple.y,
            animation: 'cursor-ripple-anim 0.8s cubic-bezier(0.1, 0.8, 0.3, 1) forwards',
          }}
        />
      ))}

      {/* Outer Glow Ring */}
      <div
        ref={cursorRef}
        className="absolute rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
        style={{
          left: position.x,
          top: position.y,
          width: isHovered ? '40px' : '24px',
          height: isHovered ? '40px' : '24px',
          border: isHovered ? '1px solid #00E5FF' : '1px solid rgba(255, 255, 255, 0.25)',
          backgroundColor: isClicked ? 'rgba(0, 229, 255, 0.15)' : 'transparent',
          boxShadow: isHovered ? '0 0 12px rgba(0, 229, 255, 0.3)' : 'none',
        }}
      />

      {/* Inner Dot */}
      <div
        className="absolute w-2 h-2 rounded-full bg-brand-cyan pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${isClicked ? 0.75 : isHovered ? 1.5 : 1})`,
          transition: 'transform 0.1s ease-out'
        }}
      />

      <style>{`
        @keyframes cursor-ripple-anim {
          0% {
            width: 0px;
            height: 0px;
            opacity: 1;
            border-width: 3px;
          }
          100% {
            width: 80px;
            height: 80px;
            opacity: 0;
            border-width: 1px;
          }
        }
      `}</style>
    </div>
  );
}
