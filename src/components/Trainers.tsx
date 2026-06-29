import React, { useState } from 'react';
import { trainers } from '../data';
import { Trainer } from '../types';
import { Instagram, Youtube, Calendar, Award, Star, Clock, CheckCircle } from 'lucide-react';

interface TrainersProps {
  onBookTrainer: (trainer: Trainer) => void;
}

export default function Trainers({ onBookTrainer }: TrainersProps) {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [bookSuccess, setBookSuccess] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  const handleBookSession = (trainer: Trainer) => {
    onBookTrainer(trainer);
    setBookSuccess(true);
    setTimeout(() => {
      setBookSuccess(false);
      setSelectedTrainer(null);
      setSelectedTimeSlot(null);
    }, 2000);
  };

  return (
    <section
      id="trainers"
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden"
    >
      {/* Background radial overlays */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-gold/2 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-brand-cyan/2 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            THE ARCHITECTS
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            MEET THE ELITE COALITION
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            World champion powerlifters, Olympic certified coaches, and registered sports dietitians dedicated to carving your legacy.
          </p>
        </div>

        {/* Parallax Column Layout Grid (Subtle staggers on large screens) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {trainers.map((trainer, index) => {
            // Apply subtle y-translates for large screens to create parallax rhythm
            let staggerClass = '';
            if (index % 3 === 1) staggerClass = 'lg:translate-y-8';
            if (index % 3 === 2) staggerClass = 'lg:-translate-y-4';

            return (
              <div
                key={trainer.id}
                onClick={() => setSelectedTrainer(trainer)}
                className={`relative aspect-[4/5] bg-midnight rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] group border border-white/5 hover:border-brand-cyan/20 select-none ${staggerClass}`}
              >
                {/* 1. Grayscale initial Image Layer (70% Height) */}
                <div className="h-[70%] w-full overflow-hidden relative">
                  <img
                    src={trainer.photo}
                    alt={trainer.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  {/* Smooth dark overlay fade on bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent pointer-events-none" />

                  {/* Staggered Social Icon Fade-In on Image Hover */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {trainer.socialLinks.instagram && (
                      <a
                        href={trainer.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-void-black/80 hover:bg-brand-cyan hover:text-void-black text-white transition-all scale-90 hover:scale-110"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                    {trainer.socialLinks.youtube && (
                      <a
                        href={trainer.socialLinks.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-void-black/80 hover:bg-brand-cyan hover:text-void-black text-white transition-all scale-90 hover:scale-110"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Youtube className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* 2. Info Content Box (30% Height) */}
                <div className="h-[30%] w-full p-5 flex flex-col justify-between bg-midnight relative overflow-hidden">
                  
                  <div>
                    {/* Specialty row with gold experience pill */}
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-heading text-[9px] tracking-wider text-brand-cyan font-bold uppercase">
                        {trainer.specialty}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-brand-gold text-void-black font-oswald text-[9px] font-bold tracking-wider">
                        {trainer.experience} YRS EXP
                      </span>
                    </div>

                    <h3 className="font-display text-lg md:text-xl text-white tracking-wide uppercase leading-tight truncate">
                      {trainer.name}
                    </h3>
                    
                    <p className="font-sans text-[11px] text-brand-gold italic opacity-90 mt-0.5 leading-none">
                      {trainer.nickname}
                    </p>
                  </div>

                  {/* Book Session button slides up over info box on card hover */}
                  <div className="absolute bottom-0 left-0 w-full h-12 bg-brand-cyan text-void-black font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center translate-y-12 group-hover:translate-y-0 transition-transform duration-350 ease-out z-20">
                    BOOK A PRIVATE BLOCK
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DETAILED TRAINER MODAL SCREEN */}
      {selectedTrainer && (
        <div
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 md:p-6 backdrop-blur-md animate-[fadeIn_0.25s_ease-out_forwards]"
          onClick={() => setSelectedTrainer(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-midnight border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[90vh] md:max-h-none select-none scale-95 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.2)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Left Side */}
            <div className="md:col-span-5 relative h-48 md:h-full min-h-[220px]">
              <img
                src={selectedTrainer.photo}
                alt={selectedTrainer.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-void-black via-transparent to-transparent pointer-events-none" />
              
              {/* Gold Nickname Badge overlay */}
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 bg-brand-gold text-void-black font-heading text-[10px] font-extrabold tracking-widest uppercase">
                  {selectedTrainer.nickname}
                </span>
              </div>
            </div>

            {/* Modal Info Content Right Side */}
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedTrainer(null)}
                className="absolute top-4 right-4 z-50 p-2 text-neutral-400 hover:text-brand-cyan border border-white/5 hover:border-brand-cyan/20 rounded-full cursor-pointer transition-colors"
                aria-label="Close trainer modal"
              >
                <XIcon />
              </button>

              <div>
                <h3 className="font-display text-3xl md:text-4xl text-white tracking-wide uppercase">
                  {selectedTrainer.name}
                </h3>
                <div className="text-xs text-brand-cyan uppercase tracking-widest font-bold font-heading mb-4">
                  {selectedTrainer.specialty} • {selectedTrainer.experience} Years Active Coaching
                </div>

                <p className="font-sans text-xs md:text-sm text-neutral-300 leading-relaxed">
                  {selectedTrainer.bio}
                </p>

                {/* Credentials / Board Accreditations */}
                <div className="mt-5">
                  <span className="font-heading text-[9px] tracking-widest text-neutral-400 font-bold uppercase flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-brand-gold" />
                    BOARD ACCREDITATIONS
                  </span>
                  <div className="flex flex-col gap-1.5 mt-2">
                    {selectedTrainer.certifications.map((cert, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs text-neutral-300 leading-relaxed">
                        <Star className="w-3.5 h-3.5 text-brand-gold mt-1 shrink-0" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Available Hours */}
                <div className="mt-5">
                  <span className="font-heading text-[9px] tracking-widest text-neutral-400 font-bold uppercase flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                    WEEKLY SLOTS AVAILABLE
                  </span>
                  <div className="flex flex-col gap-1 mt-2">
                    {selectedTrainer.availability.map((time, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedTimeSlot(time)}
                        className={`w-full py-2 px-3 text-left rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
                          selectedTimeSlot === time
                            ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan'
                            : 'border-white/5 bg-white/3 text-neutral-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Book Action Block */}
              <div className="mt-8 border-t border-white/5 pt-5">
                {bookSuccess ? (
                  <div className="w-full h-12 bg-brand-green/20 border border-brand-green text-brand-green rounded-full flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider">
                    <CheckCircle className="w-4 h-4" />
                    SESSION BLOCK BOOKED SUCCESSFULLY!
                  </div>
                ) : (
                  <button
                    onClick={() => handleBookSession(selectedTrainer)}
                    disabled={!selectedTimeSlot}
                    className={`w-full h-12 rounded-full font-sans font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center transition-all duration-300 ${
                      selectedTimeSlot
                        ? 'bg-brand-cyan hover:bg-[#00c5db] text-void-black cursor-pointer shadow-[0_4px_20px_rgba(0,229,255,0.25)]'
                        : 'bg-neutral-900 text-neutral-600 border border-neutral-800 cursor-not-allowed'
                    }`}
                    id="trainer-book-block-btn"
                  >
                    {selectedTimeSlot ? 'RESERVE SELECTED PRIVATE BLOCK' : 'SELECT SLOT TO UNLOCK BOOKING'}
                  </button>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Embedded core helper frames */}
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

// Custom X icon helper
function XIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
