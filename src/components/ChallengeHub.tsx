import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Shield, 
  Flame, 
  Sunrise, 
  CheckCircle2, 
  Zap, 
  Award, 
  Calendar, 
  RotateCcw, 
  UserCheck, 
  CloudLightning,
  Sparkles,
  Info,
  Droplet,
  Activity,
  Moon,
  TrendingUp,
  Check,
  Brain,
  Target
} from 'lucide-react';

export interface Challenge {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  accent: string;
  bgGlow: string;
  tasks: string[];
  type: 'strength' | 'conditioning' | 'recovery';
}

export interface MicroGoal {
  id: string;
  name: string;
  description: string;
  category: string;
  color: string;
  iconName: 'Droplet' | 'Activity' | 'Moon' | 'Flame';
}

export interface MicroGoalProgress {
  goalId: string;
  streak: number;
  lastCompletedDate: string | null;
}

export const PRESET_MICRO_GOALS: MicroGoal[] = [
  {
    id: 'hydration',
    name: 'HYDRATION SECURED',
    description: 'Infuse system with 4L premium mineralized water.',
    category: 'BIOCHEM',
    color: '#00E5FF',
    iconName: 'Droplet'
  },
  {
    id: 'mobility',
    name: 'KINETIC FLOW',
    description: 'Complete 15m deep joint range realignment.',
    category: 'NEURAL',
    color: '#10B981',
    iconName: 'Activity'
  },
  {
    id: 'circadian',
    name: 'CIRCADIAN SHIELD',
    description: 'Blackout all emitting monitors 60m before rest.',
    category: 'CIRCADIAN',
    color: '#8B5CF6',
    iconName: 'Moon'
  },
  {
    id: 'vagus',
    name: 'VAGAL COHERENCE',
    description: '10m parasympathetic box-breathing optimization.',
    category: 'PULSE',
    color: '#EC4899',
    iconName: 'Flame'
  }
];

export const PRESET_CHALLENGES: Challenge[] = [
  {
    id: 'apex-overload',
    name: 'APEX OVERLOAD',
    subtitle: '30-DAY STRENGTH & POWER',
    description: 'Neuromuscular shockwave conditioning. Multiplies raw force production, density recruitment, and structural skeletal armor.',
    accent: '#FFAB00', // Gold
    bgGlow: 'rgba(255, 171, 0, 0.15)',
    type: 'strength',
    tasks: [
      'Execute 100 heavy compound loads (Squat / Deadlift / Press)',
      'Neural Reactivity Plyometric Sprints (5 full cycles)',
      'Secure 120g premium structural protein blocks'
    ]
  },
  {
    id: 'dawn-reckoning',
    name: 'DAWN RECKONING',
    subtitle: '30-DAY CONDITIONING BLITZ',
    description: 'Fasted sunrise metabolic warfare. Amplifies VO2 Max ceiling limits, fast-twitch efficiency, and continuous vascular stamina.',
    accent: '#00E5FF', // Cyan
    bgGlow: 'rgba(0, 229, 255, 0.15)',
    type: 'conditioning',
    tasks: [
      'Sunrise Fasted Cardio Window (45 minutes active tempo)',
      'Five intervals of absolute maximum heart-rate sprint spikes',
      'Infuse biological system with 4 liters of high-mineral hydration'
    ]
  },
  {
    id: 'neural-flux',
    name: 'NEURAL FLUX',
    subtitle: '30-DAY MOBILITY & RESTORATION',
    description: 'Postural realignment and joint capsule lubrication. Restores kinetic freedom, dynamic flex index, and nervous system calm.',
    accent: '#10B981', // Green
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    type: 'recovery',
    tasks: [
      '30-minute deep joint capsule articulation & release sequence',
      'Spinal decompression & active posture extension holding (10m)',
      '10-minute parasympathetic vagus nerve box breathing sync'
    ]
  }
];

export interface ChallengeProgress {
  challengeId: string;
  startDate: string;
  completedDays: number[]; // Day numbers 1 to 30
  currentDayTasks: boolean[]; // length 3
  lastSyncedDate: string | null;
  status: 'active' | 'completed';
}

interface ChallengeHubProps {
  onSyncToVault: (unlockedChallengeCount: number) => void;
  playSuccessSound: () => void;
  playUnlockSound: () => void;
}

