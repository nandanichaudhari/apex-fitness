import React, { useState } from 'react';
import { pricingPlans } from '../data';
import { PricingPlan } from '../types';
import { Check, Flame, Star, ShieldCheck } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (plan: PricingPlan, isAnnual: boolean) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [tilts, setTilts] = useState<{ [key: string]: string }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const y = e.clientY - rect.top; // y relative position
    const yNorm = (y / rect.height - 0.5) * 2; // -1 to 1

    // RotateX based on hover Y (cap at 4 degrees)
    const rotateX = -yNorm * 4;

    setTilts((prev) => ({
      ...prev,
      [id]: `perspective(1000px) rotateX(${rotateX}deg) scale(1.02)`
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTilts((prev) => ({
      ...prev,
      [id]: 'perspective(1000px) rotateX(0deg) scale(1)'
    }));
  };

  return (
    <section
      id="pricing"
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden"
    >
      {/* Background visual glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-brand-orange/2 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            PRICING OPTIONS
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            INVEST IN YOUR EMPIRE
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Select the tactical tier calibrated to your commitment level. No hidden fees. Cancel anytime.
          </p>

          {/* Monthly / Yearly Billing Toggle */}
          <div className="flex items-center gap-4 mt-12 bg-midnight/80 p-1.5 rounded-full border border-white/5 relative">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                !isAnnual
                  ? 'bg-brand-cyan text-void-black shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              MONTHLY BILLING
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center gap-2 ${
                isAnnual
                  ? 'bg-brand-cyan text-void-black shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              YEARLY COMMITMENT
              <span className="px-2 py-0.5 rounded-full bg-brand-gold text-void-black font-oswald text-[9px] font-bold tracking-normal">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid (3 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch select-none">
          {pricingPlans.map((plan) => {
            const price = isAnnual ? plan.priceYearly : plan.priceMonthly;
            const billingPeriod = isAnnual ? '/ year' : '/ month';
            const tiltStyle = tilts[plan.id] || 'perspective(1000px) rotateX(0deg) scale(1)';

            return (
              <div
                key={plan.id}
                onMouseMove={(e) => handleMouseMove(e, plan.id)}
                onMouseLeave={() => handleMouseLeave(plan.id)}
                className={`relative p-8 md:p-10 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 border ${
                  plan.isFeatured
                    ? 'border-brand-gold bg-brand-gold/5 shadow-[0_15px_30px_rgba(255,193,7,0.15)] md:scale-105 z-10 animate-[floatPopular_4s_ease-in-out_infinite]'
                    : 'border-white/5 bg-midnight/30 hover:border-brand-cyan/20'
                }`}
                style={{
                  transform: tiltStyle,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Popular Shimmer Ribbon for featured tier */}
                {plan.isFeatured && (
                  <div className="absolute top-0 right-0 overflow-hidden w-24 h-24 pointer-events-none z-10">
                    <div className="absolute top-4 -right-8 w-28 bg-brand-gold text-void-black font-heading text-[9px] font-extrabold tracking-widest text-center py-1.5 rotate-45 uppercase shadow-md animate-pulse">
                      RECOMMENDED
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      className="font-display text-2xl tracking-wider font-bold"
                      style={{ color: plan.accent }}
                    >
                      {plan.name}
                    </span>
                    {plan.id === 'starter' && <Flame className="w-5 h-5 text-brand-cyan opacity-80" />}
                    {plan.id === 'warrior' && <Star className="w-5 h-5 text-brand-gold fill-brand-gold" />}
                    {plan.id === 'legend' && <ShieldCheck className="w-5 h-5 text-brand-orange" />}
                  </div>

                  {/* Price Block */}
                  <div className="flex items-baseline gap-1 mt-6 mb-8 border-b border-white/5 pb-8">
                    <span className="font-oswald text-5xl md:text-6xl font-bold text-white tracking-tight">
                      ${price}
                    </span>
                    <span className="font-sans text-xs text-neutral-500 font-medium">
                      {billingPeriod}
                    </span>
                  </div>

                  {/* Features list */}
                  <div className="space-y-4 text-left">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs leading-relaxed text-neutral-400">
                        <span 
                          className="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5"
                          style={{ borderColor: plan.accent + '50', color: plan.accent }}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <p>{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="mt-12">
                  <button
                    onClick={() => onSelectPlan(plan, isAnnual)}
                    className={`w-full h-12 rounded-full font-sans font-extrabold text-xs uppercase tracking-[0.15em] border cursor-pointer transition-all duration-300 ${plan.accentClass}`}
                    id={`plan-${plan.id}-select-btn`}
                  >
                    CHOOSE {plan.name}
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes floatPopular {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}
