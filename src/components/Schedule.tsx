import React, { useState } from 'react';
import { scheduleBlocks } from '../data';
import { ScheduleBlock } from '../types';
import { Calendar, User, Clock, AlertTriangle, CheckCircle, Flame, Filter } from 'lucide-react';

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'>('Mon');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [bookingBlock, setBookingBlock] = useState<ScheduleBlock | null>(null);
  const [bookSuccess, setBookSuccess] = useState(false);

  const days: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const filters = ['All', 'Strength', 'Cardio', 'Yoga', 'Combat', 'Recovery'];

  // Filter schedules based on day and category
  const filteredBlocks = scheduleBlocks.filter(block => {
    const dayMatch = block.day === selectedDay;
    const filterMatch = selectedFilter === 'All' || block.category === selectedFilter;
    return dayMatch && filterMatch;
  });

  const handleBookSlot = (block: ScheduleBlock) => {
    setBookingBlock(block);
  };

  const handleConfirmBooking = () => {
    setBookSuccess(true);
    setTimeout(() => {
      setBookSuccess(false);
      setBookingBlock(null);
    }, 2000);
  };

  return (
    <section
      id="schedule"
      className="relative w-full py-24 md:py-32 bg-midnight"
    >
      {/* Background neon visual grids */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-brand-orange/2 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            THE GRID
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            WEEKLY TIMETABLE
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Choose your day and filter training slots to map out your tactical weekly routine.
          </p>
        </div>

        {/* Day Select Tabs (Horizontal Scrollable on Mobile) */}
        <div className="overflow-x-auto scrollbar-none flex border-b border-white/5 mb-8 w-full select-none justify-start md:justify-center">
          <div className="flex gap-2 pb-2 min-w-full md:min-w-0">
            {days.map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-5 py-3 font-heading text-xs uppercase tracking-[0.2em] font-bold cursor-pointer transition-all relative shrink-0 ${
                  selectedDay === day
                    ? 'text-brand-cyan'
                    : 'text-neutral-500 hover:text-white'
                }`}
              >
                {day === 'Mon' && 'MONDAY'}
                {day === 'Tue' && 'TUESDAY'}
                {day === 'Wed' && 'WEDNESDAY'}
                {day === 'Thu' && 'THURSDAY'}
                {day === 'Fri' && 'FRIDAY'}
                {day === 'Sat' && 'SATURDAY'}
                {day === 'Sun' && 'SUNDAY'}
                
                {/* Active Indicator Slide Line */}
                {selectedDay === day && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-cyan animate-[fadeIn_0.3s_ease-out_forwards]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Filtering row */}
        <div className="flex flex-wrap items-center gap-2 mb-10 justify-start md:justify-center select-none">
          <span className="text-neutral-500 text-xs font-bold font-heading mr-2 uppercase tracking-widest flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            FILTER:
          </span>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border cursor-pointer transition-all ${
                selectedFilter === filter
                  ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan'
                  : 'border-white/5 bg-void-black text-neutral-500 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Timeline blocks list */}
        <div className="space-y-4 text-left select-none">
          {filteredBlocks.length > 0 ? (
            filteredBlocks.map((block) => (
              <div
                key={block.id}
                onClick={() => handleBookSlot(block)}
                className="glass-panel hover:border-brand-cyan/20 rounded-xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:scale-102 cursor-pointer relative group overflow-hidden border border-white/5"
              >
                {/* Left accent color block marker */}
                <div 
                  className="absolute left-0 top-0 h-full w-[3px] transition-all group-hover:w-1.5"
                  style={{ backgroundColor: block.color }}
                />

                {/* Left block: Slot Time & Name */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 flex-1">
                  {/* Digital Clock stamp */}
                  <div className="flex items-center gap-2 text-white shrink-0 min-w-[130px]">
                    <Clock className="w-4 h-4 text-brand-cyan" />
                    <span className="font-oswald text-xl font-bold tracking-wider">
                      {block.startTime} — {block.endTime}
                    </span>
                  </div>

                  {/* Class details */}
                  <div>
                    <h4 className="font-display text-xl md:text-2xl tracking-wide uppercase text-white group-hover:text-brand-cyan transition-colors">
                      {block.className}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span 
                        className="font-heading text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                        style={{ color: block.color, backgroundColor: block.color + '15' }}
                      >
                        {block.category}
                      </span>
                      <span className="text-[10px] text-neutral-500 flex items-center gap-1 font-semibold">
                        <User className="w-3 h-3 text-neutral-600" />
                        {block.trainerName.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right block: Slot Capacity & Direct book action */}
                <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 border-t border-white/5 pt-4 md:pt-0 md:border-none">
                  <div className="text-left md:text-right">
                    <span className="font-heading text-[9px] tracking-widest text-neutral-500 uppercase block font-semibold">
                      REMAINING SLOTS
                    </span>
                    <span className="font-oswald text-lg font-bold text-white tracking-widest">
                      {block.spotsRemaining} / 20
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookSlot(block);
                    }}
                    className="px-5 py-2.5 rounded-full border border-white/10 hover:border-brand-cyan hover:bg-brand-cyan hover:text-void-black text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                    id={`slot-${block.id}-book-btn`}
                  >
                    BOOK SLOT
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="text-center py-16 glass-panel rounded-2xl border border-white/5 flex flex-col items-center">
              <Calendar className="w-8 h-8 text-neutral-600 mb-4 animate-pulse" />
              <p className="font-heading text-xs font-bold text-neutral-500 uppercase tracking-widest">
                No sessions scheduled for this category on {selectedDay === 'Mon' ? 'Monday' : selectedDay === 'Tue' ? 'Tuesday' : selectedDay === 'Wed' ? 'Wednesday' : selectedDay === 'Thu' ? 'Thursday' : selectedDay === 'Fri' ? 'Friday' : selectedDay === 'Sat' ? 'Saturday' : 'Sunday'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* QUICK SLOT BOOKING MODAL */}
      {bookingBlock && (
        <div
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 backdrop-blur-md animate-[fadeIn_0.25s_ease-out_forwards]"
          onClick={() => setBookingBlock(null)}
        >
          <div
            className="relative w-full max-w-md bg-midnight border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden shadow-2xl flex flex-col justify-between scale-95 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.2)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setBookingBlock(null)}
              className="absolute top-4 right-4 z-50 p-2 text-neutral-400 hover:text-brand-cyan border border-white/5 hover:border-brand-cyan/20 rounded-full cursor-pointer transition-colors"
              aria-label="Close slot booking"
            >
              <XIcon />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bookingBlock.color }} />
                <span className="font-heading text-[10px] tracking-widest text-neutral-400 font-extrabold uppercase">
                  CONFIRMING RESERVE TICKET
                </span>
              </div>

              <h3 className="font-display text-3xl text-white tracking-wide uppercase leading-tight mb-4">
                {bookingBlock.className}
              </h3>

              {/* Slot parameters summary card */}
              <div className="bg-void-black/60 p-4 rounded-xl border border-white/5 space-y-3 mb-6 text-xs text-neutral-300">
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-semibold uppercase">TIMING BLOCK:</span>
                  <span className="font-bold text-white font-mono">{bookingBlock.startTime} — {bookingBlock.endTime} ({bookingBlock.day})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-semibold uppercase">SPECIALTY:</span>
                  <span className="font-bold text-brand-cyan">{bookingBlock.category.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-semibold uppercase">FITNESS ARCHITECT:</span>
                  <span className="font-bold text-white">{bookingBlock.trainerName.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-semibold uppercase">INTENSITY LEVEL:</span>
                  <div className="flex items-center gap-1 font-bold text-brand-orange">
                    <Flame className="w-3.5 h-3.5 fill-brand-orange" />
                    <span>{bookingBlock.intensity} / 5</span>
                  </div>
                </div>
              </div>

              <p className="font-sans text-xs text-neutral-400 leading-relaxed text-center mb-6">
                Your reservation is free and will hold your training slot until 5 minutes before class commencement. Late check-ins forfeit priority access.
              </p>
            </div>

            {/* Modal Confirm CTA */}
            <div>
              {bookSuccess ? (
                <div className="w-full h-12 bg-brand-green/20 border border-brand-green text-brand-green rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider">
                  <CheckCircle className="w-4 h-4" />
                  SLOT RESERVED! TICKET LOGGED
                </div>
              ) : (
                <button
                  onClick={handleConfirmBooking}
                  className="w-full h-12 bg-brand-cyan hover:bg-[#00c5db] text-void-black font-sans font-bold text-xs uppercase tracking-[0.15em] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(0,229,255,0.2)]"
                  id="confirm-slot-booking-btn"
                >
                  CONFIRM TICKET RESERVATION
                </button>
              )}
              
              <div className="flex items-center gap-1 mt-3 text-[9px] text-neutral-500 justify-center">
                <AlertTriangle className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <span>Repeat no-shows can lead to advanced priority locking.</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Animation helpers */}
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

// X Icon
function XIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
