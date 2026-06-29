import React, { useState, useEffect } from 'react';
import { programs } from '../data';
import { Program } from '../types';
import { Heart, Activity, Check, BookOpen, User } from 'lucide-react';

export default function BMICalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [age, setAge] = useState(30);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [bmi, setBmi] = useState(24.2);
  const [zone, setZone] = useState<{ label: string; color: string; tip: string; zoneIndex: number }>({
    label: 'NORMAL',
    color: '#00E676',
    tip: "You're in great shape! Maintain and excel with our functional and core strength training programs.",
    zoneIndex: 1
  });

  // Calculate BMI in real time
  useEffect(() => {
    const computedBmi = weight / Math.pow(height / 100, 2);
    const roundedBmi = parseFloat(computedBmi.toFixed(1));
    setBmi(roundedBmi);

    // Color zones definition
    if (roundedBmi < 18.5) {
      setZone({
        label: 'UNDERWEIGHT',
        color: '#00E5FF',
        tip: 'Optimize mass synthesis. We recommend joining our high-volume progressive overload Strength programs.',
        zoneIndex: 0
      });
    } else if (roundedBmi >= 18.5 && roundedBmi <= 24.9) {
      setZone({
        label: 'NORMAL WEIGHT',
        color: '#00E676',
        tip: 'Excellent biological baseline! Accelerate physical performance with Metcon CrossFit and Strength systems.',
        zoneIndex: 1
      });
    } else if (roundedBmi >= 25 && roundedBmi <= 29.9) {
      setZone({
        label: 'OVERWEIGHT',
        color: '#FFAB00',
        tip: 'Decongest visceral adipose tissue. Our Hellfire HIIT and metabolic Spin cycles will optimize fat-depletion.',
        zoneIndex: 2
      });
    } else {
      setZone({
        label: 'OBESE CLASSIFICATION',
        color: '#FF5722',
        tip: 'Kickstart metabolic parameters. Elena Rodriguez’s specialized low-impact cardio and joint recovery maps are optimal.',
        zoneIndex: 3
      });
    }
  }, [height, weight]);

  // Filter 3 recommended programs based on BMI zone index
  const getRecommendedPrograms = (): Program[] => {
    if (zone.zoneIndex === 0) {
      // Underweight -> Strength & Powerlifting
      return programs.filter(p => p.id === 'iron-pump' || p.id === 'power-lift' || p.id === 'metcon-rush');
    } else if (zone.zoneIndex === 1) {
      // Normal -> Any (Metcon, Combat, Spin)
      return programs.filter(p => p.id === 'metcon-rush' || p.id === 'combat-elite' || p.id === 'spin-thunder');
    } else {
      // Overweight/Obese -> HIIT, Spin, Mobility recovery
      return programs.filter(p => p.id === 'hellfire-hiit' || p.id === 'spin-thunder' || p.id === 'mobility-pro');
    }
  };

  const recommended = getRecommendedPrograms();

  // Map BMI range (15 to 35) to Gauge rotation degrees (-90deg to +90deg)
  const getNeedleRotation = () => {
    const minBmi = 15;
    const maxBmi = 35;
    const percentage = (bmi - minBmi) / (maxBmi - minBmi);
    const clampedPercent = Math.max(0, Math.min(percentage, 1));
    return clampedPercent * 180 - 90; // yields rotation angle
  };

  return (
    <section
      id="bmi"
      className="relative w-full py-24 md:py-32 bg-midnight"
    >
      {/* Visual neon backlights */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-orange/2 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            KNOW YOUR BODY
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            BIOMETRIC ASSESSMENT
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Obtain real-time Body Mass Index diagnostics and custom athletic training trajectories in seconds.
          </p>
        </div>

        {/* Dual Column Layout: Left inputs, Right results & gauge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
          
          {/* COLUMN 1: Inputs Panel (Col Span 6) */}
          <div className="lg:col-span-6 p-6 md:p-8 bg-void-black/40 border border-white/5 rounded-2xl flex flex-col justify-between">
            
            {/* Gender Toggle Pill */}
            <div className="mb-6">
              <span className="font-heading text-[10px] tracking-wider text-neutral-500 uppercase block mb-3 font-semibold">
                BIOLOGICAL GENDER
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setGender('male')}
                  className={`py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    gender === 'male'
                      ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan shadow-[0_0_12px_rgba(0,229,255,0.15)]'
                      : 'border-white/5 bg-white/3 text-neutral-400 hover:border-white/10 hover:text-white'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  MALE
                </button>
                <button
                  onClick={() => setGender('female')}
                  className={`py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    gender === 'female'
                      ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan shadow-[0_0_12px_rgba(0,229,255,0.15)]'
                      : 'border-white/5 bg-white/3 text-neutral-400 hover:border-white/10 hover:text-white'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  FEMALE
                </button>
              </div>
            </div>

            {/* Height Slider Sync */}
            <div className="mb-6">
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-neutral-400 font-semibold uppercase tracking-wider text-[10px]">HEIGHT</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Math.max(120, Math.min(Number(e.target.value), 250)))}
                    className="w-16 h-8 bg-neutral-900 border border-white/10 rounded-lg px-2 text-center text-xs font-bold text-white focus:outline-none focus:border-brand-cyan"
                  />
                  <span className="text-neutral-500 font-bold text-xs">CM</span>
                </div>
              </div>
              <input
                type="range"
                min="130"
                max="230"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
              />
            </div>

            {/* Weight Slider Sync */}
            <div className="mb-6">
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-neutral-400 font-semibold uppercase tracking-wider text-[10px]">WEIGHT</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(Math.max(30, Math.min(Number(e.target.value), 250)))}
                    className="w-16 h-8 bg-neutral-900 border border-white/10 rounded-lg px-2 text-center text-xs font-bold text-white focus:outline-none focus:border-brand-cyan"
                  />
                  <span className="text-neutral-500 font-bold text-xs">KG</span>
                </div>
              </div>
              <input
                type="range"
                min="40"
                max="160"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
              />
            </div>

            {/* Age Input Box */}
            <div>
              <span className="font-heading text-[10px] tracking-wider text-neutral-500 uppercase block mb-3 font-semibold">
                CHRONOLOGICAL AGE
              </span>
              <input
                type="number"
                min="18"
                max="85"
                value={age}
                onChange={(e) => setAge(Math.max(18, Math.min(Number(e.target.value), 85)))}
                className="w-full h-12 bg-neutral-900 border border-white/10 rounded-xl px-4 text-sm font-bold text-white focus:outline-none focus:border-brand-cyan"
              />
            </div>

          </div>

          {/* COLUMN 2: Dial Gauge Visualization & Program matches (Col Span 6) */}
          <div className="lg:col-span-6 p-6 md:p-8 bg-void-black/40 border border-white/5 rounded-2xl flex flex-col justify-between items-center">
            
            {/* 3D Gauge Circle */}
            <div className="relative w-48 h-28 flex items-center justify-center overflow-hidden mb-6">
              
              {/* SVG semi circle gauge background */}
              <svg className="w-full h-full absolute top-0" viewBox="0 0 200 100">
                {/* Gauge Background track */}
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                
                {/* Blue Underweight Segment (15 to 18.5 -> 17.5% of arc) */}
                <path
                  d="M 20 100 A 80 80 0 0 1 54 44"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="12"
                  opacity={bmi < 18.5 ? 1 : 0.25}
                />
                {/* Green Normal Segment (18.5 to 25 -> 32.5% of arc) */}
                <path
                  d="M 54 44 A 80 80 0 0 1 120 20"
                  fill="none"
                  stroke="#00E676"
                  strokeWidth="12"
                  opacity={bmi >= 18.5 && bmi < 25 ? 1 : 0.25}
                />
                {/* Orange Overweight Segment (25 to 30 -> 25% of arc) */}
                <path
                  d="M 120 20 A 80 80 0 0 1 162 50"
                  fill="none"
                  stroke="#FFAB00"
                  strokeWidth="12"
                  opacity={bmi >= 25 && bmi < 30 ? 1 : 0.25}
                />
                {/* Red Obese Segment (30 to 35 -> 25% of arc) */}
                <path
                  d="M 162 50 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="12"
                  opacity={bmi >= 30 ? 1 : 0.25}
                />
              </svg>

              {/* Dynamic rotating Needle */}
              <div
                className="absolute bottom-0 w-1 h-20 bg-white origin-bottom rounded-full shadow-lg transition-transform duration-500 ease-out z-20"
                style={{
                  transform: `rotate(${getNeedleRotation()}deg)`,
                  boxShadow: `0 0 10px ${zone.color}`
                }}
              />
              {/* Needle center anchor knob */}
              <div 
                className="absolute bottom-0 w-5 h-5 rounded-full border-4 border-void-black z-30 transition-colors duration-500" 
                style={{ backgroundColor: zone.color }}
              />

            </div>

            {/* BMI Numerical Outputs */}
            <div className="text-center mb-6">
              <div 
                className="font-oswald text-5xl md:text-6xl font-bold tracking-tight transition-colors duration-500 leading-none"
                style={{ color: zone.color }}
              >
                {bmi}
              </div>
              <div 
                className="font-heading text-xs font-bold tracking-[0.25em] uppercase mt-2 transition-colors duration-500"
                style={{ color: zone.color }}
              >
                {zone.label} REGISTERED
              </div>
            </div>

            {/* Tip block */}
            <div className="w-full bg-midnight/80 p-4 rounded-xl border border-white/5 text-xs text-neutral-300 leading-relaxed mb-6">
              <span className="font-heading font-bold text-[9px] text-brand-gold tracking-widest uppercase block mb-1">
                TACTICAL RECOMMENDATION
              </span>
              {zone.tip}
            </div>

            {/* Recommended Classes list cards */}
            <div className="w-full">
              <span className="font-heading text-[9px] tracking-widest text-neutral-500 uppercase block mb-3 font-semibold">
                MATCHED TARGET PROGRAMS
              </span>
              <div className="flex flex-col gap-2.5">
                {recommended.map(rec => (
                  <a
                    key={rec.id}
                    href="#programs"
                    className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/3 hover:bg-brand-cyan/10 hover:border-brand-cyan/20 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-3.5 h-3.5 text-brand-cyan" />
                      <span className="text-xs font-bold uppercase text-white tracking-wider">
                        {rec.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-heading font-semibold text-neutral-500 tracking-wider">
                      {rec.category.toUpperCase()} →
                    </span>
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
