import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, HelpCircle, Clock, Sparkles, Shield, Key } from 'lucide-react';

interface FAQItem {
  id: string;
  category: 'membership' | 'programs' | 'facility';
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'membership' | 'programs' | 'facility'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const faqData: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'facility',
      question: 'WHAT ARE THE FACILITY HOURS FOR THE APEX GRID?',
      answer: 'Our elite performance grid is fully accessible 24/7/365 for active members using secure digital QR code check-in. Professional coaching staff, biometric monitoring dispatch, and desk services are active from 05:00 to 22:00 daily.'
    },
    {
      id: 'faq-2',
      category: 'membership',
      question: 'ARE TRAINING PROGRAMS INCLUDED WITH MY BASE MEMBERSHIP?',
      answer: 'All active memberships grant full entry to the tactical schedule grid and standard group classes. Specialized 1-on-1 athletic coaching blocks, private medical diagnostics, and competitive championship masterclasses are booked separately through the APEX transaction gateway.'
    },
    {
      id: 'faq-3',
      category: 'programs',
      question: 'CAN I CHANGE MY WORKOUT DISPATCH WINDOW LATER?',
      answer: 'Yes, absolutely. Once your digital pass is provisioned, you can update your targeted dispatch window dynamically in your private dashboard. Changes can also be made instantly by presenting your ticket QR code at any physical terminal desk inside the arena.'
    },
    {
      id: 'faq-4',
      category: 'membership',
      question: 'IS THERE A CONTRACT OR LONG-TERM COMMITMENT REQUIRED?',
      answer: 'No long-term trap exists. We believe in ultimate operational freedom. Our memberships are available in flexible Month-to-Month blocks or optimized Annual Plans. You can suspend or cancel your active subscription with a 30-day notice.'
    },
    {
      id: 'faq-5',
      category: 'facility',
      question: 'DO YOU PROVIDE PROFESSIONAL TRAINING GEAR AND LOCKERS?',
      answer: 'Yes, APEX is fully provisioned. Secure digital lockers are free for all operatives. Premium and Founder tier members receive dedicated tactical locker vaults, clean training towels, premium pre/post-workout biometric nutrition shakes, and exclusive APEX athletic apparel.'
    },
    {
      id: 'faq-6',
      category: 'membership',
      question: 'HOW DO I ACTIVATE OR CHECK THE STATUS OF A FOUNDER CODE?',
      answer: 'During checkout, enter an authorized tactical key (e.g. FOUNDER, APEX2026, WARRIOR, VIP) in the Referral Code field. Once verified, Founder Status will be activated on your profile, baking premium digital badges and lifetime pricing discounts directly into your QR-coded tactical pass.'
    },
    {
      id: 'faq-7',
      category: 'programs',
      question: 'DO YOU HAVE PROGRAMS SPECIFICALLY FOR BEGINNERS?',
      answer: 'Absolutely. While the APEX brand represents peak output, our systems are architected for all progression stages. Classes like BASECAMP and RECON FOCUS are designed to program fundamental kinetic patterns and baseline cardiorespiratory capacity safely.'
    },
    {
      id: 'faq-8',
      category: 'facility',
      question: 'WHERE IS THE APEX ARENA LOCATED AND IS PARKING AVAILABLE?',
      answer: 'We are situated in the high-density tech sector of the city with dedicated secure underground parking for all active members. High-speed EV charging stations are available in the lower bay area for all members.'
    }
  ];

  const categories = [
    { id: 'all', label: 'ALL PARAMETERS', icon: Shield },
    { id: 'membership', label: 'MEMBERSHIPS', icon: Key },
    { id: 'programs', label: 'PROGRAMS & COACHING', icon: Sparkles },
    { id: 'facility', label: 'FACILITY & TECH', icon: Clock }
  ];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaq = faqData.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section 
      id="faq" 
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden border-t border-white/5"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-cyan/2 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 right-5 w-[300px] h-[300px] rounded-full bg-brand-gold/2 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold block mb-4">
            INFORMATION MATRIX
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase mb-6">
            FREQUENTLY ASKED <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-gold">QUESTIONS</span>
          </h2>
          <p className="font-sans text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Access immediate diagnostics on membership protocols, facility parameters, and specialized training programs below.
          </p>
        </div>

        {/* Search and Category Filter Grid */}
        <div className="space-y-6 mb-12">
          {/* Search bar */}
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="SEARCH THE APEX DATABASE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 bg-white/3 border border-white/10 rounded-xl pl-12 pr-4 text-xs font-heading font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-mono text-neutral-500 hover:text-white uppercase transition-colors"
              >
                clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id as any);
                    setOpenId(null);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-[10px] font-heading font-bold tracking-wider uppercase cursor-pointer transition-all duration-300 ${
                    isActive 
                      ? 'bg-brand-cyan text-void-black border-brand-cyan shadow-[0_0_15px_rgba(0,229,255,0.25)]' 
                      : 'bg-white/3 border-white/5 text-neutral-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQs List with Framer Motion Accordion and clean, responsive spacing */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredFaq.length > 0 ? (
              filteredFaq.map((item, index) => {
                const isOpen = openId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                      isOpen 
                        ? 'border-brand-cyan bg-midnight/80 shadow-[0_4px_25px_rgba(0,229,255,0.03)]' 
                        : 'border-white/5 bg-white/2 hover:bg-white/4 hover:border-white/10'
                    }`}
                  >
                    {/* Header trigger */}
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full text-left py-5 px-6 flex justify-between items-center gap-4 cursor-pointer focus:outline-none select-none"
                    >
                      <div className="flex items-center gap-3">
                        <HelpCircle className={`w-4 h-4 flex-shrink-0 transition-colors duration-300 ${isOpen ? 'text-brand-cyan' : 'text-neutral-500'}`} />
                        <span className={`font-heading text-xs md:text-sm font-bold tracking-wider uppercase transition-colors duration-300 ${isOpen ? 'text-white' : 'text-neutral-300'}`}>
                          {item.question}
                        </span>
                      </div>
                      <span className={`p-1.5 rounded-full border transition-all duration-300 ${
                        isOpen 
                          ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan rotate-180' 
                          : 'border-white/10 bg-white/3 text-neutral-400'
                      }`}>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    {/* Expandable Body Panel */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="px-6 pb-6 pt-1 border-t border-white/5 bg-void-black/30">
                            <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed pl-7">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 border border-dashed border-white/10 rounded-xl"
              >
                <p className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                  NO MATCHING PROTOCOLS FOUND IN DATA SLATE
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="mt-3 text-[10px] font-heading font-bold text-brand-cyan hover:underline uppercase tracking-wider"
                >
                  RESET FILTERS
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Security badge at bottom */}
        <div className="mt-12 flex justify-center items-center gap-2 text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
          <Shield className="w-3.5 h-3.5 text-neutral-600" />
          <span>APEX CLOUD DEPLOYED SECURITY SECURE-TRANSMISSION PROTOCOL</span>
        </div>

      </div>
    </section>
  );
}
