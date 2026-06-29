import React, { useState, useRef, useEffect } from 'react';
import { transformations } from '../data';
import { Transformation } from '../types';
import { Sparkles, Calendar, Heart, ShieldAlert, ChevronRight, X } from 'lucide-react';

export default function TransformationGallery() {
  const [selectedId, setSelectedId] = useState<string>('All');
  const [selectedStory, setSelectedStory] = useState<Transformation | null>(null);
  
  // Slider Positions per transformation card (stored as percentage 0-100)
  const [sliders, setSliders] = useState<{ [key: string]: number }>({
    t1: 50,
    t2: 50
  });

  const activeSliderCard = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const filters = ['All', 'Weight Loss', 'Muscle Gain', 'Overall Health'];

  // Dragger state mechanics
  const handleSliderMove = (id: string, clientX: number) => {
    const card = activeSliderCard.current[id];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const xOffset = clientX - rect.left;
    const percentage = Math.max(0, Math.min((xOffset / rect.width) * 100, 100));
    
    setSliders(prev => ({
      ...prev,
      [id]: percentage
    }));
  };

  const handleTouchMove = (id: string, e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      handleSliderMove(id, e.touches[0].clientX);
    }
  };

  const handleMouseMove = (id: string, e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left mouse button is down (dragging)
      handleSliderMove(id, e.clientX);
    }
  };

  // Filter items
  const filtered = selectedId === 'All'
    ? transformations
    : transformations.filter(t => t.program.toLowerCase().includes(selectedId.toLowerCase()) || selectedId === 'Weight Loss' && t.stat.toLowerCase().includes('lost'));

  return (
    <section
      id="transformations"
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden"
    >
      {/* Visual backlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            PROOF OF POWER
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            REAL MEMBERS. REAL TRANSFORMATION.
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Drag the interactive slider dividers to see absolute physical reconstructions carved inside our facility.
          </p>
        </div>

        {/* Filter categories tabs row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 select-none">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setSelectedId(filter)}
              className={`px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest border cursor-pointer transition-all ${
                selectedId === filter
                  ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan'
                  : 'border-white/5 bg-midnight text-neutral-500 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Two-Column Draggable Before/After Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch select-none text-left">
          {filtered.map((item) => {
            const sliderPos = sliders[item.id] !== undefined ? sliders[item.id] : 50;

            return (
              <div 
                key={item.id} 
                className="flex flex-col justify-between bg-midnight/30 border border-white/5 rounded-2xl p-6 hover:border-brand-cyan/10 transition-all group"
              >
                {/* BEFORE / AFTER DRAGGABLE CONTAINER */}
                <div
                  ref={el => activeSliderCard.current[item.id] = el}
                  onMouseMove={(e) => handleMouseMove(item.id, e)}
                  onTouchMove={(e) => handleTouchMove(item.id, e)}
                  onMouseDown={(e) => handleSliderMove(item.id, e.clientX)}
                  className="relative aspect-[16/10] w-full rounded-xl overflow-hidden cursor-ew-resize select-none shadow-2xl border border-white/5"
                >
                  
                  {/* BEFORE image layer (always in background) */}
                  <img
                    src={item.beforeImage}
                    alt={`${item.name} Before`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-50"
                  />
                  <span className="absolute top-4 left-4 bg-void-black/80 border border-white/10 px-3 py-1 rounded text-[9px] font-heading font-extrabold text-neutral-400 tracking-widest z-10">
                    BEFORE ADAPTATION
                  </span>

                  {/* AFTER image overlay (clipped with width percentage) */}
                  <div
                    className="absolute inset-y-0 left-0 h-full overflow-hidden pointer-events-none transition-all duration-75"
                    style={{ width: `${sliderPos}%` }}
                  >
                    {/* Width of image must match parent container to avoid skew compression */}
                    <div className="absolute inset-0 w-[100vw] h-full" style={{ width: activeSliderCard.current[item.id]?.clientWidth || 500 }}>
                      <img
                        src={item.afterImage}
                        alt={`${item.name} After`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-y-0 left-0 h-full object-cover pointer-events-none"
                        style={{ width: activeSliderCard.current[item.id]?.clientWidth || 500 }}
                      />
                    </div>
                  </div>
                  <span className="absolute top-4 right-4 bg-brand-cyan text-void-black px-3 py-1 rounded text-[9px] font-heading font-extrabold tracking-widest z-10">
                    CURRENT LEGEND
                  </span>

                  {/* DRAG HANDLE VERTICAL BAR */}
                  <div
                    className="absolute inset-y-0 w-0.5 bg-white pointer-events-none shadow-2xl transition-all duration-75 z-20"
                    style={{ left: `${sliderPos}%` }}
                  >
                    {/* Handle circle */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-void-black border-2 border-brand-cyan flex items-center justify-center shadow-2xl">
                      <div className="flex gap-0.5 text-brand-cyan">
                        <span className="w-1 h-3 bg-brand-cyan/40 rounded-full" />
                        <span className="w-1 h-3 bg-brand-cyan rounded-full" />
                        <span className="w-1 h-3 bg-brand-cyan/40 rounded-full" />
                      </div>
                    </div>
                  </div>

                </div>

                {/* BIOMETRICS SUMMARY OVERLAY */}
                <div className="mt-6 flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-white tracking-wider uppercase leading-none">
                      {item.name}
                    </h3>
                    <div className="font-heading text-[10px] tracking-widest text-brand-cyan font-bold uppercase mt-1">
                      {item.program} • AGE {item.age}
                    </div>
                  </div>
                  
                  {/* Performance stats flag */}
                  <div className="text-right shrink-0">
                    <span className="font-oswald text-xl font-bold text-brand-green tracking-wide block leading-none">
                      {item.stat}
                    </span>
                    <span className="text-[9px] text-neutral-500 uppercase tracking-widest leading-none mt-1 block">
                      {item.statLabel}
                    </span>
                  </div>
                </div>

                {/* Client brief quote summary */}
                <p className="font-sans text-xs md:text-sm text-neutral-400 italic leading-relaxed mt-4 border-l border-white/5 pl-4 mb-6">
                  {item.quote}
                </p>

                {/* View Full diary story link */}
                <button
                  onClick={() => setSelectedStory(item)}
                  className="w-full h-11 border border-white/5 bg-white/3 hover:bg-brand-cyan/15 hover:border-brand-cyan/30 text-white hover:text-brand-cyan text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  id={`story-${item.id}-view-btn`}
                >
                  <Sparkles className="w-4 h-4 text-brand-cyan" />
                  READ BIOMETRIC JOURNAL
                </button>

              </div>
            );
          })}
        </div>
      </div>

      {/* BIOMETRIC JOURNAL STORY MODAL */}
      {selectedStory && (
        <div
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 backdrop-blur-md animate-[fadeIn_0.25s_ease-out_forwards]"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="relative w-full max-w-xl bg-midnight border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden shadow-2xl flex flex-col justify-between scale-95 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.2)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 z-50 p-2 text-neutral-400 hover:text-brand-cyan border border-white/5 hover:border-brand-cyan/20 rounded-full cursor-pointer transition-colors"
              aria-label="Close story modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-brand-gold animate-spin-slow" />
                <span className="font-heading text-[9px] tracking-widest text-neutral-400 font-extrabold uppercase">
                  CONFIDENTIAL MEMBER JOURNAL
                </span>
              </div>

              <h3 className="font-display text-3xl text-white tracking-wide uppercase leading-tight">
                {selectedStory.name}
              </h3>
              <div className="text-xs text-brand-cyan uppercase tracking-widest font-bold font-heading mb-6 border-b border-white/5 pb-3">
                PROGRAM: {selectedStory.program} • STAGE: MAINTENANCE
              </div>

              {/* TIMELINE PROGRESS LOG DIARY */}
              <div className="space-y-6 relative border-l border-white/5 pl-5 ml-2.5">
                
                {/* Milestone 1: Baseline */}
                <div className="relative">
                  <span className="absolute -left-[27px] top-1.5 w-3 h-3 bg-brand-orange rounded-full border-2 border-midnight" />
                  <div className="font-heading text-[10px] text-brand-orange font-bold uppercase tracking-wider">
                    STAGE 0: ADAPTATION BASELINE
                  </div>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed mt-1">
                    {selectedStory.storyTimeline.start}
                  </p>
                </div>

                {/* Milestone 2: Mid point */}
                <div className="relative">
                  <span className="absolute -left-[27px] top-1.5 w-3 h-3 bg-brand-gold rounded-full border-2 border-midnight" />
                  <div className="font-heading text-[10px] text-brand-gold font-bold uppercase tracking-wider">
                    STAGE 2: METABOLIC MILESTONE
                  </div>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed mt-1">
                    {selectedStory.storyTimeline.milestone}
                  </p>
                </div>

                {/* Milestone 3: Current */}
                <div className="relative">
                  <span className="absolute -left-[27px] top-1.5 w-3 h-3 bg-brand-green rounded-full border-2 border-midnight" />
                  <div className="font-heading text-[10px] text-brand-green font-bold uppercase tracking-wider">
                    STAGE 4: ATHLETIC OPTIMIZATION
                  </div>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed mt-1">
                    {selectedStory.storyTimeline.current}
                  </p>
                </div>

              </div>
            </div>

            {/* Modal close block */}
            <div className="mt-8 pt-4 border-t border-white/5">
              <button
                onClick={() => setSelectedStory(null)}
                className="w-full h-12 bg-neutral-900 hover:bg-neutral-800 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all border border-white/5"
                id="close-story-journal-btn"
              >
                DISMISS BIOMETRIC LOG
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Animation parameters */}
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
