import React, { useState, useEffect, useRef } from 'react';
import { Send, MapPin, Phone, Mail, Clock, Check, Loader2, Compass, AlertCircle } from 'lucide-react';

export default function ContactMap() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: 'General Inquiry', message: '' });
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [mapZoom, setMapZoom] = useState(1);
  const [radarScanning, setRadarScanning] = useState(false);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Check if gym is open based on local current time
  // Hours: Mon-Fri 5AM-11PM, Sat-Sun 7AM-9PM
  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday
      const hour = now.getHours();

      if (day === 0 || day === 6) { // Weekend
        setIsOpenNow(hour >= 7 && hour < 21);
      } else { // Weekdays
        setIsOpenNow(hour >= 5 && hour < 23);
      }
    };
    checkOpen();
    const interval = setInterval(checkOpen, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  // Form Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 2000);
      return;
    }

    setFormState('loading');
    
    // Simulate API fetch delay
    setTimeout(() => {
      setFormState('success');
      triggerConfetti();
      // Reset form
      setFormData({ name: '', email: '', phone: '', interest: 'General Inquiry', message: '' });
      setTimeout(() => setFormState('idle'), 4000);
    }, 1500);
  };

  // Canvas Confetti Burst on Success
  const triggerConfetti = () => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 400;
    canvas.height = canvas.parentElement?.clientHeight || 400;

    interface Confetto {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      rotation: number;
      rotationSpeed: number;
    }

    const confettis: Confetto[] = [];
    const colors = ['#00E5FF', '#FF5722', '#FFC107', '#00E676', '#FFFFFF'];

    for (let i = 0; i < 60; i++) {
      confettis.push({
        x: canvas.width / 2,
        y: canvas.height - 20,
        vx: Math.random() * 8 - 4,
        vy: -(Math.random() * 10 + 6),
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5
      });
    }

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;

      confettis.forEach(c => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.25; // gravity
        c.vx *= 0.98; // air resistance
        c.rotation += c.rotationSpeed;

        if (c.y < canvas.height && c.x > 0 && c.x < canvas.width) {
          active = true;
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate((c.rotation * Math.PI) / 180);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
          ctx.restore();
        }
      });

      if (active) {
        animId = requestAnimationFrame(render);
      }
    };

    render();
  };

  // Trigger radar location scan
  const handleRadarScan = () => {
    setRadarScanning(true);
    setTimeout(() => {
      setRadarScanning(false);
      setMapZoom(1.4);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32 bg-midnight overflow-hidden"
    >
      {/* Background spotlights */}
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 items-stretch">
        
        {/* LEFT COLUMN: Contact Form (Col Span 6) */}
        <div className="lg:col-span-6 p-8 md:p-10 bg-void-black/40 border border-white/5 rounded-3xl relative flex flex-col justify-between overflow-hidden">
          
          {/* Confetti overlay layer */}
          <canvas ref={confettiCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-30" />

          <div className="relative z-10">
            <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4 block">
              GET IN TOUCH
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-white tracking-wider uppercase mb-3">
              JOIN THE LEGION
            </h2>
            <p className="font-sans text-sm text-neutral-400 leading-relaxed mb-8">
              Ready to break biological barriers? File your brief inquiry below and our squad will reach out inside 12 hours.
            </p>

            {/* FORM CONTAINER */}
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
              {/* Field 1: Name */}
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="YOUR NAME"
                  className="w-full h-14 bg-white/3 border border-white/10 rounded-xl px-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all"
                />
              </div>

              {/* Field 2: Email */}
              <div className="relative">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="YOUR@EMAIL.COM"
                  className="w-full h-14 bg-white/3 border border-white/10 rounded-xl px-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all"
                />
              </div>

              {/* Field 3: Phone (Optional) */}
              <div className="relative">
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="PHONE NUMBER (OPTIONAL)"
                  className="w-full h-14 bg-white/3 border border-white/10 rounded-xl px-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all"
                />
              </div>

              {/* Field 4: Interest selector */}
              <div className="relative">
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full h-14 bg-[#12121A] border border-white/10 rounded-xl px-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan transition-all cursor-pointer"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Membership Questions">Membership Questions</option>
                  <option value="Personal Training">Personal Training</option>
                  <option value="Class Booking">Class Booking</option>
                  <option value="Corporate Wellness">Corporate Wellness</option>
                </select>
              </div>

              {/* Field 5: Message text area */}
              <div className="relative">
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="YOUR MESSAGE..."
                  className="w-full bg-white/3 border border-white/10 rounded-xl p-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all resize-none"
                />
              </div>

              {/* Submit CTA button with multi-state logic */}
              <div>
                {formState === 'success' ? (
                  <div className="w-full h-14 bg-brand-green/20 border border-brand-green text-brand-green rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest animate-[pulse_1.5s_infinite]">
                    <Check className="w-4 h-4" />
                    TRANSMISSION SECURED! THANK YOU
                  </div>
                ) : formState === 'error' ? (
                  <div className="w-full h-14 bg-brand-orange/20 border border-brand-orange text-brand-orange rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest animate-[shake_0.4s_ease-in-out_3]">
                    <AlertCircle className="w-4 h-4 animate-bounce" />
                    PLEASE FILL OUT REQUIRED FIELDS
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="w-full h-14 bg-brand-cyan hover:bg-[#00c5db] text-void-black font-sans font-bold text-xs uppercase tracking-[0.15em] rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(0,229,255,0.25)]"
                    id="contact-submit-btn"
                  >
                    {formState === 'loading' ? (
                      <Loader2 className="w-4 h-4 animate-spin text-void-black" />
                    ) : (
                      <>
                        <span>SEND TACTICAL INQUIRY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>

            </form>
          </div>

        </div>

        {/* RIGHT COLUMN: Cinematic Map and location cards (Col Span 6) */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8 text-left select-none">
          
          {/* Holographic Tactical Grid Map representation */}
          <div className="relative h-[280px] md:h-[350px] bg-void-black border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-6 group">
            
            {/* Dark Map grid arrays overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:25px_25px] opacity-80 pointer-events-none z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black pointer-events-none z-10" />

            {/* Radar Sweep Animation */}
            {radarScanning && (
              <div className="absolute inset-0 bg-brand-cyan/[0.03] z-10 flex items-center justify-center pointer-events-none">
                <div className="w-[120%] h-[120%] border border-brand-cyan/20 rounded-full animate-[ping_1.5s_ease-out_infinite]" />
                <div className="w-[60%] h-[60%] border border-brand-cyan/30 rounded-full animate-[ping_1.5s_ease-out_infinite_0.4s]" />
              </div>
            )}

            {/* Bouncing Map Marker (Dumbbell Icon) */}
            <div 
              className="absolute flex flex-col items-center gap-2 z-20 transition-transform duration-500"
              style={{
                transform: `scale(${mapZoom}) translateZ(40px)`
              }}
            >
              <div className="relative flex items-center justify-center">
                {/* Bouncing Glow circle anchor */}
                <span className="absolute w-12 h-12 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 animate-ping" />
                <div className="w-14 h-14 rounded-2xl bg-void-black/90 border-2 border-brand-cyan text-brand-cyan flex items-center justify-center shadow-2xl animate-[markerBounce_2s_ease-in-out_infinite]">
                  {/* Small dumbbell SVG */}
                  <svg className="w-8 h-8 fill-brand-cyan" viewBox="0 0 100 100">
                    <rect x="25" y="46" width="50" height="8" rx="2" />
                    <rect x="15" y="28" width="10" height="44" rx="3" />
                    <rect x="75" y="28" width="10" height="44" rx="3" />
                  </svg>
                </div>
              </div>

              {/* Marker Tooltip label */}
              <div className="px-3 py-1.5 rounded-lg bg-void-black border border-white/10 shadow-2xl">
                <span className="font-heading text-[9px] font-bold text-white tracking-widest uppercase">
                  APEX FITNESS HQ
                </span>
              </div>
            </div>

            {/* Map actions bottom controls */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between gap-3 items-center">
              <button
                onClick={handleRadarScan}
                className="px-4 py-2 bg-void-black/90 border border-white/10 hover:border-brand-cyan rounded-lg text-[9px] font-bold uppercase tracking-widest text-neutral-400 hover:text-brand-cyan flex items-center gap-2 cursor-pointer transition-all"
                id="map-radar-scan-btn"
              >
                <Compass className={`w-3.5 h-3.5 ${radarScanning ? 'animate-spin' : ''}`} />
                {radarScanning ? 'SCANNING COORDINATES...' : 'USE MY LOCATION'}
              </button>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-brand-cyan hover:bg-[#00c5db] text-void-black rounded-lg text-[9px] font-bold uppercase tracking-widest flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>OPEN DIRECTIONS</span>
              </a>
            </div>

          </div>

          {/* Contact Details info list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Panel A: Address & Phone */}
            <div className="p-5 bg-midnight/40 border border-white/5 rounded-2xl space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-cyan/15 flex items-center justify-center text-brand-cyan">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-heading text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                  HEADQUARTERS LOCATION
                </span>
              </div>
              <div className="font-sans text-xs leading-relaxed text-neutral-300">
                123 FITNESS AVE, SUITE 500<br />
                DOWNTOWN PLAZA, NY 10001
              </div>
              <a
                href="tel:5551234567"
                className="text-brand-cyan font-bold font-mono text-xs flex items-center gap-1.5 hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                (555) 123-4567
              </a>
            </div>

            {/* Panel B: Hours & Email */}
            <div className="p-5 bg-midnight/40 border border-white/5 rounded-2xl space-y-3">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-green/15 flex items-center justify-center text-brand-green">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="font-heading text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                    OPERATIONAL TIME
                  </span>
                </div>
                
                {/* Active Open indicator pulse badge */}
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand-green/10 border border-brand-green/30">
                  <span className={`w-1.5 h-1.5 rounded-full bg-brand-green ${isOpenNow ? 'animate-ping' : ''}`} />
                  <span className="text-[8px] font-bold tracking-widest text-brand-green uppercase">
                    {isOpenNow ? 'OPEN' : 'CLOSED'}
                  </span>
                </div>
              </div>

              <div className="font-sans text-xs leading-relaxed text-neutral-300">
                MON-FRI: 5:00 AM — 11:00 PM<br />
                SAT-SUN: 7:00 AM — 9:00 PM
              </div>

              <a
                href="mailto:hello@apexfitness.com"
                className="text-brand-cyan font-bold text-xs flex items-center gap-1.5 hover:underline lowercase"
              >
                <Mail className="w-3.5 h-3.5" />
                hello@apexfitness.com
              </a>

            </div>

          </div>

        </div>

      </div>

      <style>{`
        @keyframes markerBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
      `}</style>
    </section>
  );
}
