import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Quote, 
  Users, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  BookOpen, 
  Heart, 
  Layers, 
  HelpCircle, 
  Play, 
  ChevronRight, 
  Info, 
  Clock, 
  Megaphone 
} from 'lucide-react';

// ==========================================
// DATA SCHEMA (Color gradients configured as standard CSS styles)
// ==========================================
const CARDS_DATA = [
  {
    id: 1,
    title: "Scenario 1: Team Dilemma",
    gradient: "linear-gradient(135deg, #fbbf24, #f97316)",
    borderCol: "#fbbf24",
    textCol: "#fcd34d",
    badgeBg: "rgba(245, 158, 11, 0.2)",
    scenario: "Your friend commits a mistake that could bring criticism to your group. If you tell the truth, your friend may get into trouble. If you remain silent, the group may be blamed unfairly.",
    prompt: "What would you do? Explain your reasoning."
  },
  {
    id: 12,
    title: "Scenario 12: School Pride",
    gradient: "linear-gradient(135deg, #38bdf8, #2563eb)",
    borderCol: "#38bdf8",
    textCol: "#7dd3fc",
    badgeBg: "rgba(14, 165, 233, 0.2)",
    scenario: "A visitor unfairly blames your school for something that was not your institution's fault. You know the truth, but correcting the visitor publicly may embarrass them.",
    prompt: "How would you handle the situation?"
  },
  {
    id: 13,
    title: "Scenario 13: Resource Allocation",
    gradient: "linear-gradient(135deg, #34d399, #0d9488)",
    borderCol: "#34d399",
    textCol: "#6ee7b7",
    badgeBg: "rgba(16, 185, 129, 0.2)",
    scenario: "During a service activity, two needy people require help, but you have resources to assist only one of them immediately.",
    prompt: "How would you decide?"
  },
  {
    id: 14,
    title: "Scenario 14: Overcoming Grudges",
    gradient: "linear-gradient(135deg, #fb7185, #dc2626)",
    borderCol: "#fb7185",
    textCol: "#fca5a5",
    badgeBg: "rgba(244, 63, 94, 0.2)",
    scenario: "A classmate repeatedly behaves rudely toward you. One day that same classmate needs your help.",
    prompt: "What would you do?"
  },
  {
    id: 15,
    title: "Scenario 15: Leader's Burden",
    gradient: "linear-gradient(135deg, #a78bfa, #7c3aed)",
    borderCol: "#a78bfa",
    textCol: "#c4b5fd",
    badgeBg: "rgba(139, 92, 246, 0.2)",
    scenario: "You are leading a team. A decision that is best for the group is unpopular and may make some members unhappy.",
    prompt: "Would you choose popularity or responsibility? Explain your reasoning."
  },
  {
    id: 17,
    title: "Scenario 17: Exam Integrity",
    gradient: "linear-gradient(135deg, #fbbf24, #b45309)",
    borderCol: "#f59e0b",
    textCol: "#fde047",
    badgeBg: "rgba(245, 158, 11, 0.2)",
    scenario: "While returning to your hostel room, you overhear a group of senior students discussing a plan to use hidden chits during tomorrow's examination. They do not know that you heard their conversation. If you report it, the seniors may become angry with you. If you remain silent, unfair practices may take place.",
    prompt: "What would you do? Explain your reasoning."
  },
  {
    id: 18,
    title: "Scenario 18: Hostel Rules",
    gradient: "linear-gradient(135deg, #2dd4bf, #059669)",
    borderCol: "#2dd4bf",
    textCol: "#99f6e4",
    badgeBg: "rgba(45, 212, 191, 0.2)",
    scenario: "You notice some senior students secretly bringing outside food into the hostel even though hostel rules do not allow it. They invite you to join them and promise to share the food if you agree not to tell anyone.",
    prompt: "What would you do? Why?"
  },
  {
    id: 19,
    title: "Scenario 19: The Surprise Test",
    gradient: "linear-gradient(135deg, #22d3ee, #4f46e5)",
    borderCol: "#22d3ee",
    textCol: "#a5f3fc",
    badgeBg: "rgba(34, 211, 238, 0.2)",
    scenario: "Your close friend knows the answers to a surprise test and offers to tell you beforehand. Nobody is likely to find out.",
    prompt: "What would you do?"
  },
  {
    id: 20,
    title: "Scenario 20: Peer Pressure",
    gradient: "linear-gradient(135deg, #ef4444, #db2777)",
    borderCol: "#ef4444",
    textCol: "#fecaca",
    badgeBg: "rgba(239, 68, 68, 0.2)",
    scenario: "A senior whom you respect asks you to keep quiet about a rule violation because 'everyone does it.'",
    prompt: "Would you agree? Why or why not?"
  },
  {
    id: 21,
    title: "Scenario 21: Property Damage",
    gradient: "linear-gradient(135deg, #a855f7, #4338ca)",
    borderCol: "#a855f7",
    textCol: "#e9d5ff",
    badgeBg: "rgba(168, 85, 247, 0.2)",
    scenario: "You discover that a popular student leader has damaged school property. Many students admire this person and may not believe you if you speak up.",
    prompt: "What would you do?"
  },
  {
    id: 22,
    title: "Scenario 22: The Prank",
    gradient: "linear-gradient(135deg, #fb923c, #ef4444)",
    borderCol: "#fb923c",
    textCol: "#ffedd5",
    badgeBg: "rgba(251, 146, 60, 0.2)",
    scenario: "A group of students is planning a prank that seems funny at first but may embarrass a teacher or guest. They ask you to participate.",
    prompt: "What would you do?"
  },
  {
    id: 23,
    title: "Scenario 23: False Accusation",
    gradient: "linear-gradient(135deg, #4ade80, #0d9488)",
    borderCol: "#4ade80",
    textCol: "#bbf7d0",
    badgeBg: "rgba(74, 222, 128, 0.2)",
    scenario: "Your best friend breaks a hostel rule. Later, another student is wrongly accused of the same action.",
    prompt: "What would you do?"
  },
  {
    id: 24,
    title: "Scenario 24: Unfair Advantage",
    gradient: "linear-gradient(135deg, #3b82f6, #7c3aed)",
    borderCol: "#3b82f6",
    textCol: "#bfdbfe",
    badgeBg: "rgba(59, 130, 246, 0.2)",
    scenario: "You are part of a team that wins a competition. Afterwards, you learn that one member unfairly broke a rule, giving your team an advantage.",
    prompt: "What would you do?"
  }
];

