import React, { useState, useRef } from 'react';
import { programs } from '../data';
import { Program } from '../types';
import { Clock, User, Users, Compass, AlertTriangle, CheckCircle } from 'lucide-react';

interface ProgramsProps {
  onBookClass: (program: Program) => void;
}

export default function Programs({ onBookClass }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 3D Card tilt effect values per card index
  const [tilts, setTilts] = useState<{ [key: number]: string }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position inside element
    const y = e.clientY - rect.top;  // y position inside element
    
    // Normalize coordinates to ranges -1 to 1
    const xNorm = (x / rect.width - 0.5) * 2;
    const yNorm = (y / rect.height - 0.5) * 2;

    // Calculate rotation angles (cap at 6 degrees)
    const rotateX = -yNorm * 6;
    const rotateY = xNorm * 6;

    setTilts((prev) => ({
      ...prev,
      [index]: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
    }));
  };

  const handleMouseLeave = (index: number) => {
    setTilts((prev) => ({
      ...prev,
      [index]: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
    }));
  };

  const handleBookClick = (program: Program) => {
    onBookClass(program);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedProgram(null);
    }, 2000);
  };

  return (
    <section
      id="programs"
      className="relative w-full py-24 md:py-32 bg-midnight"
    >
      {/* Background neon blurs */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-brand-orange/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            CHOOSE YOUR PATH
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            EXPLORE THE ARSENAL
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Specialized tactical programs engineered for every strength parameter, cardiac threshold, and recovery goal.
          </p>
        </div>

        {/* 8 Class Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => {
            const tiltStyle = tilts[index] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';

            return (
              <div
                key={program.id}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => handleMouseLeave(index)}
                onClick={() => setSelectedProgram(program)}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden glass-panel cursor-pointer shadow-xl transition-all duration-300 ease-out flex flex-col justify-end group select-none border border-white/5 hover:border-brand-cyan/30"
                style={{
                  transform: tiltStyle,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Background Image Layer */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                  <img
                    src={program.image}
                    alt={program.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.45] group-hover:brightness-[0.6]"
                  />
                </div>

                {/* Glass Linear Shading Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/40 to-transparent z-10 pointer-events-none" />

                {/* Content Box (Z-indexed) */}
                <div className="relative z-20 p-6 flex flex-col h-full justify-end" style={{ transform: 'translateZ(30px)' }}>
                  
                  {/* Category Pill */}
                  <div className="self-start px-3 py-1 mb-4 rounded-full bg-brand-cyan/15 border border-brand-cyan/30">
                    <span className="font-heading text-[9px] uppercase tracking-widest text-brand-cyan font-bold">
                      {program.category}
                    </span>
                  </div>

                  {/* Program Name */}
                  <h3 className="font-display text-2xl md:text-3xl text-white tracking-wide uppercase leading-none group-hover:text-brand-cyan transition-colors">
                    {program.name}
                  </h3>

                  {/* Summary Text (Hidden on small / slide down) */}
                  <p className="font-sans text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed opacity-85 group-hover:opacity-100 transition-opacity">
                    {program.description}
                  </p>

                  {/* Duration + Intensity indicators */}
                  <div className="flex items-center justify-between mt-4 border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1.5 text-neutral-400">
                      <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                      <span className="font-oswald text-xs font-semibold tracking-wider">
                        {program.duration} MIN
                      </span>
                    </div>

                    {/* Intensity dots indicator */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${
                            dot <= program.intensity ? 'bg-brand-cyan' : 'bg-neutral-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Slide-Up View Details button indicator */}
                  <div className="h-0 group-hover:h-8 opacity-0 group-hover:opacity-100 mt-0 group-hover:mt-4 overflow-hidden transition-all duration-300 flex items-center justify-center">
                    <span className="font-heading text-[10px] tracking-widest text-brand-cyan font-bold uppercase flex items-center gap-1.5">
                      VIEW DETAILS • BOOK NOW
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DETAILED GLASS MODAL SCREEN */}
      {selectedProgram && (
        <div
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 md:p-6 backdrop-blur-md animate-[fadeIn_0.25s_ease-out_forwards]"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-midnight/95 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[90vh] md:max-h-none select-none scale-95 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.2)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header (Mobile top, Desktop left) */}
            <div className="md:col-span-5 relative h-48 md:h-full min-h-[180px]">
              <img
                src={selectedProgram.image}
                alt={selectedProgram.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-void-black/80 to-transparent pointer-events-none" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 flex flex-col items-start gap-1">
                <span className="px-3 py-1 rounded-full bg-brand-cyan text-void-black font-heading text-[9px] font-extrabold tracking-widest uppercase">
                  {selectedProgram.category}
                </span>
              </div>
            </div>

            {/* Modal Body Info (Col span 7) */}
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 z-50 p-2 text-neutral-400 hover:text-brand-cyan border border-white/5 hover:border-brand-cyan/20 rounded-full cursor-pointer transition-colors"
                aria-label="Close details modal"
              >
                <XIcon />
              </button>

              <div>
                <h3 className="font-display text-3xl md:text-4xl text-white tracking-wide uppercase">
                  {selectedProgram.name}
                </h3>
                
                <div className="flex flex-wrap items-center gap-4 mt-3 mb-6 border-b border-white/5 pb-4 text-xs text-neutral-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>{selectedProgram.duration} mins</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Intensity {selectedProgram.intensity}/5</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-brand-green" />
                    <span>{selectedProgram.spotsLeft} slots left</span>
                  </div>
                </div>

                <p className="font-sans text-sm text-neutral-300 leading-relaxed">
                  {selectedProgram.fullDescription}
                </p>

                {/* Trainer Grid Assignment info */}
                <div className="mt-6 flex items-center gap-4 bg-void-black/60 p-4 rounded-xl border border-white/5">
                  <img
                    src={selectedProgram.trainerPhoto}
                    alt={selectedProgram.trainerName}
                    className="w-10 h-10 rounded-full object-cover border border-brand-cyan"
                  />
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-widest">
                      ACCREDITED ARCHITECT
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {selectedProgram.trainerName}
                    </div>
                  </div>
                </div>

                {/* Schedule Days */}
                <div className="mt-4 text-xs text-neutral-400">
                  <strong className="text-white font-medium">RECURRING TIME SLOTS:</strong>
                  <div className="bg-white/3 py-2 px-3 rounded-lg mt-1 border border-white/5 font-semibold text-brand-cyan">
                    {selectedProgram.scheduleTime}
                  </div>
                </div>
              </div>

              {/* Modal Booking CTA */}
              <div className="mt-8">
                {bookingSuccess ? (
                  <div className="w-full h-12 bg-brand-green/20 border border-brand-green text-brand-green rounded-full flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider">
                    <CheckCircle className="w-4 h-4" />
                    RESERVATION SUCCESSFUL! ADDED TO CALENDAR
                  </div>
                ) : (
                  <button
                    onClick={() => handleBookClick(selectedProgram)}
                    className="w-full h-12 bg-brand-cyan hover:bg-[#00c5db] text-void-black font-sans font-bold text-xs uppercase tracking-[0.15em] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-[0_4px_20px_rgba(0,229,255,0.25)]"
                    id="modal-book-class-btn"
                  >
                    BOOK THIS CLASS NOW
                  </button>
                )}
                
                <div className="flex items-center gap-1.5 mt-3 text-[10px] text-neutral-500 justify-center">
                  <AlertTriangle className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Cancellations must be filed at least 12 hours prior to start.</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Include common keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}

// Small custom helper icon
function XIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
