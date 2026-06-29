import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeBanner from './components/MarqueeBanner';
import About from './components/About';
import Programs from './components/Programs';
import EquipmentShowcase from './components/EquipmentShowcase';
import Trainers from './components/Trainers';
import BMICalculator from './components/BMICalculator';
import Pricing from './components/Pricing';
import Schedule from './components/Schedule';
import TransformationGallery from './components/TransformationGallery';
import Testimonials from './components/Testimonials';
import BlogHub from './components/BlogHub';
import ContactMap from './components/ContactMap';
import FAQ from './components/FAQ';
import VaultProgressChart from './components/VaultProgressChart';
import LegacyBadges from './components/LegacyBadges';
import ChallengeHub from './components/ChallengeHub';
import Footer from './components/Footer';

import { Program, Trainer, PricingPlan } from './types';
import { Sparkles, Calendar, CheckCircle2, ShoppingBag, X, Download } from 'lucide-react';

const playDigitalSound = (type: 'open' | 'success' | 'badge-unlock') => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    if (type === 'open') {
      // Snappy, modern sci-fi ascending pulse chime
      const now = ctx.currentTime;
      const notes = [587.33, 783.99, 1174.66]; // D5, G5, D6
      const durations = [0.08, 0.08, 0.15];
      
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        
        gain.gain.setValueAtTime(0, now + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.05 + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + durations[idx]);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + durations[idx]);
      });
    } else if (type === 'success') {
      // Premium, celebratory, lush high-tech chime chord
      const now = ctx.currentTime;
      // Elegant arpeggiated G major 7 / C major 9 feel notes:
      const notes = [523.25, 659.25, 783.99, 987.77, 1318.51]; // C5, E5, G5, B5, E6
      
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        // Use triangle for a softer, organic digital chime sound
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        
        // Add a subtle second frequency (harmonics/sine)
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(freq * 2, now + idx * 0.04);
        
        // Gain shaping
        const startTime = now + idx * 0.04;
        const duration = 1.2 - idx * 0.1; // staggered decay lengths
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.08, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        
        subGain.gain.setValueAtTime(0, startTime);
        subGain.gain.linearRampToValueAtTime(0.04, startTime + 0.02);
        subGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        subOsc.connect(subGain);
        subGain.connect(ctx.destination);
        
        osc.start(startTime);
        subOsc.start(startTime);
        
        osc.stop(startTime + duration);
        subOsc.stop(startTime + duration);
      });
    } else if (type === 'badge-unlock') {
      // Futuristic retro-synth heroic badge unlock fanfare
      const now = ctx.currentTime;
      const notes = [440.00, 554.37, 659.25, 880.00, 1108.73, 1318.51, 1760.00]; // A4, C#5, E5, A5, C#6, E6, A6 (Heroic A Major Arpeggio!)
      const durations = [0.1, 0.1, 0.1, 0.12, 0.12, 0.15, 0.3];
      
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle'; // triangle keeps it warm and clean, yet powerful
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        
        // Subtle filter for retro crispiness
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(freq * 1.5, now + idx * 0.06);
        filter.Q.setValueAtTime(1.0, now + idx * 0.06);

        const startTime = now + idx * 0.06;
        const duration = durations[idx];
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.1, startTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      });
    }
  } catch (e) {
    console.warn('Web Audio API not supported or blocked by browser policies.', e);
  }
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [cartCount, setCartCount] = useState(0);
  const [transaction, setTransaction] = useState<{
    type: 'program' | 'trainer' | 'pricing' | 'cart';
    title: string;
    description: string;
    accent: string;
    price?: number;
  } | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [isFounder, setIsFounder] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [workoutSlot, setWorkoutSlot] = useState('06:00 - 08:00 (DAWN PATROL)');
  const [addGear, setAddGear] = useState(true);
  const [addLeaderboard, setAddLeaderboard] = useState(true);
  const [confirmationCode, setConfirmationCode] = useState('');
  const [challengesCompletedCount, setChallengesCompletedCount] = useState(0);

  // Tracks unlocked badges to trigger specific sound cues on state change transitions
  const prevUnlockedRef = useRef<string[]>([]);
  const isInitialBadgeLoad = useRef(true);

  useEffect(() => {
    // Determine which badges are currently unlocked
    const currentUnlocked: string[] = [];
    if (isFounder) currentUnlocked.push('badge-founder');
    if (workoutSlot.includes('DAWN PATROL')) currentUnlocked.push('badge-dawn');
    if (workoutSlot.includes('HIGH NOON')) currentUnlocked.push('badge-noon');
    if (workoutSlot.includes('NIGHT WARRIOR')) currentUnlocked.push('badge-night');
    if (addGear) currentUnlocked.push('badge-gear');
    if (addLeaderboard) currentUnlocked.push('badge-leaderboard');
    if (challengesCompletedCount > 0) currentUnlocked.push('badge-challenger');

    if (isInitialBadgeLoad.current) {
      // Store initial unlocked state on mount to prevent unsolicited beeps
      prevUnlockedRef.current = currentUnlocked;
      isInitialBadgeLoad.current = false;
      return;
    }

    // Check if there are any newly unlocked badges that were previously locked
    const newlyUnlocked = currentUnlocked.filter(id => !prevUnlockedRef.current.includes(id));
    if (newlyUnlocked.length > 0) {
      playDigitalSound('badge-unlock');
      
      // Trigger a transient colorful burst/confetti effect
      try {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.8 },
          colors: ['#00E5FF', '#FFAB00', '#10B981', '#EC4899', '#8B5CF6']
        });
      } catch (err) {
        // silent fail
      }
    }

    prevUnlockedRef.current = currentUnlocked;
  }, [isFounder, workoutSlot, addGear, addLeaderboard, challengesCompletedCount]);

  const handleOpenJoinNow = () => {
    setTransaction({
      type: 'pricing',
      title: 'WARRIOR ACCREDITED TICKET',
      description: 'Get immediate access to APEX resources and professional team tracking.',
      accent: '#FFC107',
      price: 59
    });
  };

  const handleOpenVault = () => {
    playDigitalSound('open');
    if (!checkoutName) setCheckoutName('OPERATIVE_ALPHA');
    if (!checkoutEmail) setCheckoutEmail('operative_alpha@apex.net');
    if (!confirmationCode) setConfirmationCode('APX-9982-CHLNGE');
    
    setTransaction({
      type: 'cart',
      title: 'SECURED DIGITAL ACCESS VAULT',
      description: 'Your biometric profiles, achievements, and synced credentials record.',
      accent: '#10B981'
    });
    setCheckoutStep(3);
  };

  const handleCloseTransaction = () => {
    setTransaction(null);
    setCheckoutStep(1);
    setCheckoutSuccess(false);
    setCheckoutName('');
    setCheckoutEmail('');
    setReferralCode('');
    setIsFounder(false);
    setWorkoutSlot('06:00 - 08:00 (DAWN PATROL)');
    setAddGear(true);
    setAddLeaderboard(true);
    setConfirmationCode('');
  };

  const handleDownloadPass = () => {
    const qrCanvas = document.getElementById('hidden-qr-canvas') as HTMLCanvasElement;
    if (!qrCanvas) return;

    // Create custom high-res canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set dimensions for high-quality ticket card (600 width x 1000 height)
    canvas.width = 600;
    canvas.height = 1000;

    // 1. Draw Deep Cyber Background
    // Base dark color
    ctx.fillStyle = '#0B0F19';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines for tactical/sci-fi feeling
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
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

    // 2. Draw Decorative Cyber Framing
    // Accent lines and glow
    ctx.strokeStyle = '#00E5FF'; // brand-cyan
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Inner subtle border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    // Corner brackets
    const bracketSize = 25;
    ctx.strokeStyle = '#FFAB00'; // brand-gold
    ctx.lineWidth = 4;
    
    // Top-Left
    ctx.beginPath();
    ctx.moveTo(15, 15 + bracketSize);
    ctx.lineTo(15, 15);
    ctx.lineTo(15 + bracketSize, 15);
    ctx.stroke();

    // Top-Right
    ctx.beginPath();
    ctx.moveTo(canvas.width - 15 - bracketSize, 15);
    ctx.lineTo(canvas.width - 15, 15);
    ctx.lineTo(canvas.width - 15, 15 + bracketSize);
    ctx.stroke();

    // Bottom-Left
    ctx.beginPath();
    ctx.moveTo(15, canvas.height - 15 - bracketSize);
    ctx.lineTo(15, canvas.height - 15);
    ctx.lineTo(15 + bracketSize, canvas.height - 15);
    ctx.stroke();

    // Bottom-Right
    ctx.beginPath();
    ctx.moveTo(canvas.width - 15 - bracketSize, canvas.height - 15);
    ctx.lineTo(canvas.width - 15, canvas.height - 15);
    ctx.lineTo(canvas.width - 15, canvas.height - 15 - bracketSize);
    ctx.stroke();

    // 3. Draw Branding Header
    // "APEX ACADEMY"
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 32px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('APEX ACADEMY', canvas.width / 2, 85);

    // Subtitle
    ctx.fillStyle = '#00E5FF'; // brand-cyan
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.fillText('TACTICAL DISPATCH SECURED PASS', canvas.width / 2, 115);
    
    // Horizontal divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 145);
    ctx.lineTo(canvas.width - 40, 145);
    ctx.stroke();

    // 4. Draw Ticket Metadata / Details
    const startY = 195;
    const rowHeight = isFounder ? 55 : 62; // Adjust row height to fit when we have an extra field
    const details = [
      { label: 'PASS HOLDER ID / NAME', value: checkoutName.toUpperCase(), valColor: '#FFFFFF' },
      { label: 'COORDINATES / EMAIL', value: checkoutEmail.toLowerCase(), valColor: '#FFFFFF' },
      ...(isFounder ? [{ label: 'ACCOUNT TACTICAL RANK', value: 'FOUNDER STATUS [APEX CHAMPION]', valColor: '#FFAB00' }] : []),
      { label: 'DISPATCH WINDOW', value: workoutSlot.toUpperCase(), valColor: '#FFAB00' }, // brand-gold
      { label: 'GEAR STATUS', value: addGear ? 'PROVISIONED' : 'DECLINED', valColor: addGear ? '#00E5FF' : '#6B7280' },
      { label: 'GLOBAL STATS SYNC', value: addLeaderboard ? 'ACTIVE_SYNC' : 'LOCAL_ONLY', valColor: addLeaderboard ? '#00E5FF' : '#6B7280' },
      { label: 'TICKET BLOCK ID', value: confirmationCode, valColor: '#10B981' } // green
    ];

    details.forEach((item, index) => {
      const y = startY + index * rowHeight;
      
      // Draw Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(item.label, 50, y);

      // Draw Value
      ctx.fillStyle = item.valColor;
      ctx.font = 'bold 15px "Space Grotesk", sans-serif';
      ctx.fillText(item.value, 50, y + 24);

      // Draw horizontal sub-divider
      if (index < details.length - 1) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.beginPath();
        ctx.moveTo(40, y + 38);
        ctx.lineTo(canvas.width - 40, y + 38);
        ctx.stroke();
      }
    });

    // Divider before QR Code
    const qrDividerY = startY + details.length * rowHeight;
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, qrDividerY - 10);
    ctx.lineTo(canvas.width - 40, qrDividerY - 10);
    ctx.stroke();

    // 5. Draw QR Code area
    const qrSize = 160;
    const qrX = (canvas.width - qrSize) / 2;
    const qrY = qrDividerY + 20;

    // Draw QR white backing card
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);

    // Draw the actual QR Code image
    ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

    // QR Subtitle text
    ctx.fillStyle = '#10B981'; // green
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('[ SCAN PASS FOR SECURE ENTRY ]', canvas.width / 2, qrY + qrSize + 30);

    // 6. Draw Legacy Patches Section
    const badgesSectionY = qrY + qrSize + 55;
    
    // Horizontal divider
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, badgesSectionY);
    ctx.lineTo(canvas.width - 40, badgesSectionY);
    ctx.stroke();

    // Section title
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SECURE BIOMETRIC LEGACY PATCHES', canvas.width / 2, badgesSectionY + 20);

    // Drawing Badges
    const badgeSize = 42;
    const spacing = 16;
    const totalBadgesWidth = 6 * badgeSize + 5 * spacing;
    const startX = (canvas.width - totalBadgesWidth) / 2;
    const badgeCenterY = badgesSectionY + 52;

    const canvasBadges = [
      { id: 'badge-founder', shortLabel: 'FOUNDER', color: '#FFAB00', unlocked: isFounder },
      { id: 'badge-dawn', shortLabel: 'AURORA', color: '#00E5FF', unlocked: workoutSlot.includes('DAWN PATROL') },
      { id: 'badge-noon', shortLabel: 'SOLAR', color: '#EF4444', unlocked: workoutSlot.includes('HIGH NOON') },
      { id: 'badge-night', shortLabel: 'NIGHT', color: '#8B5CF6', unlocked: workoutSlot.includes('NIGHT WARRIOR') },
      { id: 'badge-gear', shortLabel: 'GEAR', color: '#10B981', unlocked: addGear },
      { id: 'badge-leaderboard', shortLabel: 'NET SYNC', color: '#EC4899', unlocked: addLeaderboard }
    ];

    canvasBadges.forEach((b, idx) => {
      const centerX = startX + idx * (badgeSize + spacing) + badgeSize / 2;
      
      // Draw outer badge container
      ctx.beginPath();
      ctx.arc(centerX, badgeCenterY, badgeSize / 2, 0, 2 * Math.PI);
      ctx.fillStyle = '#090D16';
      ctx.fill();
      
      if (b.unlocked) {
        // Glowing outline
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Dynamic decorative vector inside
        if (b.id === 'badge-founder') {
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
            ctx.lineTo(centerX + 8 * Math.cos(angle), badgeCenterY + 8 * Math.sin(angle));
            const innerAngle = angle + Math.PI / 5;
            ctx.lineTo(centerX + 3 * Math.cos(innerAngle), badgeCenterY + 3 * Math.sin(innerAngle));
          }
          ctx.closePath();
          ctx.fillStyle = '#FFAB00';
          ctx.fill();
        } else if (b.id === 'badge-dawn') {
          ctx.beginPath();
          ctx.arc(centerX, badgeCenterY + 2, 5, Math.PI, 0, false);
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#00E5FF';
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(centerX, badgeCenterY + 2, 1.5, 0, 2 * Math.PI);
          ctx.fillStyle = '#00E5FF';
          ctx.fill();
        } else if (b.id === 'badge-noon') {
          ctx.beginPath();
          ctx.moveTo(centerX, badgeCenterY - 7);
          ctx.lineTo(centerX + 6, badgeCenterY + 5);
          ctx.lineTo(centerX - 6, badgeCenterY + 5);
          ctx.closePath();
          ctx.fillStyle = '#EF4444';
          ctx.fill();
        } else if (b.id === 'badge-night') {
          ctx.beginPath();
          ctx.arc(centerX - 1.5, badgeCenterY - 1.5, 6, -Math.PI/4, 3*Math.PI/4, false);
          ctx.quadraticCurveTo(centerX + 2.5, badgeCenterY + 2.5, centerX + 3, badgeCenterY - 3);
          ctx.closePath();
          ctx.fillStyle = '#8B5CF6';
          ctx.fill();
        } else if (b.id === 'badge-gear') {
          ctx.beginPath();
          ctx.rect(centerX - 5, badgeCenterY - 5, 10, 10);
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#10B981';
          ctx.stroke();
        } else if (b.id === 'badge-leaderboard') {
          ctx.beginPath();
          ctx.arc(centerX, badgeCenterY, 3, 0, 2 * Math.PI);
          ctx.fillStyle = '#EC4899';
          ctx.fill();
          const angles = [0, Math.PI * 2 / 3, Math.PI * 4 / 3];
          angles.forEach(ang => {
            ctx.beginPath();
            ctx.moveTo(centerX, badgeCenterY);
            ctx.lineTo(centerX + 8 * Math.cos(ang), badgeCenterY + 8 * Math.sin(ang));
            ctx.strokeStyle = '#EC4899';
            ctx.lineWidth = 1;
            ctx.stroke();
          });
        }
      } else {
        // Locked / Dotted gray state
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX, badgeCenterY, badgeSize / 2, 0, 2 * Math.PI);
        ctx.stroke();
        
        // Draw a tiny lock dot
        ctx.beginPath();
        ctx.arc(centerX, badgeCenterY, 2, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.fill();
      }

      // Badge label
      ctx.fillStyle = b.unlocked ? '#FFFFFF' : 'rgba(255,255,255,0.2)';
      ctx.font = 'bold 7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.shortLabel, centerX, badgeCenterY + 34);
    });

    // 7. Draw Footer Tech Decals
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('APEX SYSTEMS AUTHENTIC RECORD - ALL RIGHTS RESERVED © 2026', canvas.width / 2, canvas.height - 45);

    // Download flow
    const link = document.createElement('a');
    link.download = `APEX_ACCESS_PASS_${confirmationCode}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleAddToCalendar = () => {
    // Determine tomorrow's date to make the event relevant and in the immediate future
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}${mm}${dd}`;

    // Extract start and end times from slot string (e.g., "06:00 - 08:00 (DAWN PATROL)")
    let startHour = '06';
    let startMin = '00';
    let endHour = '08';
    let endMin = '00';

    const timePattern = /(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})/;
    const match = workoutSlot.match(timePattern);
    if (match) {
      startHour = match[1];
      startMin = match[2];
      endHour = match[3];
      endMin = match[4];
    }

    // Extract name if available, e.g. "DAWN PATROL"
    const nameMatch = workoutSlot.match(/\(([^)]+)\)/);
    const slotName = nameMatch ? nameMatch[1] : 'TACTICAL TRAINING';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Apex Academy//Tactical Workout Dispatch//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `SUMMARY:APEX ACADEMY: ${slotName}`,
      `UID:${confirmationCode}@apex.academy`,
      'SEQUENCE:0',
      'STATUS:CONFIRMED',
      `DTSTART:${dateStr}T${startHour}${startMin}00`,
      `DTEND:${dateStr}T${endHour}${endMin}00`,
      `DESCRIPTION:Tactical Workout Dispatch Secured\\n\\nPass Holder: ${checkoutName}\\nTransaction ID: ${confirmationCode}\\nGear Status: ${addGear ? 'PROVISIONED' : 'DECLINED'}\\nGlobal Sync: ${addLeaderboard ? 'ACTIVE' : 'LOCAL'}\\nRank: ${isFounder ? '★ FOUNDER CHAMPION ★' : 'STANDARD OPERATIVE'}\\n\\nPrepare for arrival at the Apex Training Arena.`,
      'LOCATION:Apex Academy Tactical Arena',
      'TRANSP:OPAQUE',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    // Generate blob and download link
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');
    downloadLink.download = `APEX_WORKOUT_DISPATCH_${confirmationCode}.ics`;
    downloadLink.href = url;
    downloadLink.click();
    URL.revokeObjectURL(url);
  };

  // Reset checkout step when a new transaction is initiated
  useEffect(() => {
    if (transaction) {
      setCheckoutStep(1);
      setCheckoutSuccess(false);
      setConfirmationCode('');
      setReferralCode('');
      setIsFounder(false);
      playDigitalSound('open');
    }
  }, [transaction]);

  // Handle Scroll Spy to update active navigation links
  useEffect(() => {
    const sections = ['home', 'programs', 'equipment', 'trainers', 'bmi', 'pricing', 'schedule', 'transformations', 'testimonials', 'blog', 'faq', 'contact'];
    
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const onNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCart = () => {
    if (cartCount === 0) {
      setTransaction({
        type: 'cart',
        title: 'YOUR VAULT INVENTORY',
        description: 'You have no tickets or active subscriptions reserved. Select a plan or book an elite class block to populate your vault.',
        accent: '#FFAB00'
      });
    } else {
      setTransaction({
        type: 'cart',
        title: 'RESERVED ACCESS TICKETS',
        description: 'You have active classes and trainer blocks reserved under your browser session credentials.',
        accent: '#00E5FF',
        price: 59 // average warrior placeholder
      });
    }
  };

  // Shared booking handlers
  const handleBookProgram = (program: Program) => {
    setCartCount(prev => prev + 1);
    setTransaction({
      type: 'program',
      title: program.name,
      description: `Reserve your spot in active ${program.category} training class.`,
      accent: '#00E5FF'
    });
  };

  const handleBookTrainer = (trainer: Trainer) => {
    setCartCount(prev => prev + 1);
    setTransaction({
      type: 'trainer',
      title: `COACHING BLOCK: ${trainer.name}`,
      description: `Confirm 1-on-1 private scheduling session. Specialty: ${trainer.specialty}.`,
      accent: '#00E5FF'
    });
  };

  const handleSelectPlan = (plan: PricingPlan, isAnnual: boolean) => {
    setCartCount(prev => prev + 1);
    setTransaction({
      type: 'pricing',
      title: `${plan.name} MEMBERSHIP`,
      description: `Unlocking absolute access to APEX resources. Billed ${isAnnual ? 'Annually' : 'Monthly'}.`,
      accent: plan.accent,
      price: isAnnual ? plan.priceYearly : plan.priceMonthly
    });
  };

  const handleConfirmCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 1) {
      if (!checkoutName || !checkoutEmail) return;
      setCheckoutStep(2);
      return;
    }

    if (checkoutStep === 2) {
      setCheckoutSuccess(true);
      setCheckoutStep(3);
      setConfirmationCode('APEX-' + Math.floor(100000 + Math.random() * 900000));
      playDigitalSound('success');

      // Trigger an epic, celebratory multi-cannon confetti show
      // 1. Center burst
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00E5FF', '#FFAB00', '#FF3D00', '#00FFCC', '#FFFFFF']
      });

      // 2. Left side cannon
      setTimeout(() => {
        confetti({
          particleCount: 70,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.8 },
          colors: ['#00E5FF', '#FFAB00', '#00FFCC', '#FFFFFF']
        });
      }, 200);

      // 3. Right side cannon
      setTimeout(() => {
        confetti({
          particleCount: 70,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.8 },
          colors: ['#00E5FF', '#FFAB00', '#00FFCC', '#FFFFFF']
        });
      }, 400);
    }
  };

  return (
    <>
      {/* 1. Loader screen (Cinematic Entrance) */}
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* 2. Custom Cursor element */}
      <CustomCursor />

      {/* 3. Main Site Container */}
      <div 
        className={`relative w-full min-h-screen bg-void-black text-white font-sans overflow-x-hidden selection:bg-brand-cyan selection:text-void-black ${
          loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100 transition-opacity duration-1000'
        }`}
      >
        
        {/* Navigation Command Center */}
        <Navbar 
          activeSection={activeSection} 
          onNavigate={onNavigate} 
          cartCount={cartCount} 
          onOpenCart={handleOpenCart} 
          onOpenJoinNow={handleOpenJoinNow} 
          onOpenVault={handleOpenVault}
        />

        {/* Hero Section */}
        <Hero 
          onStartJourney={handleOpenJoinNow} 
          onViewSchedule={() => onNavigate('schedule')} 
        />

        {/* Energy Marquee Banner */}
        <MarqueeBanner />

        {/* Origin / About Section */}
        <About />

        {/* The Arsenal: Interactive Programs */}
        <Programs onBookClass={handleBookProgram} />

        {/* Interactive Equipment Showcase */}
        <EquipmentShowcase />

        {/* Meet the Architects: Trainers */}
        <Trainers onBookTrainer={handleBookTrainer} />

        {/* Biometric Assessment: BMI Calculator */}
        <BMICalculator />

        {/* Pricing tiers */}
        <Pricing onSelectPlan={handleSelectPlan} />

        {/* The Grid: Weekly Schedule */}
        <Schedule />

        {/* Challenge Hub: Join 30-day fitness challenges & sync to Vault */}
        <ChallengeHub 
          onSyncToVault={(count) => setChallengesCompletedCount(count)}
          playSuccessSound={() => playDigitalSound('success')}
          playUnlockSound={() => playDigitalSound('badge-unlock')}
        />

        {/* Proof of Power: Transformation Gallery */}
        <TransformationGallery />

        {/* The Voices: Testimonials */}
        <Testimonials />

        {/* Fuel Your Mind: Blog/Nutrition */}
        <BlogHub />

        {/* Sleek, drop-down FAQ Accordion */}
        <FAQ />

        {/* Contact form & Tactical Vector Map */}
        <ContactMap />

        {/* Editorial Footer */}
        <Footer />

      </div>

      {/* GLOBAL TRANSACTION CHECKOUT OVERLAY PANEL */}
      {transaction && (
        <div
          className="fixed inset-0 bg-black/90 z-[99999] flex items-center justify-center p-4 backdrop-blur-md animate-[fadeIn_0.25s_ease-out_forwards]"
          onClick={handleCloseTransaction}
        >
          <div
            className={`relative w-full ${checkoutStep === 3 ? 'max-w-xl' : 'max-w-md'} bg-midnight border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden shadow-2xl flex flex-col justify-between scale-95 transition-all duration-300 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.2)_forwards]`}
            onClick={(e) => e.stopPropagation()}
            style={{ borderLeft: `3px solid ${transaction.accent}` }}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseTransaction}
              className="absolute top-4 right-4 z-50 p-2 text-neutral-400 hover:text-brand-cyan border border-white/5 hover:border-brand-cyan/20 rounded-full cursor-pointer transition-colors"
              aria-label="Close transaction modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="w-4 h-4 text-brand-gold" />
                <span className="font-heading text-[10px] tracking-widest text-neutral-400 font-extrabold uppercase">
                  APEX TRANSACTION GATEWAY
                </span>
              </div>

              <h3 className="font-display text-3xl text-white tracking-wide uppercase leading-tight mb-2">
                {transaction.title}
              </h3>
              
              <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-6">
                {transaction.description}
              </p>

              {/* TACTICAL PROGRESS TRACKER */}
              <div className="mb-6 bg-void-black/40 p-4 rounded-xl border border-white/5">
                {/* Step labels */}
                <div className="flex justify-between items-center text-[9px] font-mono tracking-widest text-neutral-400 mb-2">
                  <span className={`font-bold transition-colors duration-300 ${checkoutStep >= 1 ? 'text-brand-cyan' : 'text-neutral-600'}`}>
                    01_IDENTITY
                  </span>
                  <span className={`font-bold transition-colors duration-300 ${checkoutStep >= 2 ? 'text-brand-gold' : 'text-neutral-600'}`}>
                    02_CONFIG
                  </span>
                  <span className={`font-bold transition-colors duration-300 ${checkoutStep >= 3 ? 'text-brand-green' : 'text-neutral-600'}`}>
                    03_SECURED
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="relative h-1.5 bg-void-black rounded-full overflow-hidden border border-white/5">
                  {/* Active fill */}
                  <div
                    className="absolute h-full transition-all duration-500 ease-out overflow-hidden"
                    style={{
                      width: checkoutStep === 1 ? '33.33%' : checkoutStep === 2 ? '66.66%' : '100%',
                      backgroundColor: checkoutStep === 1 ? '#00E5FF' : checkoutStep === 2 ? '#FFAB00' : '#10B981',
                      boxShadow: checkoutStep === 1 
                        ? '0 0 10px rgba(0, 229, 255, 0.5)' 
                        : checkoutStep === 2 
                        ? '0 0 10px rgba(255, 171, 0, 0.5)' 
                        : '0 0 10px rgba(16, 185, 129, 0.5)'
                    }}
                  >
                    {/* Travelling soft glow pulse laser light */}
                    <div 
                      className="absolute top-0 bottom-0 w-1/3 animate-glow-scan"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${
                          checkoutStep === 1 
                            ? 'rgba(255, 255, 255, 0.75)' 
                            : checkoutStep === 2 
                            ? 'rgba(255, 255, 255, 0.75)' 
                            : 'rgba(255, 255, 255, 0.75)'
                        }, transparent)`
                      }}
                    />
                  </div>
                </div>

                {/* Step indicators */}
                <div className="flex justify-between items-center mt-3">
                  <div className="flex items-center gap-1">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-mono font-bold transition-all duration-300 ${
                      checkoutStep > 1 
                        ? 'bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40' 
                        : checkoutStep === 1 
                        ? 'bg-brand-cyan text-void-black border border-brand-cyan font-extrabold animate-pulse' 
                        : 'bg-white/5 text-neutral-600 border border-white/5'
                    }`}>
                      {checkoutStep > 1 ? '✓' : '1'}
                    </div>
                    <span className="text-[8px] font-mono tracking-wider text-neutral-500">PROFILE</span>
                  </div>

                  <div className={`flex-1 h-[1px] mx-2 border-t border-dashed transition-colors duration-300 ${
                    checkoutStep >= 2 ? 'border-brand-gold/40' : 'border-neutral-800'
                  }`} />

                  <div className="flex items-center gap-1">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-mono font-bold transition-all duration-300 ${
                      checkoutStep > 2 
                        ? 'bg-brand-gold/20 text-brand-gold border border-brand-gold/40' 
                        : checkoutStep === 2 
                        ? 'bg-brand-gold text-void-black border border-brand-gold font-extrabold animate-pulse' 
                        : 'bg-white/5 text-neutral-600 border border-white/5'
                    }`}>
                      {checkoutStep > 2 ? '✓' : '2'}
                    </div>
                    <span className="text-[8px] font-mono tracking-wider text-neutral-500">DISPATCH</span>
                  </div>

                  <div className={`flex-1 h-[1px] mx-2 border-t border-dashed transition-colors duration-300 ${
                    checkoutStep >= 3 ? 'border-brand-green/40' : 'border-neutral-800'
                  }`} />

                  <div className="flex items-center gap-1">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-mono font-bold transition-all duration-300 ${
                      checkoutStep === 3 
                        ? 'bg-brand-green text-void-black border border-brand-green font-extrabold shadow-[0_0_8px_rgba(16,185,129,0.4)]' 
                        : 'bg-white/5 text-neutral-600 border border-white/5'
                    }`}>
                      {checkoutStep === 3 ? '✓' : '3'}
                    </div>
                    <span className="text-[8px] font-mono tracking-wider text-neutral-500">VAULT</span>
                  </div>
                </div>
              </div>

              {transaction.price !== undefined && checkoutStep < 3 && (
                <div className="bg-void-black/60 p-4 rounded-xl border border-white/5 flex justify-between items-center mb-6">
                  <span className="font-heading text-[10px] tracking-widest text-neutral-500 font-bold uppercase">
                    SECURE TOTAL DUE:
                  </span>
                  <span className="font-oswald text-2xl font-bold text-brand-gold tracking-wider">
                    ${transaction.price}
                  </span>
                </div>
              )}

              {/* Secure transaction checkout form */}
              <form onSubmit={handleConfirmCheckout} className="text-left">
                {checkoutStep === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-mono tracking-widest text-neutral-500 mb-1.5 uppercase font-bold">
                        CHAMBER REGISTRY NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={checkoutName}
                        onChange={(e) => setCheckoutName(e.target.value)}
                        placeholder="CHAMBER REGISTRY NAME"
                        className="w-full h-12 bg-white/3 border border-white/10 rounded-xl px-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono tracking-widest text-neutral-500 mb-1.5 uppercase font-bold">
                        SECURE EMAIL COORDINATES
                      </label>
                      <input
                        type="email"
                        required
                        value={checkoutEmail}
                        onChange={(e) => setCheckoutEmail(e.target.value)}
                        placeholder="SECURE_EMAIL_COORDINATES@EMAIL.COM"
                        className="w-full h-12 bg-white/3 border border-white/10 rounded-xl px-4 text-xs font-bold text-white uppercase tracking-wider focus:outline-none focus:border-brand-cyan focus:bg-white/5 placeholder-neutral-600 transition-all"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[9px] font-mono tracking-widest text-neutral-500 uppercase font-bold">
                          REFERRAL CODE (OPTIONAL)
                        </label>
                        {referralCode && (
                          <span className={`text-[8px] font-mono font-bold tracking-wider ${isFounder ? 'text-brand-gold animate-pulse' : 'text-neutral-500'}`}>
                            {isFounder ? '★ FOUNDER STATUS ACTIVE' : 'STANDARD STATUS'}
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        value={referralCode}
                        onChange={(e) => {
                          const val = e.target.value;
                          setReferralCode(val);
                          const normalized = val.trim().toUpperCase();
                          const validList = ['FOUNDER', 'APEX', 'APEX2026', 'APEX50', 'WARRIOR', 'VIP', 'VIP2026', 'CHAMPION'];
                          const matchesPattern = /^(APEX|FOUNDER)-\d{6}$/.test(normalized);
                          if (validList.includes(normalized) || matchesPattern) {
                            setIsFounder(true);
                          } else {
                            setIsFounder(false);
                          }
                        }}
                        placeholder="e.g. FOUNDER, APEX2026, WARRIOR"
                        className={`w-full h-12 bg-white/3 border rounded-xl px-4 text-xs font-bold uppercase tracking-wider focus:outline-none focus:bg-white/5 placeholder-neutral-600 transition-all ${
                          referralCode 
                            ? isFounder 
                              ? 'border-brand-gold text-brand-gold focus:border-brand-gold' 
                              : 'border-white/10 text-neutral-400 focus:border-neutral-500' 
                            : 'border-white/10 text-white focus:border-brand-cyan'
                        }`}
                      />
                      {referralCode && isFounder && (
                        <p className="text-[9px] text-brand-gold font-mono tracking-wider mt-1 uppercase font-bold animate-[fadeIn_0.2s_ease-out]">
                          ✓ VERIFIED TACTICAL DISPATCH KEY: FOUNDER EXCLUSIVES UNLOCKED
                        </p>
                      )}
                      {referralCode && !isFounder && (
                        <p className="text-[9px] text-neutral-500 font-mono tracking-wider mt-1 uppercase">
                          STANDARD CODE. TRY: FOUNDER, APEX2026, WARRIOR, VIP
                        </p>
                      )}
                    </div>

                    <p className="text-[10px] text-neutral-500 leading-relaxed text-center pt-2">
                      Input active registration logs. No credit card details are required. Next, customize your tactical schedule dispatch.
                    </p>

                    <div className="pt-4">
                      <button
                        type="button"
                        disabled={!checkoutName || !checkoutEmail}
                        onClick={() => {
                          if (checkoutName && checkoutEmail) {
                            setCheckoutStep(2);
                          }
                        }}
                        className={`w-full h-12 rounded-full flex items-center justify-center font-sans font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
                          checkoutName && checkoutEmail
                            ? 'bg-brand-cyan hover:bg-[#00c5db] text-void-black cursor-pointer shadow-[0_4px_15px_rgba(0,229,255,0.25)]'
                            : 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-white/5'
                        }`}
                      >
                        NEXT: CONFIGURE DISPATCH
                      </button>
                    </div>
                  </div>
                )}

                {checkoutStep === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-mono tracking-widest text-brand-gold mb-2.5 uppercase font-extrabold">
                        PREFERRED DISPATCH WINDOW
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {[
                          { label: '06:00 - 08:00', name: 'DAWN PATROL' },
                          { label: '12:00 - 14:00', name: 'HIGH NOON ELITE' },
                          { label: '18:00 - 20:00', name: 'NIGHT WARRIOR' },
                        ].map((slot) => {
                          const slotValue = `${slot.label} (${slot.name})`;
                          const isSelected = workoutSlot === slotValue;
                          return (
                            <button
                              key={slot.label}
                              type="button"
                              onClick={() => setWorkoutSlot(slotValue)}
                              className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all ${
                                isSelected
                                  ? 'bg-brand-gold/10 border-brand-gold text-brand-gold shadow-[0_0_10px_rgba(255,171,0,0.15)]'
                                  : 'bg-white/2 border-white/5 text-neutral-400 hover:border-white/10 hover:bg-white/4'
                              }`}
                            >
                              <div className="flex flex-col">
                                <span className="font-mono text-xs font-bold">{slot.label}</span>
                                <span className="text-[9px] text-neutral-500 tracking-wider uppercase font-bold">{slot.name}</span>
                              </div>
                              <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                isSelected ? 'border-brand-gold bg-brand-gold' : 'border-neutral-700'
                              }`}>
                                {isSelected && <div className="w-1.5 h-1.5 bg-void-black rounded-full" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono tracking-widest text-brand-gold mb-2 uppercase font-extrabold">
                        TACTICAL INVENTORY & LOGS
                      </label>
                      <div className="space-y-2">
                        {/* Gear checkbox */}
                        <label className="flex items-center gap-3 p-2.5 rounded-lg bg-white/2 border border-white/5 cursor-pointer hover:bg-white/4 transition-colors text-left">
                          <input
                            type="checkbox"
                            checked={addGear}
                            onChange={(e) => setAddGear(e.target.checked)}
                            className="rounded border-neutral-700 text-brand-gold focus:ring-brand-gold bg-void-black/80 w-4 h-4 cursor-pointer"
                          />
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">RENT TACTICAL GEAR</span>
                            <span className="text-[8px] text-neutral-500 uppercase">INCLUDED IN SUBSCRIPTION / FREE</span>
                          </div>
                        </label>

                        {/* Leaderboard checkbox */}
                        <label className="flex items-center gap-3 p-2.5 rounded-lg bg-white/2 border border-white/5 cursor-pointer hover:bg-white/4 transition-colors text-left">
                          <input
                            type="checkbox"
                            checked={addLeaderboard}
                            onChange={(e) => setAddLeaderboard(e.target.checked)}
                            className="rounded border-neutral-700 text-brand-gold focus:ring-brand-gold bg-void-black/80 w-4 h-4 cursor-pointer"
                          />
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">LOG TO GLOBAL APEX STATS</span>
                            <span className="text-[8px] text-neutral-500 uppercase">AUTO-SYNC DIGITAL AGENT RECORD</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep(1)}
                        className="w-1/3 h-12 bg-white/5 hover:bg-white/10 text-neutral-400 font-sans font-bold text-xs uppercase tracking-wider rounded-full border border-white/10 transition-all cursor-pointer"
                      >
                        BACK
                      </button>
                      <button
                        type="submit"
                        className="flex-1 h-12 bg-brand-gold hover:bg-[#ffb733] text-void-black font-sans font-bold text-xs uppercase tracking-[0.12em] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(255,171,0,0.25)]"
                      >
                        SUBMIT & LOCK IN
                      </button>
                    </div>
                  </div>
                )}

                {checkoutStep === 3 && (
                  <div className="space-y-6 text-center py-4 animate-[fadeIn_0.3s_ease-out]">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/30 text-brand-green mb-2 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <h4 className="font-display text-2xl text-brand-green tracking-wide uppercase mb-1">
                        VAULT ACQUISITION SECURED!
                      </h4>
                      <p className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                        TRANSACTION_ID: {confirmationCode}
                      </p>
                    </div>

                    {isFounder && (
                      <div className="mx-auto bg-brand-gold/10 border border-brand-gold/30 rounded-xl p-3 max-w-sm flex items-center gap-2.5 text-left justify-center shadow-[0_0_15px_rgba(255,171,0,0.15)] animate-pulse">
                        <Sparkles className="w-5 h-5 text-brand-gold flex-shrink-0" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">FOUNDER MEMBERSHIP GRANTED</p>
                          <p className="text-[8px] text-neutral-300 uppercase leading-relaxed">VIP privileges unlocked and badge baked into your secure ticket.</p>
                        </div>
                      </div>
                    )}

                    {/* Receipt summary card */}
                    <div className="bg-void-black/60 p-4 rounded-xl border border-white/5 text-left font-mono space-y-2 text-[10px] text-neutral-400">
                      <div className="flex justify-between border-b border-white/5 pb-1.5">
                        <span className="text-neutral-500 font-bold">RECIPIENT:</span>
                        <span className="text-white font-bold uppercase">{checkoutName}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1.5">
                        <span className="text-neutral-500 font-bold">COORDINATES:</span>
                        <span className="text-white font-bold select-all lowercase">{checkoutEmail}</span>
                      </div>
                      {isFounder && (
                        <div className="flex justify-between border-b border-white/5 pb-1.5 items-center">
                          <span className="text-brand-gold font-bold">TACTICAL RANK:</span>
                          <span className="bg-brand-gold/20 text-brand-gold px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider border border-brand-gold/30">
                            ★ FOUNDER MEMBER
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between border-b border-white/5 pb-1.5">
                        <span className="text-neutral-500 font-bold">DISPATCH TIMELINE:</span>
                        <span className="text-brand-gold font-bold uppercase">{workoutSlot}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1.5">
                        <span className="text-neutral-500 font-bold">GEAR RENTAL:</span>
                        <span className={addGear ? 'text-brand-cyan font-bold' : 'text-neutral-600'}>
                          {addGear ? 'PROVISIONED' : 'DECLINED'}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1.5">
                        <span className="text-neutral-500 font-bold">GLOBAL LEADERBOARD:</span>
                        <span className={addLeaderboard ? 'text-brand-cyan font-bold' : 'text-neutral-600'}>
                          {addLeaderboard ? 'ACTIVE_SYNC' : 'LOCAL_ONLY'}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="text-neutral-500 font-bold">STATUS:</span>
                        <span className="text-brand-green font-bold uppercase">SECURED_VAULT</span>
                      </div>
                    </div>

                    {/* D3-based Milestone Progress Chart */}
                    <VaultProgressChart />

                    {/* Interactive Legacy Badges Codex */}
                    <LegacyBadges
                      workoutSlot={workoutSlot}
                      addGear={addGear}
                      addLeaderboard={addLeaderboard}
                      isFounder={isFounder}
                      challengesCompletedCount={challengesCompletedCount}
                      onBadgeSelect={(badge) => playDigitalSound('open')}
                    />

                    {/* Dynamic QR Code Pass */}
                    <div className="flex flex-col items-center justify-center p-4 bg-void-black/80 rounded-xl border border-brand-green/30 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-brand-green" />
                      <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-brand-green" />
                      <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-brand-green" />
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-brand-green" />
                      
                      <div className="bg-white p-2 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.15)] mb-2.5">
                        <QRCodeSVG
                          value={`https://apex.academy/pass/${confirmationCode}`}
                          size={105}
                          bgColor="#FFFFFF"
                          fgColor="#000000"
                          level="M"
                        />
                      </div>
                      <span className="text-[8px] font-mono tracking-[0.25em] text-brand-green font-extrabold animate-pulse uppercase mb-4">
                        [ SCAN PASS FOR ENTRY ]
                      </span>

                      {/* Mini compact pass-icons for unlocked Legacy Patches */}
                      <div className="w-full border-t border-white/5 pt-3">
                        <LegacyBadges
                          workoutSlot={workoutSlot}
                          addGear={addGear}
                          addLeaderboard={addLeaderboard}
                          isFounder={isFounder}
                          challengesCompletedCount={challengesCompletedCount}
                          compact={true}
                        />
                      </div>
                    </div>

                    {/* Hidden QR Code Canvas used for high-res PNG pass generation */}
                    <div className="hidden" aria-hidden="true">
                      <QRCodeCanvas
                        id="hidden-qr-canvas"
                        value={`https://apex.academy/pass/${confirmationCode}`}
                        size={256}
                        bgColor="#FFFFFF"
                        fgColor="#000000"
                        level="H"
                      />
                    </div>

                    <p className="text-[10px] text-neutral-500 leading-relaxed max-w-sm mx-auto">
                      Your digital credential ticket has been locked into our database block under ID <span className="text-neutral-300 font-mono font-bold">{confirmationCode}</span>. Prepare for arrival.
                    </p>
                    
                    <div className="pt-2 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={handleDownloadPass}
                        className="w-full h-12 bg-brand-cyan hover:bg-[#00c5db] text-void-black font-sans font-bold text-xs uppercase tracking-[0.12em] rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(0,229,255,0.2)]"
                      >
                        <Download className="w-4 h-4" />
                        DOWNLOAD DIGITAL PASS (.PNG)
                      </button>

                      <button
                        type="button"
                        onClick={handleAddToCalendar}
                        className="w-full h-12 bg-white/5 hover:bg-white/10 text-white font-sans font-bold text-xs uppercase tracking-[0.12em] rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 border border-white/10 shadow-[0_4px_15px_rgba(255,255,255,0.02)]"
                      >
                        <Calendar className="w-4 h-4 text-brand-gold" />
                        ADD TO CALENDAR (.ICS)
                      </button>
                      
                      <button
                        type="button"
                        onClick={handleCloseTransaction}
                        className="w-full h-12 bg-neutral-800 hover:bg-neutral-700 text-white font-sans font-bold text-xs uppercase tracking-[0.15em] rounded-full flex items-center justify-center cursor-pointer transition-all border border-white/10"
                      >
                        DISMISS PORTAL
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      )}

      {/* Animation vectors */}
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
    </>
  );
}