const DISCUSSION_FLOW = [
  { step: "1", title: "Draw Card", desc: "Initiate the shuffle and select a teaching card.", icon: Layers, activeColor: "#fbbf24", colorBg: "rgba(251, 191, 36, 0.1)" },
  { step: "2", title: "One Minute Silence", desc: "Contemplate deeply on Raju's story and quote.", icon: Clock, activeColor: "#38bdf8", colorBg: "rgba(56, 189, 248, 0.1)" },
  { step: "3", title: "Trio Buzz Session", desc: "Form groups of three and brainstorm answers to the prompt.", icon: Users, activeColor: "#34d399", colorBg: "rgba(52, 211, 153, 0.1)" },
  { step: "4", title: "Share with the Class", desc: "Present your group's ideas and insights to everyone.", icon: Megaphone, activeColor: "#a78bfa", colorBg: "rgba(167, 139, 250, 0.1)" }
];

// ==========================================
// SOUND SYNTHESIS ENGINE (Web Audio API)
// ==========================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playShuffle() {
    if (this.muted) return;
    this.init();
    
    const now = this.ctx.currentTime;
    for (let i = 0; i < 15; i++) {
      const playTime = now + (i * 0.15);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(300 + (Math.sin(i) * 150) + (i * 20), playTime);
      osc.frequency.exponentialRampToValueAtTime(600 + (i * 10), playTime + 0.1);
      
      gain.gain.setValueAtTime(0.15, playTime);
      gain.gain.exponentialRampToValueAtTime(0.01, playTime + 0.1);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(playTime);
      osc.stop(playTime + 0.12);
    }
  }

  playImpact() {
    if (this.muted) return;
    this.init();
    
    const now = this.ctx.currentTime;
    
    // Deep Bass Sub-boom
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(150, now);
    subOsc.frequency.exponentialRampToValueAtTime(45, now + 0.5);
    
    subGain.gain.setValueAtTime(0.4, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    
    subOsc.connect(subGain);
    subGain.connect(this.ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.6);

    // Bright Sparkle Chime
    for (let i = 0; i < 4; i++) {
      const chimeOsc = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();
      
      chimeOsc.type = 'triangle';
      chimeOsc.frequency.setValueAtTime(800 + (i * 300), now);
      chimeOsc.frequency.exponentialRampToValueAtTime(1200 + (i * 100), now + 0.45);
      
      chimeGain.gain.setValueAtTime(0.08, now);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      
      chimeOsc.connect(chimeGain);
      chimeGain.connect(this.ctx.destination);
      chimeOsc.start(now);
      chimeOsc.stop(now + 0.5);
    }
  }

  playReset() {
    if (this.muted) return;
    this.init();
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.35);
    
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.4);
  }
}

