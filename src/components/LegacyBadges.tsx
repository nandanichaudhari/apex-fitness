import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Sunrise, 
  Flame, 
  Moon, 
  Package, 
  Cpu, 
  ShieldAlert, 
  CheckCircle, 
  Lock, 
  Info, 
  ChevronRight,
  TrendingUp,
  Share2,
  Download,
  Copy,
  Check,
  X,
  Shield
} from 'lucide-react';

// Social media image card generator for Legacy Badges
export function generateBadgeShareImage(badge: LegacyBadge): string {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // 1. Solid background gradient (Deep Space Black to Dark Navy)
  const bgGrad = ctx.createRadialGradient(400, 400, 50, 400, 400, 600);
  bgGrad.addColorStop(0, '#090D16');
  bgGrad.addColorStop(1, '#020306');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 800, 800);

  // 2. Draw active badge glowing circle accent background
  const ambientGrad = ctx.createRadialGradient(400, 330, 20, 400, 330, 240);
  ambientGrad.addColorStop(0, badge.glowColor);
  ambientGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ambientGrad;
  ctx.beginPath();
  ctx.arc(400, 330, 240, 0, Math.PI * 2);
  ctx.fill();

  // 3. Cyberpunk laser grid system overlay
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.03)';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < 800; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 800);
    ctx.stroke();
  }
  for (let y = 0; y < 800; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(800, y);
    ctx.stroke();
  }

  // 4. Double frame with tactical cyber corner brackets
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(30, 30, 740, 740);

  ctx.strokeStyle = badge.color;
  ctx.lineWidth = 2.5;
  const bSize = 35;
  // Top-Left
  ctx.beginPath();
  ctx.moveTo(30 + bSize, 30);
  ctx.lineTo(30, 30);
  ctx.lineTo(30, 30 + bSize);
  ctx.stroke();

  // Top-Right
  ctx.beginPath();
  ctx.moveTo(770 - bSize, 30);
  ctx.lineTo(770, 30);
  ctx.lineTo(770, 30 + bSize);
  ctx.stroke();

  // Bottom-Left
  ctx.beginPath();
  ctx.moveTo(30 + bSize, 770);
  ctx.lineTo(30, 770);
  ctx.lineTo(30, 770 - bSize);
  ctx.stroke();

  // Bottom-Right
  ctx.beginPath();
  ctx.moveTo(770 - bSize, 770);
  ctx.lineTo(770, 770);
  ctx.lineTo(770, 770 - bSize);
  ctx.stroke();

  // Mini crosshair decals
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1;
  const drawCross = (cx: number, cy: number) => {
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy);
    ctx.lineTo(cx + 5, cy);
    ctx.moveTo(cx, cy - 5);
    ctx.lineTo(cx, cy + 5);
    ctx.stroke();
  };
  drawCross(50, 50);
  drawCross(750, 50);
  drawCross(50, 750);
  drawCross(750, 750);

  // 5. Header labels
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('APEX SECURITY NETWORKS // BIOMETRIC ACHIEVEMENT VAULT', 400, 75);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px "Space Grotesk", sans-serif';
  ctx.fillText('SECURED LEGACY MILESTONE PATCH', 400, 105);

  // Decorative barcode tickers
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  for (let i = 0; i < 40; i++) {
    const barWidth = i % 3 === 0 ? 3 : 1;
    ctx.fillRect(280 + i * 6, 122, barWidth, 10);
  }

  // 6. Large Central Badge Icon Drawing
  const badgeRadius = 90;
  const centerX = 400;
  const centerY = 330;

  // Outer safety circle
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(centerX, centerY, badgeRadius + 20, 0, Math.PI * 2);
  ctx.stroke();

  // Solid badge color ring
  ctx.strokeStyle = badge.color;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(centerX, centerY, badgeRadius, 0, Math.PI * 2);
  ctx.stroke();

  // Dark central backplate
  ctx.fillStyle = '#060A13';
  ctx.beginPath();
  ctx.arc(centerX, centerY, badgeRadius - 3, 0, Math.PI * 2);
  ctx.fill();

  // Draw specific glowing vectors inside
  ctx.shadowColor = badge.color;
  ctx.shadowBlur = 20;

  if (badge.id === 'badge-founder') {
    // Star
    ctx.fillStyle = '#FFAB00';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
      ctx.lineTo(centerX + 36 * Math.cos(angle), centerY + 36 * Math.sin(angle));
      const innerAngle = angle + Math.PI / 5;
      ctx.lineTo(centerX + 14 * Math.cos(innerAngle), centerY + 14 * Math.sin(innerAngle));
    }
    ctx.closePath();
    ctx.fill();
  } else if (badge.id === 'badge-dawn') {
    // Dawn sun over horizon
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(centerX - 35, centerY + 12);
    ctx.lineTo(centerX + 35, centerY + 12);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(centerX, centerY + 12, 22, Math.PI, 0, false);
    ctx.stroke();
    
    const rays = 5;
    for (let i = 0; i < rays; i++) {
      const angle = Math.PI + (i + 1) * Math.PI / (rays + 1);
      const startR = 26;
      const endR = 38;
      ctx.beginPath();
      ctx.moveTo(centerX + startR * Math.cos(angle), centerY + 12 + startR * Math.sin(angle));
      ctx.lineTo(centerX + endR * Math.cos(angle), centerY + 12 + endR * Math.sin(angle));
      ctx.stroke();
    }
  } else if (badge.id === 'badge-noon') {
    // Flame
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 35);
    ctx.lineTo(centerX + 30, centerY + 25);
    ctx.lineTo(centerX - 30, centerY + 25);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#FFAB00';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 10);
    ctx.lineTo(centerX + 15, centerY + 25);
    ctx.lineTo(centerX - 15, centerY + 25);
    ctx.closePath();
    ctx.fill();
  } else if (badge.id === 'badge-night') {
    // Moon
    ctx.fillStyle = '#8B5CF6';
    ctx.beginPath();
    ctx.arc(centerX - 8, centerY - 8, 28, -Math.PI / 4, 3 * Math.PI / 4, false);
    ctx.quadraticCurveTo(centerX + 10, centerY + 10, centerX + 12, centerY - 14);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = i * Math.PI / 2;
      ctx.lineTo(centerX + 18 + 7 * Math.cos(angle), centerY + 10 + 7 * Math.sin(angle));
      ctx.lineTo(centerX + 18 + 2 * Math.cos(angle + Math.PI / 4), centerY + 10 + 2 * Math.sin(angle + Math.PI / 4));
    }
    ctx.closePath();
    ctx.fill();
  } else if (badge.id === 'badge-gear') {
    // Octagonal box
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      ctx.lineTo(centerX + 30 * Math.cos(angle), centerY + 30 * Math.sin(angle));
    }
    ctx.closePath();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(centerX - 15, centerY - 15);
    ctx.lineTo(centerX + 15, centerY + 15);
    ctx.moveTo(centerX + 15, centerY - 15);
    ctx.lineTo(centerX - 15, centerY + 15);
    ctx.stroke();
  } else if (badge.id === 'badge-leaderboard') {
    // Net diagram
    ctx.strokeStyle = '#EC4899';
    ctx.lineWidth = 3;
    const nodes = [
      { x: centerX, y: centerY - 25 },
      { x: centerX - 25, y: centerY + 15 },
      { x: centerX + 25, y: centerY + 15 }
    ];
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    ctx.lineTo(nodes[1].x, nodes[1].y);
    ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.lineTo(nodes[0].x, nodes[0].y);
    ctx.stroke();
    
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#060A13';
      ctx.fill();
      ctx.stroke();
    });
  } else if (badge.id === 'badge-challenger') {
    // Drawn high-tech shield shape
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 32);
    ctx.lineTo(centerX + 26, centerY - 16);
    ctx.lineTo(centerX + 26, centerY + 14);
    ctx.quadraticCurveTo(centerX + 26, centerY + 32, centerX, centerY + 42);
    ctx.quadraticCurveTo(centerX - 26, centerY + 32, centerX - 26, centerY + 14);
    ctx.lineTo(centerX - 26, centerY - 16);
    ctx.closePath();
    ctx.stroke();

    // Core star or crosshair inside shield
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0; // Reset shadow

  // 7. Text details
  ctx.fillStyle = badge.color;
  ctx.font = 'bold 30px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(badge.name, 400, 485);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText(badge.title, 400, 520);

  // Description
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.font = '13px "Inter", sans-serif';
  const descWords = badge.description.split(' ');
  let line = '';
  let yPos = 550;
  const maxDescWidth = 600;
  for (let n = 0; n < descWords.length; n++) {
    const testLine = line + descWords[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxDescWidth && n > 0) {
      ctx.fillText(line, 400, yPos);
      line = descWords[n] + ' ';
      yPos += 18;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, 400, yPos);

  // 8. Milestone secured panel
  const milestoneY = yPos + 30;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(100, milestoneY, 600, 75, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#10B981';
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('STATUS: UNLOCKED MILESTONE SECURED ✓', 125, milestoneY + 25);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 13px "Inter", sans-serif';
  const milesWords = badge.milestone.split(' ');
  let mLine = '';
  let mYPos = milestoneY + 46;
  const maxMilesWidth = 550;
  for (let n = 0; n < milesWords.length; n++) {
    const testLine = mLine + milesWords[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxMilesWidth && n > 0) {
      ctx.fillText(mLine, 125, mYPos);
      mLine = milesWords[n] + ' ';
      mYPos += 18;
    } else {
      mLine = testLine;
    }
  }
  ctx.fillText(mLine, 125, mYPos);

  // 9. Hash Signature
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  const randomHash = Math.random().toString(16).slice(2, 10).toUpperCase();
  ctx.fillText(`VERIFIED BY APEX CENTRAL GRID // CODE-HASH: [${randomHash}]`, 400, 740);

  return canvas.toDataURL('image/png');
}

export interface LegacyBadge {
  id: string;
  name: string;
  title: string;
  description: string;
  milestone: string;
  lore: string;
  icon: React.ComponentType<any>;
  color: string;
  glowColor: string;
  unlocked: boolean;
}

interface LegacyBadgesProps {
  workoutSlot: string;
  addGear: boolean;
  addLeaderboard: boolean;
  isFounder: boolean;
  challengesCompletedCount?: number;
  onBadgeSelect?: (badge: LegacyBadge) => void;
  compact?: boolean;
}

export function getBadgeDefinitions(
  workoutSlot: string,
  addGear: boolean,
  addLeaderboard: boolean,
  isFounder: boolean,
  challengesCompletedCount: number = 0
): LegacyBadge[] {
  return [
    {
      id: 'badge-founder',
      name: 'APEX FOUNDER',
      title: 'FOUNDER ACCREDITATION',
      description: 'Authorized elite credentials to secure restricted lifetime membership ranks.',
      milestone: 'Enter a valid referral code (e.g., FOUNDER) during registration',
      lore: 'Reserved for early operatives who recognized the APEX network potential at inception. Grants absolute clearance.',
      icon: Award,
      color: '#FFAB00', // brand-gold
      glowColor: 'rgba(255, 171, 0, 0.4)',
      unlocked: isFounder
    },
    {
      id: 'badge-dawn',
      name: 'AURORA OPERATIVE',
      title: 'DAWN PATROL WINDOW',
      description: 'Dispatched during early dawn patrol hours to command the sunrise metabolic peak.',
      milestone: 'Select the 06:00 - 08:00 (DAWN PATROL) workout dispatch window',
      lore: 'Operatives who seize the dawn gain a 40% biological rhythm advantage over sleeping competitors.',
      icon: Sunrise,
      color: '#00E5FF', // brand-cyan
      glowColor: 'rgba(0, 229, 255, 0.4)',
      unlocked: workoutSlot.includes('DAWN PATROL')
    },
    {
      id: 'badge-noon',
      name: 'SOLAR COMMANDER',
      title: 'HIGH NOON WINDOW',
      description: 'Dispatched during High Noon Elite hours for maximum neuromuscular activation.',
      milestone: 'Select the 12:00 - 14:00 (HIGH NOON ELITE) workout dispatch window',
      lore: 'Harnessing peak day radiation levels to burn anaerobic thresholds into core metabolic muscle tissue.',
      icon: Flame,
      color: '#EF4444', // red
      glowColor: 'rgba(239, 68, 68, 0.4)',
      unlocked: workoutSlot.includes('HIGH NOON')
    },
    {
      id: 'badge-night',
      name: 'NIGHTSHIELD',
      title: 'NIGHT WARRIOR WINDOW',
      description: 'Dispatched during Night Warrior hours to secure high lactic threshold endurance.',
      milestone: 'Select the 18:00 - 20:00 (NIGHT WARRIOR) workout dispatch window',
      lore: 'Operating in absolute shadow density. When others sleep, the elite warrior builds cold oxygen recovery indexes.',
      icon: Moon,
      color: '#8B5CF6', // purple
      glowColor: 'rgba(139, 92, 246, 0.4)',
      unlocked: workoutSlot.includes('NIGHT WARRIOR')
    },
    {
      id: 'badge-gear',
      name: 'QUARTERMASTER',
      title: 'TACTICAL GEAR EQUIPPED',
      description: 'Equipped the full tactical rental suite for optimized physical biomechanics.',
      milestone: 'Enable the RENT TACTICAL GEAR inventory option before checkout',
      lore: 'Never enter the tactical arena under-equipped. Biometric gear suits protect core muscle integrity.',
      icon: Package,
      color: '#10B981', // emerald
      glowColor: 'rgba(16, 185, 129, 0.4)',
      unlocked: addGear
    },
    {
      id: 'badge-leaderboard',
      name: 'NET GRID SYNC',
      title: 'NEURAL LEADERBOARD LINK',
      description: 'Connected biometric recording systems to the secure APEX global stats net.',
      milestone: 'Enable the LOG TO GLOBAL APEX STATS tracking option before checkout',
      lore: 'Uploading physical benchmarks to the shared cloud grid proves operative authority and fosters leaderboard pressure.',
      icon: Cpu,
      color: '#EC4899', // pink
      glowColor: 'rgba(236, 72, 153, 0.4)',
      unlocked: addLeaderboard
    },
    {
      id: 'badge-challenger',
      name: 'CHALLENGE VETERAN',
      title: '30-DAY PROTOCOL INITIATED',
      description: 'Successfully joined and synced progress for a 30-day tactical physical protocol.',
      milestone: 'Join any 30-day fitness challenge and sync your daily progress to the Vault',
      lore: 'True strength is built through continuous grinding. Operatives who survive the 30-day trials earn absolute prestige.',
      icon: Shield,
      color: '#3B82F6', // Blue
      glowColor: 'rgba(59, 130, 246, 0.4)',
      unlocked: challengesCompletedCount > 0
    }
  ];
}

export default function LegacyBadges({
  workoutSlot,
  addGear,
  addLeaderboard,
  isFounder,
  challengesCompletedCount = 0,
  onBadgeSelect,
  compact = false
}: LegacyBadgesProps) {
  const badges = getBadgeDefinitions(workoutSlot, addGear, addLeaderboard, isFounder, challengesCompletedCount);
  const [selectedBadge, setSelectedBadge] = useState<LegacyBadge | null>(null);
  const [sharingBadge, setSharingBadge] = useState<LegacyBadge | null>(null);
  const [copied, setCopied] = useState(false);

  const unlockedCount = badges.filter(b => b.unlocked).length;

  const handleCopyText = (badge: LegacyBadge) => {
    const text = `🏆 APEX SECURITY SYSTEM RECORD // LEGACY MILESTONE UNLOCKED 🏆\n\nOperative Rank Badge: ${badge.name}\nMilestone Secured: ${badge.milestone}\nDescription: ${badge.description}\n\nSecure your credentials on the APEX network.`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCard = (badge: LegacyBadge) => {
    const dataUrl = generateBadgeShareImage(badge);
    const link = document.createElement('a');
    link.download = `${badge.id}-achievement-card.png`;
    link.href = dataUrl;
    link.click();
  };

  // Mini / Compact mode for direct stitching onto the digital ticket pass
  if (compact) {
    return (
      <div className="w-full flex flex-col items-center gap-2">
        <span className="text-[7.5px] font-mono tracking-[0.25em] text-neutral-500 uppercase font-black">
          SECURE LEGACY PATCHES ({unlockedCount}/{badges.length})
        </span>
        <div className="flex justify-center items-center gap-2">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                title={`${badge.name}: ${badge.unlocked ? 'UNLOCKED' : 'LOCKED'}`}
                className={`relative w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                  badge.unlocked
                    ? 'bg-void-black/90 cursor-pointer shadow-[0_0_8px_var(--glow)] hover:scale-110'
                    : 'bg-white/1 border-white/5 text-neutral-700 opacity-30'
                }`}
                style={{
                  borderColor: badge.unlocked ? badge.color : 'rgba(255,255,255,0.05)',
                  color: badge.unlocked ? badge.color : undefined,
                  ['--glow' as any]: badge.glowColor
                }}
              >
                <Icon className="w-4 h-4" />
                {badge.unlocked && (
                  <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-white rounded-full border border-void-black shadow-[0_0_4px_#fff]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-void-black/80 rounded-2xl border border-white/5 p-4 relative overflow-hidden flex flex-col justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
      {/* Background neon subtle gradient */}
      <div className="absolute top-0 left-1/4 w-32 h-32 rounded-full bg-brand-cyan/2 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-32 h-32 rounded-full bg-brand-gold/2 blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center mb-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
          <span className="font-heading text-[9px] tracking-widest text-neutral-400 font-extrabold uppercase">
            LEGACY BADGE INDEX
          </span>
        </div>
        <div className="flex items-center gap-1 bg-white/5 border border-white/5 rounded-lg px-2 py-0.5 font-mono text-[8px] text-neutral-400">
          <span className="text-brand-green font-bold">{unlockedCount}</span>
          <span className="text-neutral-600">/</span>
          <span>{badges.length} SECURED</span>
        </div>
      </div>

      <p className="font-sans text-[10px] text-neutral-400 leading-normal mb-4">
        Milestone patches baked as holographic security prints into your physical ticket records.
      </p>

      {/* Badges Grid */}
      <div className="grid grid-cols-6 gap-2 mb-4">
        {badges.map((badge) => {
          const Icon = badge.icon;
          const isSelected = selectedBadge?.id === badge.id;
          return (
            <button
              key={badge.id}
              type="button"
              onClick={() => {
                setSelectedBadge(badge);
                if (onBadgeSelect) onBadgeSelect(badge);
              }}
              className={`relative h-11 rounded-xl flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                badge.unlocked
                  ? 'bg-void-black/90 hover:scale-105 active:scale-95 shadow-[0_4px_12px_rgba(0,0,0,0.5)]'
                  : 'bg-white/1 border-white/5 text-neutral-700 hover:border-white/10'
              } ${isSelected ? 'border-white ring-1 ring-white/20 scale-105' : ''}`}
              style={{
                borderColor: isSelected 
                  ? '#ffffff' 
                  : badge.unlocked 
                  ? badge.color 
                  : 'rgba(255,255,255,0.05)',
                color: badge.unlocked ? badge.color : undefined
              }}
            >
              <Icon className={`w-5 h-5 transition-transform duration-300 ${isSelected ? 'scale-110' : ''}`} />
              
              {/* Unlock Indicator Badge */}
              {badge.unlocked && (
                <div className="absolute -top-1 -right-1 bg-brand-green rounded-full p-0.5 border border-void-black shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                  <CheckCircle className="w-1.5 h-1.5 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Badge Lore Details Display Panel */}
      <div className="min-h-[85px] bg-void-black/60 border border-white/5 rounded-xl p-3 relative overflow-hidden flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {selectedBadge ? (
            <motion.div
              key={selectedBadge.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="space-y-1.5"
            >
              <div className="flex justify-between items-center">
                <span className="font-heading text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5" style={{ color: selectedBadge.color }}>
                  <selectedBadge.icon className="w-3.5 h-3.5" />
                  {selectedBadge.name}
                </span>
                <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                  selectedBadge.unlocked 
                    ? 'bg-brand-green/20 text-brand-green border border-brand-green/30' 
                    : 'bg-neutral-800 text-neutral-500 border border-white/5'
                }`}>
                  {selectedBadge.unlocked ? 'UNLOCKED' : 'LOCKED'}
                </span>
              </div>
              <p className="font-sans text-[10px] text-white leading-relaxed">
                {selectedBadge.description}
              </p>
              <div className="pt-1.5 border-t border-white/5 mt-1.5 flex flex-col gap-1">
                <span className="font-mono text-[8px] text-neutral-500 uppercase block">
                  <span className="text-brand-cyan">MILESTONE:</span> {selectedBadge.milestone}
                </span>
                <span className="font-mono text-[8px] text-neutral-600 italic block leading-relaxed">
                  "{selectedBadge.lore}"
                </span>
              </div>

              {selectedBadge.unlocked && (
                <button
                  type="button"
                  onClick={() => setSharingBadge(selectedBadge)}
                  className="mt-2.5 w-full py-1.5 px-3 rounded-lg border border-brand-cyan/40 bg-brand-cyan/5 hover:bg-brand-cyan hover:text-void-black text-brand-cyan font-mono text-[8.5px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 shadow-[0_0_10px_rgba(0,229,255,0.1)] hover:shadow-[0_0_15px_rgba(0,229,255,0.25)] active:scale-95"
                >
                  <Share2 className="w-3 h-3 animate-pulse" />
                  SHARE ACHIEVEMENT CARD
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="default-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center py-2"
            >
              <Info className="w-5 h-5 text-neutral-600 mb-1.5" />
              <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider">
                SELECT A SECURITY PATCH IN THE VAULT FOR RECORD DETAILS
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cyberpunk Modal Backdrop and Share Dialogue */}
      <AnimatePresence>
        {sharingBadge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-black/95 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-midnight border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden shadow-2xl flex flex-col justify-between"
              style={{ borderLeft: `3px solid ${sharingBadge.color}` }}
            >
              {/* Outer corner frame brackets */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/25" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/25" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/25" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/25" />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSharingBadge(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Content Header */}
              <div className="mb-4">
                <span className="font-mono text-[9px] tracking-widest text-brand-cyan uppercase block mb-1">
                  SECURE DECENTRALIZED BROADCAST
                </span>
                <h3 className="font-display text-2xl text-white tracking-wide uppercase leading-none">
                  SHARE YOUR ACHIEVEMENT
                </h3>
              </div>

              {/* Image Card Canvas Preview */}
              <div className="w-full aspect-square bg-[#030712] rounded-xl border border-white/10 overflow-hidden flex items-center justify-center relative shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
                <img
                  src={generateBadgeShareImage(sharingBadge)}
                  alt={`${sharingBadge.name} Social Media Share Card`}
                  className="w-full h-full object-contain"
                />
                <div className="absolute bottom-3 left-3 bg-void-black/85 border border-white/5 rounded px-2 py-1 font-mono text-[7px] text-neutral-400 uppercase tracking-widest">
                  800x800 HIGH-RES PNG PREVIEW
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => handleDownloadCard(sharingBadge)}
                  className="py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-mono text-[10px] font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD CARD
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyText(sharingBadge)}
                  className={`py-2.5 px-4 rounded-xl border font-mono text-[10px] font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                    copied 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green' 
                      : 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan hover:bg-brand-cyan hover:text-void-black'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4 animate-bounce" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'COPIED!' : 'COPY TEXT'}
                </button>
              </div>

              {/* Share Advice Footer */}
              <div className="mt-4 text-center">
                <p className="font-mono text-[8px] text-neutral-500 uppercase leading-relaxed">
                  TIP: PROUDLY EXPOSE YOUR HIGH-RES SECURITY PATCH CREDENTIAL ON SOCIALS WITH <span className="text-brand-cyan">#APEXVAULT</span>
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