export default function ChallengeHub({ onSyncToVault, playSuccessSound, playUnlockSound }: ChallengeHubProps) {
  // Load state from local storage or empty defaults
  const [activeChallengeId, setActiveChallengeId] = useState<string | null>(() => {
    return localStorage.getItem('apex_active_challenge_id');
  });

  const [progressMap, setProgressMap] = useState<Record<string, ChallengeProgress>>(() => {
    const saved = localStorage.getItem('apex_challenges_progress_map');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {};
  });

  const [hoveredChallenge, setHoveredChallenge] = useState<string | null>(null);

  // Daily Micro-Goals State
  const todayStr = new Date().toLocaleDateString('sv');
  const yesterdayStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toLocaleDateString('sv');
  })();

  const [microGoalsState, setMicroGoalsState] = useState<Record<string, MicroGoalProgress>>(() => {
    const saved = localStorage.getItem('apex_micro_goals_state_map');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    const initial: Record<string, MicroGoalProgress> = {};
    PRESET_MICRO_GOALS.forEach(g => {
      initial[g.id] = {
        goalId: g.id,
        streak: 0,
        lastCompletedDate: null
      };
    });
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('apex_micro_goals_state_map', JSON.stringify(microGoalsState));
  }, [microGoalsState]);

  const handleToggleMicroGoal = (goalId: string) => {
    const current = microGoalsState[goalId] || { goalId, streak: 0, lastCompletedDate: null };
    const isCompletedToday = current.lastCompletedDate === todayStr;

    playSuccessSound();

    let newStreak = current.streak;
    let newLastCompletedDate: string | null = null;

    if (isCompletedToday) {
      // Uncheck today
      newStreak = Math.max(0, current.streak - 1);
      newLastCompletedDate = newStreak > 0 ? yesterdayStr : null;
    } else {
      // Check today
      if (current.lastCompletedDate === yesterdayStr) {
        newStreak = current.streak + 1;
      } else {
        newStreak = 1;
      }
      newLastCompletedDate = todayStr;

      // Sparkle/confetti burst
      const goalDef = PRESET_MICRO_GOALS.find(g => g.id === goalId);
      try {
        confetti({
          particleCount: 15,
          spread: 30,
          origin: { y: 0.85 },
          colors: [goalDef?.color || '#00E5FF', '#FFFFFF']
        });
      } catch (err) {}
    }

    setMicroGoalsState(prev => ({
      ...prev,
      [goalId]: {
        ...current,
        streak: newStreak,
        lastCompletedDate: newLastCompletedDate
      }
    }));
  };

  const handleResetMicroGoals = () => {
    if (window.confirm('RESET ALL DAILY MICRO-GOAL STREAKS BACK TO ZERO?')) {
      playSuccessSound();
      const initial: Record<string, MicroGoalProgress> = {};
      PRESET_MICRO_GOALS.forEach(g => {
        initial[g.id] = {
          goalId: g.id,
          streak: 0,
          lastCompletedDate: null
        };
      });
      setMicroGoalsState(initial);
    }
  };

  // Daily Tactical Check-in State
  const [tacticalState, setTacticalState] = useState<{
    streak: number;
    lastCompletedDate: string | null;
    readiness: 'optimal' | 'fatigued' | 'recovering';
    priority: string;
  }>(() => {
    const saved = localStorage.getItem('apex_tactical_checkin_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      streak: 0,
      lastCompletedDate: null,
      readiness: 'optimal',
      priority: 'NEURO-FOCUS'
    };
  });

  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [checkInProgress, setCheckInProgress] = useState(0);

  useEffect(() => {
    localStorage.setItem('apex_tactical_checkin_state', JSON.stringify(tacticalState));
  }, [tacticalState]);

  const handleTacticalCheckInSubmit = () => {
    if (isCheckingIn) return;
    
    playSuccessSound();
    setIsCheckingIn(true);
    setCheckInProgress(0);

    // Let's increment progress from 0 to 100 in steps to make a refined scanning/calibrating animation
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setCheckInProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        
        // Complete check-in logic
        setTacticalState(prev => {
          const isAlreadyCompletedToday = prev.lastCompletedDate === todayStr;
          if (isAlreadyCompletedToday) {
            // Already completed today, leave streak but refresh
            return {
              ...prev,
              lastCompletedDate: todayStr
            };
          }
          
          const wasCompletedYesterday = prev.lastCompletedDate === yesterdayStr;
          const newStreak = wasCompletedYesterday ? prev.streak + 1 : 1;
          
          return {
            ...prev,
            streak: newStreak,
            lastCompletedDate: todayStr
          };
        });

        setIsCheckingIn(false);
        playUnlockSound();

        // Sparkle burst
        try {
          confetti({
            particleCount: 35,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#00E5FF', '#10B981', '#ffffff']
          });
        } catch (e) {}
      }
    }, 40); // 20 steps of 5 = 100% in 800ms
  };

  const handleResetTacticalStreak = () => {
    if (window.confirm('RESET TACTICAL DAILY CHECK-IN STREAK BACK TO ZERO?')) {
      playSuccessSound();
      setTacticalState(prev => ({
        ...prev,
        streak: 0,
        lastCompletedDate: null
      }));
    }
  };

  // Sync to local storage on changes
  useEffect(() => {
    if (activeChallengeId) {
      localStorage.setItem('apex_active_challenge_id', activeChallengeId);
    } else {
      localStorage.removeItem('apex_active_challenge_id');
    }
  }, [activeChallengeId]);

  useEffect(() => {
    localStorage.setItem('apex_challenges_progress_map', JSON.stringify(progressMap));
    
    // Calculate how many completed/active challenges exist to sync with the parent Vault
    const completedOrActiveCount = (Object.values(progressMap) as ChallengeProgress[]).filter(
      p => p.completedDays.length > 0 || p.status === 'completed'
    ).length;
    
    onSyncToVault(completedOrActiveCount);
  }, [progressMap, onSyncToVault]);

  const handleJoinChallenge = (challengeId: string) => {
    playSuccessSound();
    
    const todayStr = new Date().toLocaleDateString();
    const newProgress: ChallengeProgress = {
      challengeId,
      startDate: todayStr,
      completedDays: [],
      currentDayTasks: [false, false, false],
      lastSyncedDate: null,
      status: 'active'
    };

    setProgressMap(prev => ({
      ...prev,
      [challengeId]: newProgress
    }));
    setActiveChallengeId(challengeId);

    // Blast tiny cyan particle burst for joining
    try {
      confetti({
        particleCount: 15,
        spread: 30,
        origin: { y: 0.8 },
        colors: ['#00E5FF', '#10B981']
      });
    } catch (err) {}
  };

  const handleToggleTask = (challengeId: string, taskIdx: number) => {
    const current = progressMap[challengeId];
    if (!current) return;

    playSuccessSound();

    const updatedTasks = [...current.currentDayTasks];
    updatedTasks[taskIdx] = !updatedTasks[taskIdx];

    setProgressMap(prev => ({
      ...prev,
      [challengeId]: {
        ...current,
        currentDayTasks: updatedTasks
      }
    }));
  };

  const handleSyncDayToVault = (challengeId: string) => {
    const current = progressMap[challengeId];
    if (!current) return;

    // Daily day is determined by completedDays length + 1
    const nextDayNum = current.completedDays.length + 1;
    if (nextDayNum > 30) return;

    playUnlockSound(); // Play heroic major arpeggio chime!

    const updatedCompletedDays = [...current.completedDays, nextDayNum];
    const isNowCompleted = updatedCompletedDays.length >= 30;

    setProgressMap(prev => ({
      ...prev,
      [challengeId]: {
        ...current,
        completedDays: updatedCompletedDays,
        currentDayTasks: [false, false, false], // Reset for the next day!
        lastSyncedDate: new Date().toLocaleDateString(),
        status: isNowCompleted ? 'completed' : 'active'
      }
    }));

    // Trigger full high-contrast celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#00E5FF', '#FFAB00', '#10B981', '#EC4899', '#8B5CF6']
      });
    } catch (err) {}
  };

  const handleAbandonChallenge = (challengeId: string) => {
    if (window.confirm('WARNING: ARE YOU SURE YOU WANT TO TERMINATE THIS 30-DAY BIOMETRIC TIMELINE? PROGRESS WILL BE LOST.')) {
      playSuccessSound();
      setActiveChallengeId(null);
      setProgressMap(prev => {
        const copy = { ...prev };
        delete copy[challengeId];
        return copy;
      });
    }
  };

  const activeChallenge = PRESET_CHALLENGES.find(c => c.id === activeChallengeId);
  const activeProgress = activeChallengeId ? progressMap[activeChallengeId] : null;

  return (
    <section id="challenges" className="py-24 relative bg-void-black border-t border-b border-white/5 overflow-hidden">
      {/* Abstract Grid Line Overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Decorative vertical rails */}
      <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent hidden md:block" />
      <div className="absolute right-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent hidden md:block" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20 text-center md:text-left">
          <span className="font-mono text-xs text-brand-cyan tracking-[0.25em] uppercase block mb-3">
            BIOMETRIC SECURE CHRONICLES
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            30-DAY FITNESS VAULT CHALLENGES
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-brand-cyan to-transparent mt-4 mb-4 mx-auto md:mx-0" />
          <p className="text-neutral-400 max-w-2xl text-xs md:text-sm uppercase tracking-wide leading-relaxed font-sans">
            Initiate high-density hormonal realignments. Complete your daily designated biometric tasks and physically sync progress directly into the secure cloud-encrypted APEX Vault.
          </p>
        </div>

        {/* Dashboard Frame Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: CHALLENGE SELECTOR OR ACTIVE DASHBOARD */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              {!activeChallengeId ? (
                // Challenge Selector Screen
                <motion.div
                  key="selector"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {PRESET_CHALLENGES.map((challenge) => {
                    const progress = progressMap[challenge.id];
                    const isCompleted = progress?.status === 'completed';
                    const icon = challenge.type === 'strength' ? Flame : challenge.type === 'conditioning' ? Sunrise : Shield;

                    return (
                      <motion.div
                        key={challenge.id}
                        onMouseEnter={() => setHoveredChallenge(challenge.id)}
                        onMouseLeave={() => setHoveredChallenge(null)}
                        className="relative rounded-2xl border border-white/5 bg-midnight/40 p-6 flex flex-col justify-between overflow-hidden group hover:border-white/10 transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.4)]"
                        style={{
                          boxShadow: hoveredChallenge === challenge.id 
                            ? `0 10px 30px -10px ${challenge.accent}1c, inset 0 1px 1px rgba(255,255,255,0.05)` 
                            : 'inset 0 1px 1px rgba(255,255,255,0.05)'
                        }}
                      >
                        {/* Glow backplates */}
                        <div 
                          className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-all duration-500"
                          style={{ 
                            backgroundColor: hoveredChallenge === challenge.id ? `${challenge.accent}1c` : 'transparent' 
                          }}
                        />

                        {/* Card Header */}
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div className="p-2.5 rounded-xl border border-white/5 bg-white/2 text-white group-hover:scale-110 transition-transform duration-300"
                                 style={{ color: challenge.accent }}>
                              {React.createElement(icon, { className: 'w-5 h-5' })}
                            </div>
                            <span className="font-mono text-[8px] border rounded px-1.5 py-0.5 uppercase tracking-widest"
                                  style={{ color: challenge.accent, borderColor: `${challenge.accent}40` }}>
                              {challenge.type}
                            </span>
                          </div>

                          <h3 className="font-display text-2xl text-white tracking-wide uppercase leading-tight mb-1">
                            {challenge.name}
                          </h3>
                          <p className="font-mono text-[8.5px] text-neutral-500 tracking-wider uppercase mb-3">
                            {challenge.subtitle}
                          </p>
                          <p className="font-sans text-[11px] text-neutral-400 uppercase tracking-wide leading-normal mb-6">
                            {challenge.description}
                          </p>
                        </div>

                        {/* Card Footer / Action */}
                        <div className="mt-4 pt-4 border-t border-white/5">
                          {isCompleted ? (
                            <div className="flex items-center gap-2 text-brand-green font-mono text-[9px] uppercase tracking-wider font-extrabold">
                              <CheckCircle2 className="w-4 h-4" />
                              CHALLENGE MET ✓ SECURED
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleJoinChallenge(challenge.id)}
                              className="w-full py-2.5 rounded-xl text-center font-mono text-[9.5px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer text-white border border-white/10 hover:text-void-black active:scale-95"
                              style={{
                                backgroundColor: hoveredChallenge === challenge.id ? challenge.accent : 'transparent',
                                borderColor: hoveredChallenge === challenge.id ? challenge.accent : 'rgba(255, 255, 255, 0.1)',
                                color: hoveredChallenge === challenge.id ? '#020306' : '#FFFFFF',
                                boxShadow: hoveredChallenge === challenge.id ? `0 4px 15px ${challenge.accent}40` : 'none'
                              }}
                            >
                              INITIATE PROTOCOL
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                // Active Challenge Progress Dashboard panel
                activeChallenge && activeProgress && (
                  <motion.div
                    key="active"
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.3 }}
                    className="relative rounded-2xl border border-white/5 bg-midnight/35 p-6 md:p-8 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_12px_40px_rgba(0,0,0,0.6)]"
                    style={{ borderLeft: `3px solid ${activeChallenge.accent}` }}
                  >
                    {/* Header bar of active protocol */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6 mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-mono text-[8px] text-brand-cyan tracking-widest uppercase">
                            ACTIVE BIOMETRIC PROTOCOL IN SEQUENCE
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
                        </div>
                        <h3 className="font-display text-3xl text-white tracking-wide uppercase leading-none">
                          {activeChallenge.name}
                        </h3>
                        <p className="font-mono text-[9px] text-neutral-500 tracking-wider uppercase mt-1">
                          STARTED: {activeProgress.startDate} // LAST SYNC: {activeProgress.lastSyncedDate || 'NEVER'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAbandonChallenge(activeChallenge.id)}
                          className="px-3 py-1.5 rounded-lg border border-red-500/20 hover:border-red-500/50 hover:bg-red-500/5 text-red-500 font-mono text-[8px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                        >
                          ABANDON TIMELINE
                        </button>
                      </div>
                    </div>

                    {/* Progress details & 30-Day Matrix Grid */}
                    <div className="space-y-6">
                      
                      {/* Big Digital Progress Bar */}
                      <div>
                        <div className="flex justify-between items-baseline mb-2 font-mono">
                          <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                            MATRIX SYNC COMPLETION INDEX:
                          </span>
                          <span className="text-xl font-bold tracking-tight" style={{ color: activeChallenge.accent }}>
                            {activeProgress.completedDays.length} / 30 DAYS SECURED ({Math.round((activeProgress.completedDays.length / 30) * 100)}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full bg-void-black border border-white/5 rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            className="h-full rounded-full"
                            style={{ backgroundColor: activeChallenge.accent }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(activeProgress.completedDays.length / 30) * 100}%` }}
                            transition={{ type: 'spring', damping: 20 }}
                          />
                        </div>
                      </div>

                      {/* Day 1 - 30 Micro Blocks Grid */}
                      <div>
                        <span className="font-mono text-[8.5px] text-neutral-400 tracking-wider uppercase block mb-3.5">
                          SECURED DAILY SECTORS:
                        </span>
                        <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
                          {Array.from({ length: 30 }).map((_, idx) => {
                            const dayNum = idx + 1;
                            const isSecured = activeProgress.completedDays.includes(dayNum);
                            const isToday = activeProgress.completedDays.length === idx;

                            return (
                              <div
                                key={dayNum}
                                className={`aspect-square rounded-lg border font-mono text-[9px] font-black flex items-center justify-center transition-all ${
                                  isSecured
                                    ? 'bg-brand-green/10 border-brand-green/30 text-brand-green shadow-[0_0_8px_rgba(16,185,129,0.1)]'
                                    : isToday
                                    ? 'bg-brand-cyan/5 border-brand-cyan/40 text-brand-cyan animate-pulse shadow-[0_0_10px_rgba(0,229,255,0.15)]'
                                    : 'bg-void-black/80 border-white/5 text-neutral-600'
                                }`}
                              >
                                D{dayNum}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* TODAY'S BIOMETRIC MISSION PANEL */}
                      {activeProgress.completedDays.length < 30 ? (
                        <div className="mt-8 p-5 rounded-xl border border-white/5 bg-void-black/60 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-cyan/2 rounded-full blur-2xl pointer-events-none" />
                          
                          <div className="flex justify-between items-baseline mb-4">
                            <span className="font-mono text-[9px] tracking-widest text-brand-cyan uppercase">
                              D{activeProgress.completedDays.length + 1} DAILY BIOMETRIC TELEMETRY
                            </span>
                            <span className="font-mono text-[8px] text-neutral-500 uppercase">
                              {activeProgress.currentDayTasks.filter(Boolean).length} / 3 TASKS RECORDED
                            </span>
                          </div>

                          <div className="space-y-3">
                            {activeChallenge.tasks.map((task, idx) => {
                              const isChecked = activeProgress.currentDayTasks[idx];
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => handleToggleTask(activeChallenge.id, idx)}
                                  className={`w-full p-3 rounded-lg border text-left font-mono text-[9.5px] uppercase tracking-wide flex items-center gap-3 transition-all cursor-pointer ${
                                    isChecked
                                      ? 'bg-brand-cyan/5 border-brand-cyan/30 text-white'
                                      : 'bg-white/1 border-white/5 text-neutral-400 hover:bg-white/2 hover:text-white'
                                  }`}
                                >
                                  <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                                    isChecked 
                                      ? 'border-brand-cyan bg-brand-cyan text-void-black' 
                                      : 'border-white/20 bg-transparent'
                                  }`}>
                                    {isChecked && <Zap className="w-2.5 h-2.5 fill-current" />}
                                  </div>
                                  <span className="flex-1 leading-snug">{task}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Synced Dispatch Action button */}
                          <div className="mt-6">
                            <button
                              type="button"
                              onClick={() => handleSyncDayToVault(activeChallenge.id)}
                              disabled={!activeProgress.currentDayTasks.every(Boolean)}
                              className={`w-full py-3 rounded-xl font-mono text-[10px] font-black uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-all duration-300 ${
                                activeProgress.currentDayTasks.every(Boolean)
                                  ? 'bg-brand-cyan text-void-black shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:scale-[1.02] cursor-pointer'
                                  : 'bg-white/2 border border-white/5 text-neutral-500 cursor-not-allowed opacity-50'
                              }`}
                            >
                              <CloudLightning className="w-4 h-4 animate-bounce" />
                              SYNC DAY {activeProgress.completedDays.length + 1} TO THE VAULT
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-8 p-6 rounded-xl border border-brand-green/30 bg-brand-green/5 text-center relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-green" />
                          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-brand-green" />
                          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-brand-green" />
                          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-green" />
                          
                          <Award className="w-10 h-10 text-brand-green mx-auto mb-3 animate-pulse" />
                          <h4 className="font-display text-2xl text-brand-green uppercase tracking-wide leading-none mb-1">
                            TIMELINE FULLY SECURED!
                          </h4>
                          <p className="font-mono text-[8.5px] text-white uppercase tracking-widest leading-relaxed">
                            CONGRATULATIONS OPERATIVE! YOU COMPLETED ALL 30 DAYS OF {activeChallenge.name}.
                          </p>
                        </div>
                      )}

                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT SIDE: VAULT SYNCHRONIZER METRIC CARD & DAILY MICRO-GOALS */}
          <div className="lg:col-span-4 space-y-6">
            <div className="relative rounded-2xl border border-white/5 bg-midnight/30 p-5 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
              {/* Corner crosshairs */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/20" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/20" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/20" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/20" />

              <div className="flex items-center gap-2 border-b border-white/5 pb-3.5 mb-4">
                <CloudLightning className="w-4 h-4 text-brand-cyan" />
                <span className="font-mono text-[9px] tracking-widest text-neutral-400 font-extrabold uppercase">
                  BIOMETRIC GRID FEED
                </span>
              </div>

              {/* Grid sync statuses */}
              <div className="space-y-4">
                
                {/* Active challenge summary */}
                <div className="bg-void-black/60 rounded-xl p-3.5 border border-white/5 text-left">
                  <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest block mb-1">
                     ACTIVE PROTOCOL:
                  </span>
                  {activeChallenge ? (
                    <div>
                      <span className="font-heading text-xs font-bold text-white uppercase block">
                        {activeChallenge.name}
                      </span>
                      <span className="font-mono text-[8.5px] text-brand-cyan uppercase tracking-wider block mt-0.5">
                        {activeProgress?.completedDays.length} / 30 SECURED
                      </span>
                    </div>
                  ) : (
                    <span className="font-mono text-[8.5px] text-neutral-500 uppercase block italic">
                      NO ACTIVE TIMELINES INITIATED
                    </span>
                  )}
                </div>

                {/* Grid sync health metric */}
                <div className="p-3.5 bg-void-black/60 rounded-xl border border-white/5 text-left">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest">
                      BIOMETRIC GRID STATUS:
                    </span>
                    <span className="font-mono text-[8px] font-black text-brand-cyan tracking-wider">
                      ONLINE
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping" />
                    <span className="font-mono text-[9px] text-neutral-300 uppercase font-semibold">
                      DECENTRALIZED SYNC ACTIVE
                    </span>
                  </div>
                </div>

                {/* Informational telemetry advice block */}
                <div className="p-3.5 bg-white/2 border border-white/5 rounded-xl flex gap-3 text-left">
                  <Info className="w-4.5 h-4.5 text-brand-cyan flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[8.5px] text-neutral-300 uppercase font-black block leading-none mb-1">
                      BIO-METRIC VAULT INTEGRITY
                    </span>
                    <p className="font-sans text-[9px] text-neutral-500 uppercase tracking-wider leading-relaxed">
                      Completing daily tasks triggers direct visual index calibrations. All recorded milestones persist safely within your secure sandbox record.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* DAILY TACTICAL CHECK-IN COMPONENT */}
            <div className="relative rounded-2xl border border-white/5 bg-midnight/30 p-5 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" id="daily-tactical-check-in-card">
              {/* Corner crosshairs */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/20" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/20" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/20" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/20" />

              <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-brand-green" />
                  <span className="font-mono text-[9px] tracking-widest text-neutral-400 font-extrabold uppercase">
                    DAILY TACTICAL CHECK-IN
                  </span>
                </div>
                
                {/* Reset Button */}
                <button
                  onClick={handleResetTacticalStreak}
                  title="Reset check-in streak"
                  className="p-1 text-neutral-500 hover:text-brand-green hover:bg-white/5 rounded transition-all cursor-pointer"
                  id="reset-tactical-streak-btn"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>

              {/* Status & Streak Display */}
              <div className="mb-4 flex items-center justify-between bg-void-black/50 p-3 rounded-xl border border-white/5">
                <div className="text-left">
                  <span className="font-mono text-[7px] text-neutral-500 uppercase tracking-widest block leading-none mb-1">
                    CURRENT STABILITY
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Flame className={`w-4 h-4 ${tacticalState.streak > 0 ? 'text-orange-500 animate-pulse fill-orange-500/10' : 'text-neutral-600'}`} />
                    <span className="font-heading text-xs font-black tracking-wide text-white uppercase">
                      {tacticalState.streak} DAY{tacticalState.streak !== 1 ? 'S' : ''} SECURED
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[7px] text-neutral-500 uppercase tracking-widest block leading-none mb-1">
                    STATUS TODAY
                  </span>
                  {tacticalState.lastCompletedDate === todayStr ? (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-brand-green/10 border border-brand-green/30 font-mono text-[7.5px] font-bold text-brand-green uppercase tracking-wider">
                      <span className="w-1 h-1 rounded-full bg-brand-green animate-ping" />
                      SECURED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 font-mono text-[7.5px] font-bold text-amber-500 uppercase tracking-wider">
                      PENDING
                    </span>
                  )}
                </div>
              </div>

              {/* Input section: Readiness & Priority */}
              <div className="space-y-4">
                <div className="text-left">
                  <label className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest block mb-2 font-bold">
                    [1] SYSTEM BIO-READINESS INPUT
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'optimal', label: 'OPTIMAL', color: 'border-brand-green bg-brand-green/5 text-brand-green', activeColor: 'bg-brand-green text-void-black font-black' },
                      { key: 'fatigued', label: 'FATIGUED', color: 'border-amber-500 bg-amber-500/5 text-amber-500', activeColor: 'bg-amber-500 text-void-black font-black' },
                      { key: 'recovering', label: 'RECOVERING', color: 'border-brand-cyan bg-brand-cyan/5 text-brand-cyan', activeColor: 'bg-brand-cyan text-void-black font-black' }
                    ].map((opt) => {
                      const isActive = tacticalState.readiness === opt.key;
                      return (
                        <button
                          key={opt.key}
                          onClick={() => !isCheckingIn && setTacticalState(prev => ({ ...prev, readiness: opt.key as any }))}
                          disabled={isCheckingIn}
                          className={`py-1.5 px-2 rounded-lg text-[8px] font-mono uppercase tracking-widest transition-all border cursor-pointer ${
                            isActive 
                              ? `${opt.activeColor} border-transparent shadow-[0_0_10px_rgba(255,255,255,0.05)]` 
                              : `${opt.color} hover:bg-white/5 border-white/10`
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="text-left">
                  <label className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest block mb-2 font-bold">
                    [2] CORE TACTICAL FOCUS DIRECTIVE
                  </label>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { name: 'NEURO-FOCUS', desc: 'Prioritize heavy neural drive & focus' },
                      { name: 'METABOLIC BOOST', desc: 'Accelerate system rate & sweat output' },
                      { name: 'KINETIC ALIGN', desc: 'Deep posture stability & range' },
                      { name: 'RECOVERY SHIELD', desc: 'Deep resting heart rate conservation' }
                    ].map((item) => {
                      const isActive = tacticalState.priority === item.name;
                      return (
                        <button
                          key={item.name}
                          onClick={() => !isCheckingIn && setTacticalState(prev => ({ ...prev, priority: item.name }))}
                          disabled={isCheckingIn}
                          className={`p-2 rounded-lg text-left transition-all border cursor-pointer ${
                            isActive
                              ? 'bg-brand-cyan/10 border-brand-cyan text-white shadow-[inset_0_0_8px_rgba(0,229,255,0.1)]'
                              : 'bg-void-black/40 border-white/5 hover:border-white/10 text-neutral-400'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[8.5px] font-bold uppercase tracking-widest">
                              {item.name}
                            </span>
                            {isActive && <Check className="w-3 h-3 text-brand-cyan" />}
                          </div>
                          <span className="font-sans text-[7.5px] text-neutral-500 uppercase tracking-wider block mt-0.5">
                            {item.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Confirm Action Button & refined UI Animation / Holographic scan progress */}
                <div className="pt-2">
                  {isCheckingIn ? (
                    <div className="p-3 bg-void-black rounded-xl border border-brand-cyan/20 relative overflow-hidden">
                      {/* Laser scanning line animation effect */}
                      <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        className="absolute left-0 right-0 h-0.5 bg-brand-cyan/50 shadow-[0_0_8px_#00E5FF] pointer-events-none"
                      />
                      
                      <div className="flex justify-between items-center mb-1 font-mono text-[7.5px] text-brand-cyan uppercase tracking-widest">
                        <span className="animate-pulse">
                          {checkInProgress < 35 && '✓ INITIATING BIO-SCANNER...'}
                          {checkInProgress >= 35 && checkInProgress < 70 && '⚡ CALIBRATING PROTOCOLS...'}
                          {checkInProgress >= 70 && '🔒 HARDENING CRYPTO-VAULT...'}
                        </span>
                        <span>{checkInProgress}%</span>
                      </div>
                      
                      <div className="h-1.5 w-full bg-midnight border border-white/10 rounded-full overflow-hidden p-0.5">
                        <div 
                          className="h-full rounded-full bg-brand-cyan transition-all duration-75"
                          style={{ width: `${checkInProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={handleTacticalCheckInSubmit}
                      className={`w-full py-2.5 px-4 rounded-xl font-mono text-[9px] font-black tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                        tacticalState.lastCompletedDate === todayStr
                          ? 'bg-brand-green/10 border-brand-green/30 text-brand-green hover:bg-brand-green/20'
                          : 'bg-brand-cyan text-void-black border-transparent shadow-[0_0_15px_rgba(0,229,255,0.2)] hover:scale-[1.01] hover:shadow-[0_0_25px_rgba(0,229,255,0.4)]'
                      }`}
                    >
                      <Brain className={`w-3.5 h-3.5 ${tacticalState.lastCompletedDate !== todayStr ? 'animate-bounce' : ''}`} />
                      {tacticalState.lastCompletedDate === todayStr 
                        ? 'OVERRIDE DAILY ALIGNMENT STATUS' 
                        : 'ENGAGE DAILY TACTICAL ALIGNMENT'}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* DAILY MICRO-GOALS COMPONENT */}
            <div className="relative rounded-2xl border border-white/5 bg-midnight/30 p-5 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" id="daily-micro-goals-card">
              {/* Corner crosshairs */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/20" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/20" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/20" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/20" />

              <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-cyan" />
                  <span className="font-mono text-[9px] tracking-widest text-neutral-400 font-extrabold uppercase">
                    DAILY MICRO-GOALS
                  </span>
                </div>
                
                {/* Reset Button */}
                <button
                  onClick={handleResetMicroGoals}
                  title="Reset all streaks"
                  className="p-1 text-neutral-500 hover:text-brand-cyan hover:bg-white/5 rounded transition-all cursor-pointer"
                  id="reset-streaks-btn"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>

              {/* Overall status completion indicator */}
              {(() => {
                const totalCount = PRESET_MICRO_GOALS.length;
                const completedCount = PRESET_MICRO_GOALS.filter(
                  g => microGoalsState[g.id]?.lastCompletedDate === todayStr
                ).length;
                const isAllDone = completedCount === totalCount;

                return (
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-1 font-mono text-[8px] text-neutral-400 uppercase tracking-wider">
                      <span>DAILY HABITS STABILITY:</span>
                      <span className={isAllDone ? "text-brand-green font-bold" : "text-brand-cyan"}>
                        {completedCount} / {totalCount} SECURED
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-void-black border border-white/5 rounded-full overflow-hidden p-0.5">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(completedCount / totalCount) * 100}%`,
                          backgroundColor: isAllDone ? '#10B981' : '#00E5FF' 
                        }}
                      />
                    </div>
                    
                    {isAllDone && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2.5 p-1.5 rounded bg-brand-green/10 border border-brand-green/30 text-center"
                      >
                        <span className="font-mono text-[7.5px] text-brand-green font-black uppercase tracking-widest block">
                          ★ SYSTEM BIO-STABILITY OPTIMIZED ★
                        </span>
                      </motion.div>
                    )}
                  </div>
                );
              })()}

              {/* Micro-goals List */}
              <div className="space-y-3">
                {PRESET_MICRO_GOALS.map((goal) => {
                  const state = microGoalsState[goal.id] || { goalId: goal.id, streak: 0, lastCompletedDate: null };
                  const isCompletedToday = state.lastCompletedDate === todayStr;

                  // Dynamic icon render inside mapping
                  const renderGoalIcon = (iconName: string, color: string) => {
                    const iconProps = { className: 'w-4 h-4', style: { color } };
                    switch (iconName) {
                      case 'Droplet': return <Droplet {...iconProps} />;
                      case 'Activity': return <Activity {...iconProps} />;
                      case 'Moon': return <Moon {...iconProps} />;
                      case 'Flame': return <Flame {...iconProps} />;
                      default: return <Sparkles {...iconProps} />;
                    }
                  };

                  return (
                    <div 
                      key={goal.id}
                      className={`p-3 rounded-xl border transition-all text-left relative overflow-hidden group ${
                        isCompletedToday 
                          ? 'bg-void-black/80 border-brand-cyan/20' 
                          : 'bg-void-black/40 border-white/5 hover:border-white/10'
                      }`}
                    >
                      {/* Subtle glow background for completed goals */}
                      <div 
                        className="absolute -top-6 -right-6 w-12 h-12 rounded-full blur-xl pointer-events-none transition-all"
                        style={{ backgroundColor: isCompletedToday ? `${goal.color}15` : 'transparent' }}
                      />

                      <div className="flex items-start justify-between gap-2 relative z-10">
                        <div className="flex items-start gap-2.5">
                          {/* Icon backdrop */}
                          <div 
                            className="p-1.5 rounded-lg border flex-shrink-0 mt-0.5"
                            style={{ 
                              backgroundColor: `${goal.color}08`, 
                              borderColor: `${goal.color}20` 
                            }}
                          >
                            {renderGoalIcon(goal.iconName, goal.color)}
                          </div>

                          <div>
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                              <span className="font-heading text-[10px] font-black text-white tracking-wide uppercase leading-tight">
                                {goal.name}
                              </span>
                              <span className="font-mono text-[7px] text-neutral-500 uppercase tracking-widest">
                                // {goal.category}
                              </span>
                            </div>
                            
                            <p className="font-sans text-[9px] text-neutral-400 uppercase tracking-wider leading-relaxed mt-0.5">
                              {goal.description}
                            </p>

                            {/* Streak Counter with flame indicator */}
                            <div className="flex items-center gap-1 mt-1.5">
                              <span className={`font-mono text-[8px] font-black uppercase tracking-widest flex items-center gap-1 ${
                                state.streak > 0 ? 'text-brand-cyan' : 'text-neutral-500'
                              }`}>
                                {state.streak > 0 ? (
                                  <>
                                    <Flame className="w-3 h-3 text-orange-500 animate-pulse fill-orange-500/10" />
                                    <span>{state.streak} DAY STREAK</span>
                                  </>
                                ) : (
                                  <span>NO RECENT STREAK</span>
                                )}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Check Action Button */}
                        <button
                          onClick={() => handleToggleMicroGoal(goal.id)}
                          className={`p-1 rounded-lg border transition-all cursor-pointer flex-shrink-0 ${
                            isCompletedToday
                              ? 'text-void-black shadow-[0_0_8px_rgba(0,229,255,0.25)]'
                              : 'bg-transparent border-white/10 text-neutral-400 hover:border-brand-cyan/40 hover:text-brand-cyan'
                          }`}
                          style={{
                            borderColor: isCompletedToday ? goal.color : undefined,
                            backgroundColor: isCompletedToday ? goal.color : undefined,
                            color: isCompletedToday ? '#020306' : undefined
                          }}
                          id={`micro-goal-toggle-${goal.id}`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