const sounds = new SoundEngine();

export default function App() {
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'shuffling' | 'revealed'
  const [selectedCard, setSelectedCard] = useState(null);
  const [particles, setParticles] = useState([]);
  const [shake, setShake] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [lastSelectedIds, setLastSelectedIds] = useState([]);

  // Sync sound setting to sound engine
  useEffect(() => {
    sounds.muted = !soundOn;
  }, [soundOn]);

  const triggerSoundInit = () => {
    sounds.init();
  };

  // Trigger Chaotic Shuffle Sequence
  const handleStartShuffle = () => {
    triggerSoundInit();
    if (gameState === 'shuffling') return;

    setGameState('shuffling');
    setSelectedCard(null);
    setParticles([]);
    
    sounds.playShuffle();

    setTimeout(() => {
      let availableCards = CARDS_DATA.filter(c => !lastSelectedIds.includes(c.id));
      if (availableCards.length === 0) {
        availableCards = CARDS_DATA;
      }
      
      const chosen = availableCards[Math.floor(Math.random() * availableCards.length)];
      
      setLastSelectedIds(prev => {
        const next = [chosen.id, ...prev];
        if (next.length > 2) next.pop();
        return next;
      });

      setSelectedCard(chosen);
      setGameState('revealed');
      
      sounds.playImpact();
      setShake(true);
      setTimeout(() => setShake(false), 500);

      generateBurst();
    }, 2000);
  };

  // Reset Card Arena state
  const handleReset = () => {
    sounds.playReset();
    setGameState('idle');
    setSelectedCard(null);
    setParticles([]);
  };

  // Aliases for user template consistency
  const handleCloseCard = handleReset;
  const handleChooseCard = handleStartShuffle;

  // Generate Particle Array for Blast Impact
  const generateBurst = () => {
    const newParticles = Array.from({ length: 30 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 100 + Math.random() * 250;
      return {
        id: i,
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
        size: 6 + Math.random() * 12,
        color: `hsl(${Math.random() * 360}, 85%, 65%)`,
        duration: 0.8 + Math.random() * 0.8
      };
    });
    setParticles(newParticles);
  };

  return (
    <div className="custom-app-wrapper">
      
      {/* COMPREHENSIVE EMBEDDED CSS (Using custom styles designed specifically for a responsive landscape workspace) */}
      <style>{`
        /* Reset & Theme variables */
        .custom-app-wrapper {
          --bg-dark: #030712;
          --panel-bg: rgba(17, 24, 39, 0.7);
          --panel-border: rgba(55, 65, 81, 0.6);
          --accent-yellow: #fbbf24;
          --accent-amber: #f59e0b;
          --accent-orange: #ea580c;
          --text-bright: #f9fafb;
          --text-subtle: #d1d5db;
          --text-dark: #1f2937;
          --font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

          min-height: 100vh;
          background-color: var(--bg-dark);
          color: var(--text-bright);
          font-family: var(--font-sans);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow-x: hidden;
          box-sizing: border-box;
        }

        .custom-app-wrapper * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        /* Ambient Background Glow */
        .ambient-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }
        .glow-1 {
          position: absolute;
          top: 15%;
          left: 15%;
          width: 45vw;
          height: 45vw;
          background: rgba(99, 102, 241, 0.08);
          border-radius: 50%;
          filter: blur(120px);
        }
        .glow-2 {
          position: absolute;
          bottom: 15%;
          right: 15%;
          width: 50vw;
          height: 50vw;
          background: rgba(139, 92, 246, 0.08);
          border-radius: 50%;
          filter: blur(140px);
        }
        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 24px 24px;
          opacity: 0.8;
        }

        /* Header CSS */
        .app-header {
          position: relative;
          z-index: 10;
          width: 100%;
          padding: 1.25rem 2rem;
          border-bottom: 1px solid rgba(55, 65, 81, 0.5);
          background: rgba(3, 7, 18, 0.8);
          backdrop-filter: blur(12px);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .brand-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .brand-logo-glow-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .logo-ring-pulse {
          position: absolute;
          inset: -4px;
          background: linear-gradient(90deg, var(--accent-yellow), var(--accent-amber), var(--accent-orange));
          border-radius: 50%;
          filter: blur(4px);
          opacity: 0.75;
          animation: spin 12s linear infinite;
        }
        .logo-box {
          position: relative;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background: #0b0f19;
          border: 1px solid #374151;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .logo-title h1 {
          font-size: 1.5rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: linear-gradient(to right, #fef08a, var(--accent-yellow), var(--accent-orange));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .logo-title p {
          font-size: 0.75rem;
          color: #9ca3af;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-top: 0.1rem;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        /* Buttons */
        .btn-action {
          padding: 0.65rem 1.2rem;
          border-radius: 0.75rem;
          border: 1px solid #374151;
          background: rgba(17, 24, 39, 0.8);
          color: var(--text-bright);
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-action:hover {
          background: rgba(31, 41, 55, 0.9);
          border-color: #4b5563;
        }
        .btn-action.active-amber {
          background: rgba(245, 158, 11, 0.12);
          border-color: rgba(245, 158, 11, 0.4);
          color: #fcd34d;
        }
        .btn-action.active-yellow {
          background: rgba(17, 24, 39, 0.8);
          border-color: rgba(251, 191, 36, 0.5);
          color: var(--accent-yellow);
        }

        /* Main Workspace Grid */
        .main-workspace {
          flex: 1;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 2rem 1.5rem;
          display: grid;
          grid-template-columns: 3fr 1fr;
          gap: 2rem;
          position: relative;
          z-index: 10;
        }

        /* Left Interactive Card Stage */
        .arena-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          min-height: 60vh;
          gap: 1.5rem;
        }
        .interactive-stage-container {
          width: 100%;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          min-height: 420px;
        }

        /* Card Silhouettes Arena */
        .idle-card-bowl {
          width: 100%;
          height: 100%;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 1.25rem;
          max-width: 820px;
        }
        .card-back-wrapper {
          position: relative;
          cursor: pointer;
        }
        .card-back-frame {
          width: 135px;
          height: 200px;
          border-radius: 1rem;
          background: linear-gradient(180deg, #0f172a, #0c0a09);
          border: 1px solid rgba(75, 85, 99, 0.7);
          padding: 0.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 15px 30px -10px rgba(0, 0, 0, 0.5);
          position: relative;
          overflow: hidden;
          transition: border-color 0.25s, transform 0.2s;
        }
        .card-back-frame:hover {
          border-color: rgba(251, 191, 36, 0.6);
        }
        .inner-gold-line {
          position: absolute;
          inset: 6px;
          border-radius: 0.75rem;
          border: 1px solid rgba(55, 65, 81, 0.7);
          pointer-events: none;
          transition: border-color 0.25s;
        }
        .card-back-frame:hover .inner-gold-line {
          border-color: rgba(251, 191, 36, 0.25);
        }
        .card-back-mandala-center {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.1;
          transition: opacity 0.25s;
        }
        .card-back-frame:hover .card-back-mandala-center {
          opacity: 0.2;
        }
        .mandala-dash-ring {
          width: 4.5rem;
          height: 4.5rem;
          border-radius: 50%;
          border: 3px dashed var(--accent-yellow);
          animation: spin 30s linear infinite;
        }
        .card-back-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 5;
        }
        .card-back-header span {
          font-family: monospace;
          font-size: 0.6rem;
          letter-spacing: 0.15em;
          color: #6b7280;
        }
        .card-back-center-icon-stack {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
          text-align: center;
          z-index: 5;
          margin: auto 0;
        }
        .card-back-icon-well {
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 50%;
          background: rgba(31, 41, 55, 0.9);
          border: 1px solid #4b5563;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s;
        }
        .card-back-frame:hover .card-back-icon-well {
          background: rgba(251, 191, 36, 0.1);
          border-color: rgba(251, 191, 36, 0.3);
        }
        .card-back-icon-well svg {
          color: #6b7280;
          transition: color 0.25s;
          width: 1rem;
          height: 1rem;
        }
        .card-back-frame:hover .card-back-icon-well svg {
          color: var(--accent-yellow);
        }
        .card-back-center-icon-stack p {
          font-size: 0.6rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 700;
          color: #6b7280;
          transition: color 0.25s;
        }
        .card-back-frame:hover .card-back-center-icon-stack p {
          color: #e5e7eb;
        }
        .card-back-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 5;
        }
        .card-back-footer span {
          font-size: 0.5rem;
          font-weight: 700;
          color: #4b5563;
        }
        .card-back-footer-dot {
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 50%;
          background: #374151;
          transition: background-color 0.25s;
        }
        .card-back-frame:hover .card-back-footer-dot {
          background-color: rgba(251, 191, 36, 0.8);
        }

        /* Shuffle State UI */
        .shuffling-container {
          position: relative;
          width: 100%;
          height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .shuffling-card-dummy {
          position: absolute;
          width: 140px;
          height: 210px;
          border-radius: 1rem;
          background: linear-gradient(135deg, #0f172a, #1e1b4b);
          border: 1px solid rgba(251, 191, 36, 0.35);
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        }
        .shuffling-card-dummy .sparkle-icon {
          color: var(--accent-yellow);
        }

        /* ----------------------------------------------------
           NEW DYNAMIC LANDSCAPE REVEAL CARDS (Tailwindless Setup)
           ---------------------------------------------------- */
        .revealed-card-container {
          max-width: 850px;  /* Widened to force a modern landscape layout */
          width: 92%;
          display: flex;
          flex-direction: column;
          gap: 22px;
          padding: 35px;
          border-radius: 16px;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.8);
          position: relative;
          overflow: hidden;
        }
        .scenario-body-text {
          font-size: 1.3rem;
          line-height: 1.6;
          color: #f3f4f6;
          font-style: normal; /* Straight text for narrative scenarios */
        }
        .think-prompt-box {
          background: rgba(255, 255, 255, 0.06);
          border-left: 4px solid #f59e0b;
          padding: 16px 20px;
          border-radius: 8px;
          margin-top: 5px;
        }
        .card-badge {
          display: inline-block;
          align-self: flex-start;
          padding: 0.4rem 1.1rem;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: #fbbf24;
        }

        /* Buttons & Controls inside Landscape Card */
        .btn-secondary {
          padding: 1rem 1.5rem;
          border-radius: 0.75rem;
          background: rgba(31, 41, 55, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #d1d5db;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .btn-secondary:hover {
          background: rgba(55, 65, 81, 0.6);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .btn-primary {
          padding: 1rem 1.5rem;
          border-radius: 0.75rem;
          background: linear-gradient(135deg, var(--accent-yellow), var(--accent-amber));
          color: #030712;
          font-weight: 900;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .btn-primary:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
        }

        /* Control Panel below the Arena */
        .control-panel-sub {
          width: 100%;
          max-width: 480px;
          text-align: center;
          margin-top: 1rem;
        }
        .btn-massive-draw {
          position: relative;
          width: 100%;
          padding: 1.25rem 2rem;
          border-radius: 1.25rem;
          background: linear-gradient(to right, var(--accent-yellow), var(--accent-amber), var(--accent-orange));
          color: #030712;
          font-weight: 900;
          text-transform: uppercase;
          font-size: 1rem;
          letter-spacing: 0.05em;
          border: none;
          cursor: pointer;
          box-shadow: 0 25px 50px -12px rgba(245, 158, 11, 0.25);
          overflow: hidden;
          transition: all 0.2s;
        }
        .btn-massive-draw:hover {
          filter: brightness(1.15);
          transform: scale(1.01);
        }
        .btn-massive-draw-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }
        .shuffling-feedback-panel {
          padding: 1rem 1.5rem;
          border-radius: 1.25rem;
          background: rgba(30, 27, 75, 0.3);
          border: 1px solid rgba(99, 102, 241, 0.25);
          color: #818cf8;
          font-weight: 900;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          animation: pulse 1.5s infinite ease-in-out;
        }
        .spinner-wheel {
          width: 1.25rem;
          height: 1.25rem;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: #818cf8;
          animation: spin 1s linear infinite;
        }
        .state-guidance-caption {
          font-size: 0.75rem;
          color: #6b7280;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          animation: pulse 2s infinite ease-in-out;
        }

        /* Right Sidebar Discussion Flow Column */
        .sidebar-column {
          display: flex;
          flex-direction: column;
        }
        .sidebar-card-guide {
          background: rgba(17, 24, 39, 0.65);
          border: 1px solid rgba(55, 65, 81, 0.8);
          border-radius: 1.5rem;
          padding: 1.25rem;
          backdrop-filter: blur(8px);
          position: sticky;
          top: 1.5rem;
        }
        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid #1f2937;
        }
        .sidebar-title-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--accent-yellow);
        }
        .sidebar-title-badge h3 {
          font-size: 0.8rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #d1d5db;
        }
        .sidebar-pill-badge {
          font-size: 0.6rem;
          background: rgba(99, 102, 241, 0.2);
          color: #a5b4fc;
          padding: 0.15rem 0.5rem;
          border-radius: 9999px;
          font-weight: 700;
        }
        .stepper-ladder {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .step-tile {
          padding: 0.9rem;
          border-radius: 1rem;
          border: 1px solid rgba(55, 65, 81, 0.4);
          display: flex;
          align-items: start;
          gap: 0.85rem;
          position: relative;
          overflow: hidden;
          background: rgba(3, 7, 18, 0.2);
          opacity: 0.6;
          transition: all 0.3s;
        }
        .step-tile.active-step {
          background: rgba(31, 41, 55, 0.95);
          border-color: rgba(55, 65, 81, 0.9);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          opacity: 1;
        }
        .step-badge-icon {
          padding: 0.5rem;
          border-radius: 0.5rem;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .step-meta {
          display: flex;
          flex-direction: column;
        }
        .step-heading-line {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .step-num {
          font-family: monospace;
          font-size: 0.65rem;
          color: #4b5563;
          font-weight: 700;
        }
        .step-heading-line h4 {
          font-size: 0.75rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.02em;
          color: white;
        }
        .step-meta p {
          font-size: 0.7rem;
          color: #9ca3af;
          margin-top: 0.25rem;
          line-height: 1.4;
        }
        .step-active-indicator-bar {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
        }
        .sidebar-tips-box {
          margin-top: 1.25rem;
          padding: 0.85rem;
          border-radius: 1rem;
          background: rgba(3, 7, 18, 0.5);
          border: 1px solid rgba(55, 65, 81, 0.4);
          font-size: 0.7rem;
          color: #9ca3af;
          line-height: 1.5;
          display: flex;
          gap: 0.5rem;
        }
        .sidebar-tips-box svg {
          color: var(--accent-yellow);
          flex-shrink: 0;
          margin-top: 0.1rem;
        }

        /* Footer CSS */
        .app-footer {
          position: relative;
          z-index: 10;
          width: 100%;
          padding: 1.5rem;
          border-top: 1px solid rgba(55, 65, 81, 0.5);
          background: rgba(3, 7, 18, 0.4);
          text-align: center;
          margin-top: auto;
        }
        .app-footer p.copy {
          font-size: 0.75rem;
          color: #6b7280;
          letter-spacing: 0.05em;
        }
        .app-footer p.tagline {
          font-size: 0.65rem;
          color: #4b5563;
          margin-top: 0.4rem;
          font-style: italic;
        }

        /* Keyframes */
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .main-workspace {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .sidebar-card-guide {
            position: relative;
            top: 0;
          }
        }
      `}</style>

      {/* BACKGROUND GRAPHICS */}
      <div className="ambient-bg">
        <div className="glow-1" />
        <div className="glow-2" />
        <div className="grid-overlay" />
      </div>

      {/* HEADER BAR */}
      <header className="app-header">
        <div className="brand-section">
          <div className="brand-logo-glow-wrap">
            <div className="logo-ring-pulse" />
            <div className="logo-box">
              <BookOpen style={{ width: '1.5rem', height: '1.5rem', color: '#fbbf24' }} />
            </div>
          </div>
          <div className="logo-title">
            <h1>Sathya Sai Summer Course</h1>
            <p>Raju's Teachings Card Arena</p>
          </div>
        </div>

        <div className="header-actions">
          {/* Sound Action */}
          <button 
            onClick={() => setSoundOn(!soundOn)}
            className={`btn-action ${soundOn ? 'active-yellow' : ''}`}
            title={soundOn ? "Mute Arena Sounds" : "Unmute Arena Sounds"}
          >
            {soundOn ? (
              <Volume2 style={{ width: '1.2rem', height: '1.2rem' }} />
            ) : (
              <VolumeX style={{ width: '1.2rem', height: '1.2rem' }} />
            )}
            <span style={{ display: 'inline' }}>
              {soundOn ? "Sound On" : "Muted"}
            </span>
          </button>

          {/* Toggle Sidebar Guide */}
          <button 
            onClick={() => setShowGuide(!showGuide)}
            className={`btn-action ${showGuide ? 'active-amber' : ''}`}
          >
            <Info style={{ width: '1.2rem', height: '1.2rem' }} />
            <span>
              {showGuide ? "Hide Flow" : "Discussion Flow"}
            </span>
          </button>
        </div>
      </header>

      {/* WORKSPACE AREA */}
      <main className="main-workspace">
        
        {/* ARENA STAGE (LEFT COLUMN) */}
        <div className="arena-column">
          
          <motion.div 
            className="interactive-stage-container"
            animate={shake ? {
              x: [-12, 12, -9, 9, -5, 5, -2, 2, 0],
              y: [-6, 6, -4, 4, -2, 2, 0],
              rotate: [-1.5, 1.5, -1, 1, 0]
            } : {}}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            
            {/* SPARK PARTICLE IMPACT BLAST */}
            {gameState === 'revealed' && particles.map((p) => (
              <motion.div
                key={p.id}
                style={{ 
                  position: 'absolute',
                  backgroundColor: p.color, 
                  width: p.size, 
                  height: p.size,
                  borderRadius: '50%',
                  pointerEvents: 'none',
                  zIndex: 50
                }}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{ 
                  x: p.x, 
                  y: p.y, 
                  scale: 0,
                  opacity: 0
                }}
                transition={{ duration: p.duration, ease: "easeOut" }}
              />
            ))}

            <AnimatePresence mode="wait">
              
              {/* STATE A: IDLE WAVE FLOATING SHAPES */}
              {gameState === 'idle' && (
                <motion.div 
                  key="idle-cards-group"
                  className="idle-card-bowl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {CARDS_DATA.map((card, idx) => {
                    const angleOffset = (idx - 6) * 6; // Fanned rotation arc
                    const yOffset = Math.abs(idx - 6) * 5;
                    
                    return (
                      <motion.div
                        key={card.id}
                        className="card-back-wrapper"
                        animate={{ 
                          y: [yOffset, yOffset - 12, yOffset],
                          rotate: [angleOffset - 1, angleOffset + 2, angleOffset - 1],
                        }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 4.0 + idx * 0.3, 
                          ease: "easeInOut" 
                        }}
                        whileHover={{ scale: 1.12, y: yOffset - 20, zIndex: 30 }}
                        onClick={handleStartShuffle}
                      >
                        <div className="card-back-frame">
                          <div className="inner-gold-line" />
                          
                          <div className="card-back-mandala-center">
                            <div className="mandala-dash-ring" />
                          </div>

                          <div className="card-back-header">
                            <Sparkles style={{ width: '0.85rem', height: '0.85rem', color: '#6b7280' }} />
                            <span>SCENARIO</span>
                          </div>

                          <div className="card-back-center-icon-stack">
                            <div className="card-back-icon-well">
                              <Heart />
                            </div>
                            <p>DILEMMA</p>
                          </div>

                          <div className="card-back-footer">
                            <span>SAI VALUE</span>
                            <div className="card-back-footer-dot" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}

              {/* STATE B: SHUFFLING KINESTHETIC SPIRAL */}
              {gameState === 'shuffling' && (
                <motion.div 
                  key="shuffling-cards-group"
                  className="shuffling-container"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="shuffling-card-dummy"
                      style={{ zIndex: i }}
                      animate={{
                        x: [
                          (Math.sin(i) * 150), 
                          (Math.cos(i) * -120), 
                          (Math.sin(i + 1) * 80), 
                          0
                        ],
                        y: [
                          (Math.cos(i) * 100), 
                          (Math.sin(i) * -150), 
                          (Math.cos(i + 1) * -80), 
                          0
                        ],
                        rotate: [0, 360 * (i % 2 === 0 ? 1 : -1), 0],
                        scale: [1, 1.25, 0.85, 1],
                      }}
                      transition={{
                        duration: 2.0,
                        ease: "easeInOut",
                        times: [0, 0.35, 0.7, 1],
                        repeat: 0
                      }}
                    >
                      <div className="inner-gold-line" />
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Sparkles className="sparkle-icon" style={{ width: '1.25rem', height: '1.25rem' }} />
                        <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#fbbf24' }}>?</span>
                      </div>
                      <div style={{ margin: 'auto', textAlign: 'center' }}>
                        <div style={{ 
                          width: '2.5rem', 
                          height: '2.5rem', 
                          borderRadius: '50%', 
                          background: '#1f2937', 
                          border: '1px solid #fbbf24', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          margin: '0 auto'
                        }}>
                          <Layers style={{ width: '1.25rem', height: '1.25rem', color: '#fbbf24' }} />
                        </div>
                      </div>
                      <div style={{ 
                        textAlign: 'center', 
                        fontSize: '0.6rem', 
                        letterSpacing: '0.15em', 
                        color: '#fbbf24', 
                        fontWeight: 'bold' 
                      }}>
                        SHUFFLING...
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* STATE C: LANDSCAPE IMPACT "SLAM" REVEALED PANEL */}
              {gameState === 'revealed' && selectedCard && (
                <motion.div
                  key="revealed-active-card"
                  initial={{ scale: 2.2, rotateY: 180, opacity: 0 }}
                  animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 140, 
                    damping: 15,
                  }}
                  style={{ display: 'flex', justifyContent: 'center', width: '100%' }}
                >
                  <div className="revealed-card-container" style={{ borderLeft: `5px solid ${selectedCard.borderCol}` }}>
                    
                    {/* Scenario Title Badge */}
                    <div className="card-badge" style={{ color: selectedCard.textCol, background: selectedCard.badgeBg }}>
                      {selectedCard.title}
                    </div>

                    {/* Main Situational Paragraph */}
                    <div className="scenario-body-text">
                      {selectedCard.scenario}
                    </div>

                    {/* Prompt to Think Callout Box */}
                    <div className="think-prompt-box">
                      <span style={{ fontWeight: 'bold', color: '#f59e0b', display: 'block', marginBottom: '6px', fontSize: '0.9rem', letterSpacing: '0.05em' }}>
                        CRITICAL THINKING PROMPT:
                      </span>
                      <p style={{ margin: 0, fontSize: '1.15rem', color: '#ffffff', lineHeight: '1.5' }}>
                        {selectedCard.prompt}
                      </p>
                    </div>

                    {/* Control Actions */}
                    <div style={{ display: 'flex', gap: '15px', marginTop: '10px', width: '100%' }}>
                      <button onClick={handleCloseCard} className="btn-secondary" style={{ flex: 1 }}>
                        <RotateCcw style={{ width: '1rem', height: '1rem' }} />
                        Return to Bowl
                      </button>
                      <button onClick={handleChooseCard} className="btn-primary" style={{ flex: 2, background: selectedCard.gradient }}>
                        <Play style={{ width: '1rem', height: '1rem', fill: '#030712' }} />
                        Draw Another Card!
                      </button>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>

          {/* LOWER ACTION DECK PANEL */}
          <div className="control-panel-sub">
            {gameState === 'idle' && (
              <motion.button
                onClick={handleStartShuffle}
                className="btn-massive-draw"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="btn-massive-draw-label">
                  <Sparkles style={{ width: '1.25rem', height: '1.25rem', fill: '#030712' }} />
                  CHOOSE A RANDOM CARD!
                  <ChevronRight style={{ width: '1.25rem', height: '1.25rem' }} />
                </span>
              </motion.button>
            )}

            {gameState === 'shuffling' && (
              <div className="shuffling-feedback-panel">
                <div className="spinner-wheel" />
                Shuffling teachings in the bowl...
              </div>
            )}

            {gameState === 'revealed' && (
              <p className="state-guidance-caption">
                Review the drawn instruction together with your peers.
              </p>
            )}
          </div>

        </div>

        {/* SIDEBAR DISCUSSION SEQUENCER (RIGHT COLUMN) */}
        <AnimatePresence>
          {showGuide && (
            <motion.div 
              className="sidebar-column"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="sidebar-card-guide">
                
                <div className="sidebar-header">
                  <div className="sidebar-title-badge">
                    <Users style={{ width: '1.25rem', height: '1.25rem' }} />
                    <h3>Discussion Flow</h3>
                  </div>
                  <span className="sidebar-pill-badge">STEPS</span>
                </div>

                {/* Vertical Step Nodes */}
                <div className="stepper-ladder">
                  {DISCUSSION_FLOW.map((flow) => {
                    let isActive = false;
                    if (gameState === 'idle' && flow.step === "1") isActive = true;
                    if (gameState === 'revealed' && flow.step !== "1") isActive = true;

                    return (
                      <div 
                        key={flow.step} 
                        className={`step-tile ${isActive ? 'active-step' : ''}`}
                      >
                        <div className="step-badge-icon" style={{ backgroundColor: flow.colorBg, color: flow.activeColor }}>
                          <flow.icon style={{ width: '1.15rem', height: '1.15rem' }} />
                        </div>

                        <div className="step-meta">
                          <div className="step-heading-line">
                            <span className="step-num">0{flow.step}</span>
                            <h4>{flow.title}</h4>
                          </div>
                          <p>{flow.desc}</p>
                        </div>

                        {isActive && (
                          <div 
                            className="step-active-indicator-bar" 
                            style={{ background: `linear-gradient(to bottom, #fbbf24, #f59e0b)` }} 
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Pedagogical Prompt Box */}
                <div className="sidebar-tips-box">
                  <Sparkles style={{ width: '1.15rem', height: '1.15rem' }} />
                  <span>
                    <strong>Tips:</strong> Keep student groups strictly in triads (groups of 3) to give every student equal sharing time during the live peer buzz session.
                  </span>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* FOOTER BAR */}
      <footer className="app-footer">
        <p className="copy">
          &copy; {new Date().getFullYear()} Sathya Sai Education Trust • Summer Course Kinesthetic Companion
        </p>
        <p className="tagline">
          Designed for energetic and meaningful modern moral education.
        </p>
      </footer>

    </div>
  );
}