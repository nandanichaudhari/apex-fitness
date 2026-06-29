import React, { useState, useEffect, useRef } from 'react';
import { Settings, Weight, ShieldAlert, Award, Sliders, Play, RotateCcw } from 'lucide-react';

interface EquipmentItem {
  id: string;
  name: string;
  tag: string;
  material: string;
  specs: string[];
  tips: string;
  defaultWeight: number;
  weightUnit: string;
}

export default function EquipmentShowcase() {
  const [selectedId, setSelectedId] = useState('dumbbell');
  const [dragRotation, setDragRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [coating, setCoating] = useState<'iron' | 'cyan' | 'gold'>('iron');
  const [weightFactor, setWeightFactor] = useState(70); // Slider percent
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const items: EquipmentItem[] = [
    {
      id: 'dumbbell',
      name: 'APEX PRO-HEX DUMBBELL',
      tag: 'FREE WEIGHTS',
      material: 'Military-Grade Urethane & Vulcanized Steel',
      specs: [
        'Solid steel core welded as a single integrated block',
        'Inelastic urethane layer prevents chipping and noise',
        'Diamond-knurled chrome handles for optimal dry grip',
        'Anti-roll hexagon faces designed for stability complexes'
      ],
      tips: 'Perfect for single-arm metabolic thrusters, eccentric split-squat rows, and standard rotational press setups.',
      defaultWeight: 24,
      weightUnit: 'KG'
    },
    {
      id: 'barbell',
      name: 'CHAMPION OLYMPIC BARBELL',
      tag: 'POWERLIFTING',
      material: 'Anodized Carbon Steel & Needle Bearings',
      specs: [
        '220,000 PSI tensile strength engineered with high elasticity',
        '10-needle bearing system ensures uniform kinetic spin',
        'Precision knurling pattern with dual grip markings',
        'Hard chrome sleeves designed for active high drop thresholds'
      ],
      tips: 'Utilize for major compound lifts (Squat, Deadlift, Bench Press). Ensure safety clips are loaded before lifting.',
      defaultWeight: 20,
      weightUnit: 'KG'
    },
    {
      id: 'kettlebell',
      name: 'PRO COMPETITION KETTLEBELL',
      tag: 'FUNCTIONAL HYBRID',
      material: 'Cast Iron Single Mold with Steel Shell',
      specs: [
        '100% single-piece cast iron design with zero welding joints',
        'Unpainted handle preserves natural texture and chalk adhesion',
        'Perfect standardized dimensions across all weight brackets',
        'Flat, wide base engineered for stability on push-up rotations'
      ],
      tips: 'Ideal for rapid explosive hip hinge kettlebell swings, turkish get-ups, and clean-and-press complexes.',
      defaultWeight: 16,
      weightUnit: 'KG'
    },
    {
      id: 'battlerope',
      name: 'SINE WAVE BATTLE ROPE',
      tag: 'METABOLIC POWER',
      material: 'Polypropylene & Nylon Co-weave Core',
      specs: [
        'Heavy-duty 100% Dacron material for optimal wave friction',
        'Heat-shrink thermo caps ensure grip safety and no fraying',
        'Custom heavy weight core strips enhance operational inertia',
        '50-foot specialized layout for optimal wave frequency'
      ],
      tips: 'Maintain a soft athletic hinge stance, brace your trunk, and alternate dynamic slap slams to burn fat.',
      defaultWeight: 15,
      weightUnit: 'LBS'
    }
  ];

  const currentItem = items.find(item => item.id === selectedId) || items[0];

  // Drag Rotation Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setDragRotation(prev => ({
      x: prev.x + dx * 0.5,
      y: prev.y + dy * 0.5
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Reset Rotation
  const handleReset = () => {
    setDragRotation({ x: 0, y: 0 });
  };

  // Canvas ambient energy particles behind the model
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 500;
    canvas.height = canvas.parentElement?.clientHeight || 400;

    interface Spark {
      x: number;
      y: number;
      speed: number;
      size: number;
      alpha: number;
      angle: number;
    }

    const sparks: Spark[] = [];
    for (let i = 0; i < 40; i++) {
      sparks.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() * 0.5 + 0.2,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        angle: Math.random() * Math.PI * 2
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid lines inside canvas for blueprint look
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw sparks
      sparks.forEach(s => {
        s.y -= s.speed;
        s.x += Math.sin(s.angle) * 0.1;
        if (s.y < 0) {
          s.y = canvas.height;
          s.x = Math.random() * canvas.width;
        }

        ctx.fillStyle = coating === 'cyan' ? '#00E5FF' : coating === 'gold' ? '#FFC107' : '#FFFFFF';
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [coating]);

  // Color selection helper
  const getCoatingColors = () => {
    switch (coating) {
      case 'cyan': return { main: 'url(#coatingCyan)', plate: 'url(#coatingCyanPlate)' };
      case 'gold': return { main: 'url(#coatingGold)', plate: 'url(#coatingGoldPlate)' };
      default: return { main: 'url(#coatingIron)', plate: 'url(#coatingIronPlate)' };
    }
  };

  const colors = getCoatingColors();

  return (
    <section
      id="equipment"
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden"
    >
      {/* Background radial overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-cyan/2 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            THE LAB
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            3D EQUIPMENT ARSENAL
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Drag to rotate and configure our state-of-the-art training weapons in the holographic laboratory.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedId(item.id);
                handleReset();
              }}
              className={`px-6 py-3 rounded-lg font-heading text-xs uppercase tracking-[0.15em] font-bold border cursor-pointer transition-all ${
                selectedId === item.id
                  ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                  : 'border-white/5 bg-midnight hover:border-white/20 text-neutral-400 hover:text-white'
              }`}
            >
              {item.id}
            </button>
          ))}
        </div>

        {/* Main Interface Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT COMPONENT: 3D projection cabinet (Col Span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between p-6 bg-midnight/50 border border-white/5 rounded-2xl relative min-h-[350px] md:min-h-[480px] overflow-hidden group select-none">
            
            {/* Hologram lines background */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />
            
            {/* Holographic scanning overlay indicator */}
            <div className="absolute left-0 w-full h-[1px] bg-brand-cyan/20 animate-[scanBeam_4s_linear_infinite] pointer-events-none z-10" />

            {/* Model stats tags */}
            <div className="relative z-10 flex items-center justify-between pointer-events-none text-left">
              <div>
                <span className="font-heading text-[9px] tracking-widest text-brand-cyan font-bold uppercase">
                  {currentItem.tag}
                </span>
                <h3 className="font-display text-2xl text-white tracking-wider uppercase mt-1">
                  {currentItem.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="font-heading text-[9px] tracking-widest text-neutral-500 uppercase">
                  ACTIVE LOAD
                </span>
                <div className="font-oswald text-2xl font-bold text-brand-cyan mt-1">
                  {Math.round(currentItem.defaultWeight * (weightFactor / 100))}
                  <span className="text-sm font-sans font-medium text-neutral-400 ml-1">
                    {currentItem.weightUnit}
                  </span>
                </div>
              </div>
            </div>

            {/* ROTATABLE MODEL CONTAINER */}
            <div
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className="relative flex-1 flex items-center justify-center cursor-grab active:cursor-grabbing z-10"
            >
              {/* Reset rotation overlay */}
              {(dragRotation.x !== 0 || dragRotation.y !== 0) && (
                <button
                  onClick={handleReset}
                  className="absolute bottom-2 left-2 p-2 rounded-full bg-void-black/80 hover:bg-brand-cyan/20 text-neutral-400 hover:text-brand-cyan border border-white/10 z-30 flex items-center justify-center cursor-pointer transition-colors"
                  title="Reset holographic orientation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Glowing ring base projector below model */}
              <div className="absolute bottom-4 w-48 h-6 bg-brand-cyan/10 rounded-full blur-md animate-pulse pointer-events-none" />
              <div 
                className="absolute bottom-6 w-36 h-2 border border-brand-cyan/20 rounded-full pointer-events-none"
                style={{ transform: 'rotateX(75deg)' }}
              />

              {/* 3D Render Models */}
              <div
                className="w-48 h-48 flex items-center justify-center transition-transform duration-100 ease-out"
                style={{
                  transform: `perspective(800px) rotateY(${dragRotation.x + 45}deg) rotateX(${-dragRotation.y - 15}deg) translateY(-10px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Dumbbell Model */}
                {selectedId === 'dumbbell' && (
                  <svg className="w-40 h-40 drop-shadow-[0_0_25px_rgba(0,229,255,0.4)]" viewBox="0 0 100 100">
                    {/* Knurled Handle */}
                    <rect x="25" y="47" width="50" height="6" fill="url(#handleKnurling)" />
                    {/* Collar bounds */}
                    <rect x="22" y="44" width="3" height="12" fill="#E2E8F0" rx="0.5" />
                    <rect x="75" y="44" width="3" height="12" fill="#E2E8F0" rx="0.5" />
                    {/* Inner Plates */}
                    <rect x="14" y="30" width="8" height="40" fill={colors.plate} rx="2" />
                    <rect x="78" y="30" width="8" height="40" fill={colors.plate} rx="2" />
                    {/* Middle Plates (Scaled with weight Factor slider) */}
                    <rect 
                      x="8" 
                      y={24 + (100 - weightFactor) * 0.1} 
                      width="6" 
                      height={52 - (100 - weightFactor) * 0.2} 
                      fill={colors.main} 
                      rx="3" 
                    />
                    <rect 
                      x="86" 
                      y={24 + (100 - weightFactor) * 0.1} 
                      width="6" 
                      height={52 - (100 - weightFactor) * 0.2} 
                      fill={colors.main} 
                      rx="3" 
                    />
                    {/* End caps */}
                    <rect x="4" y="38" width="4" height="24" fill="#a0a0b0" rx="1" />
                    <rect x="92" y="38" width="4" height="24" fill="#a0a0b0" rx="1" />
                  </svg>
                )}

                {/* Barbell Model */}
                {selectedId === 'barbell' && (
                  <svg className="w-44 h-44 drop-shadow-[0_0_20px_rgba(255,87,34,0.3)]" viewBox="0 0 100 100">
                    {/* Bar length */}
                    <rect x="2" y="48" width="96" height="4" fill="url(#barKnurl)" />
                    {/* Inner collars */}
                    <rect x="24" y="40" width="4" height="20" fill="#E2E8F0" rx="1" />
                    <rect x="72" y="40" width="4" height="20" fill="#E2E8F0" rx="1" />
                    {/* Custom weight plates based on sliding load factor */}
                    <rect x="18" y="24" width="6" height="52" fill={colors.main} rx="2" />
                    <rect x="76" y="24" width="6" height="52" fill={colors.main} rx="2" />
                    {weightFactor > 60 && (
                      <>
                        <rect x="12" y="20" width="6" height="60" fill={colors.plate} rx="2.5" />
                        <rect x="82" y="20" width="6" height="60" fill={colors.plate} rx="2.5" />
                      </>
                    )}
                    {weightFactor > 85 && (
                      <>
                        <rect x="6" y="16" width="6" height="68" fill={colors.main} rx="3" />
                        <rect x="88" y="16" width="6" height="68" fill={colors.main} rx="3" />
                      </>
                    )}
                  </svg>
                )}

                {/* Kettlebell Model */}
                {selectedId === 'kettlebell' && (
                  <svg className="w-36 h-36 drop-shadow-[0_0_25px_rgba(255,193,7,0.35)]" viewBox="0 0 100 100">
                    {/* Handle arch */}
                    <path d="M 32 46 A 18 18 0 0 1 68 46" fill="none" stroke="url(#kbHandleMetal)" strokeWidth="8" strokeLinecap="round" />
                    {/* Kettlebell main sphere */}
                    <circle cx="50" cy="58" r="26" fill={colors.main} />
                    {/* Specular sheen overlay */}
                    <circle cx="44" cy="52" r="12" fill="rgba(255,255,255,0.08)" />
                    {/* Holographic details */}
                    <text x="50" y="62" textAnchor="middle" fill="#FFFFFF" fontFamily="Oswald" fontSize="11" fontWeight="bold">
                      {Math.round(currentItem.defaultWeight * (weightFactor / 100))}KG
                    </text>
                  </svg>
                )}

                {/* Battle Rope Model */}
                {selectedId === 'battlerope' && (
                  <svg className="w-40 h-40 drop-shadow-[0_0_20px_rgba(0,229,255,0.25)] animate-[ropePulse_1.5s_linear_infinite]" viewBox="0 0 100 100">
                    {/* Interactive multi wave paths representing oscillating nylon cords */}
                    <path 
                      d={`M 10 30 Q 30 ${10 + (100 - weightFactor) * 0.4} 50 30 T 90 30`} 
                      fill="none" 
                      stroke={coating === 'cyan' ? '#00E5FF' : coating === 'gold' ? '#FFC107' : '#9E9EAE'} 
                      strokeWidth="5" 
                      strokeLinecap="round"
                    />
                    <path 
                      d={`M 10 40 Q 30 ${60 - (100 - weightFactor) * 0.4} 50 40 T 90 40`} 
                      fill="none" 
                      stroke={coating === 'cyan' ? '#00C8FF' : coating === 'gold' ? '#D4AF37' : '#5E5E6E'} 
                      strokeWidth="4" 
                      strokeLinecap="round"
                    />
                    <path 
                      d={`M 10 50 Q 30 ${20 + (100 - weightFactor) * 0.4} 50 50 T 90 50`} 
                      fill="none" 
                      stroke={coating === 'cyan' ? '#00E5FF' : coating === 'gold' ? '#FFC107' : '#FFFFFF'} 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
            </div>

            {/* Instruction footnote inside panel */}
            <div className="relative z-10 flex items-center justify-between text-[10px] text-neutral-500 font-heading tracking-widest uppercase mt-4 border-t border-white/5 pt-4">
              <span>Holographic Calibration v4.11</span>
              <span>Drag to Rotate Model (3D perspective)</span>
            </div>
          </div>

          {/* RIGHT COMPONENT: Configurator Panel & Tech Specs (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 select-none text-left">
            
            {/* Control Panel: Customize Coating & Loads */}
            <div className="p-6 bg-midnight/40 border border-white/5 rounded-2xl">
              <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 mb-6">
                <Sliders className="w-4 h-4 text-brand-cyan" />
                HOLOGRAM CALIBRATION
              </h4>

              {/* Slider 1: Customize load factor */}
              <div className="mb-6">
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="text-neutral-400 font-medium">CALIBRATE TOTAL MASS</span>
                  <span className="text-brand-cyan font-bold font-mono">{weightFactor}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  value={weightFactor}
                  onChange={(e) => setWeightFactor(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
                />
              </div>

              {/* Control 2: Coating selector */}
              <div>
                <span className="text-neutral-400 font-medium text-xs block mb-3">COATING MATERIAL MATRICES</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'iron', label: 'CAST IRON', class: 'border-neutral-700 bg-neutral-900 text-neutral-400' },
                    { id: 'cyan', label: 'NEON CYAN', class: 'border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan' },
                    { id: 'gold', label: 'GOLD FOIL', class: 'border-brand-gold/20 bg-brand-gold/5 text-brand-gold' },
                  ].map(mat => (
                    <button
                      key={mat.id}
                      onClick={() => setCoating(mat.id as any)}
                      className={`px-3 py-2 rounded-lg text-[9px] font-bold uppercase tracking-widest border cursor-pointer transition-all ${
                        coating === mat.id ? mat.class + ' scale-102 ring-1 ring-brand-cyan/10' : 'border-white/5 bg-void-black text-neutral-500 hover:text-white'
                      }`}
                    >
                      {mat.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Technical Specifications Panel */}
            <div className="p-6 bg-midnight/40 border border-white/5 rounded-2xl flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-brand-gold" />
                  ENGINEERING METRICS
                </h4>
                
                <div className="space-y-3.5 mb-6">
                  {currentItem.specs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs leading-relaxed text-neutral-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" />
                      <p>{spec}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety/Coaching Tips */}
              <div className="border-t border-white/5 pt-4 bg-brand-cyan/3 p-4 rounded-xl border border-brand-cyan/10">
                <span className="font-heading text-[9px] font-bold tracking-widest text-brand-cyan uppercase flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-brand-cyan" />
                  COACHING GUIDELINE
                </span>
                <p className="font-sans text-xs text-neutral-300 mt-1 leading-relaxed">
                  {currentItem.tips}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* SVG DEFS FOR SHADED GRADIENTS */}
      <svg className="absolute w-0 h-0">
        <defs>
          <linearGradient id="handleKnurling" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#808090" />
            <stop offset="50%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#202025" />
          </linearGradient>
          <linearGradient id="barKnurl" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="40%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="kbHandleMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          
          {/* Iron Coatings */}
          <linearGradient id="coatingIron" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="coatingIronPlate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          {/* Cyan Coatings */}
          <linearGradient id="coatingCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#008099" />
            <stop offset="100%" stopColor="#002b33" />
          </linearGradient>
          <linearGradient id="coatingCyanPlate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#002b33" />
          </linearGradient>

          {/* Gold Coatings */}
          <linearGradient id="coatingGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="40%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#664d00" />
          </linearGradient>
          <linearGradient id="coatingGoldPlate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD54F" />
            <stop offset="100%" stopColor="#332600" />
          </linearGradient>
        </defs>
      </svg>

      <style>{`
        @keyframes scanBeam {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes ropePulse {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.02); filter: brightness(1.15); }
        }
      `}</style>
    </section>
  );
}
