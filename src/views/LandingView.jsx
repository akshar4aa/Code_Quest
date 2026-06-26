import React from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { Sparkles, ArrowRight, Play, Terminal, ShieldAlert } from 'lucide-react';

export default function LandingView() {
  const { setActiveTab } = useGameStore();

  const handleStart = () => {
    playSound.click();
    setActiveTab('roadmap');
  };

  const handleDashboard = () => {
    playSound.click();
    setActiveTab('dashboard');
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-12 py-8 min-h-[calc(100vh-140px)]">
      {/* LEFT: TEXT SUMMARY & CALLS TO ACTION */}
      <div className="flex-1 text-left flex flex-col items-start max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-bold uppercase tracking-wider mb-6 animate-pulse shadow-glow-purple">
          <Sparkles className="w-3.5 h-3.5" />
          Become the Hero of Your Coding Adventure
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight uppercase leading-none font-sans mb-6">
          Level Up Your <br />
          <span className="bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent text-glow-neon">
            Coding Journey
          </span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl font-medium mb-8 leading-relaxed">
          Embark on interactive quests, defeat syntax beasts in epic coding boss battles, and earn XP and coins. CodeQuest transforms traditional tutorials into a futuristic space adventure.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button 
            onClick={handleStart}
            className="btn-cyber-primary text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2 group min-w-[180px]"
          >
            <span>Enter the Nexus</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </button>
          
          <button 
            onClick={handleDashboard}
            className="btn-cyber-secondary text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2 min-w-[180px]"
          >
            <span>Player Console</span>
          </button>
        </div>

        {/* Feature quick showcase */}
        <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-space-800/60 w-full">
          <div>
            <div className="text-2xl font-black text-white text-glow-blue">5+</div>
            <div className="text-xs text-slate-500 font-bold uppercase mt-1">Worlds Unlocked</div>
          </div>
          <div>
            <div className="text-2xl font-black text-white text-glow-purple">100+</div>
            <div className="text-xs text-slate-500 font-bold uppercase mt-1">Epic Missions</div>
          </div>
          <div>
            <div className="text-2xl font-black text-white text-glow-pink">100%</div>
            <div className="text-xs text-slate-500 font-bold uppercase mt-1">Gamified Sandbox</div>
          </div>
        </div>
      </div>

      {/* RIGHT: FUTURISTIC ARTWORK GRAPHIC */}
      <div className="flex-1 w-full flex items-center justify-center relative select-none">
        {/* Core Ambient Radial Glows */}
        <div className="absolute w-72 h-72 rounded-full bg-cyber-purple/20 blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute w-60 h-60 rounded-full bg-cyber-blue/15 blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

        {/* Main Orbit Circle / Glowing Planet Grid */}
        <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full flex items-center justify-center border border-space-800/40">
          
          {/* Outer Orbit Path */}
          <div className="absolute inset-0 rounded-full border border-dashed border-space-700/30 animate-spin" style={{ animationDuration: '40s' }}></div>
          
          {/* Inner Orbit Path */}
          <div className="absolute inset-6 rounded-full border border-space-800/20 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }}></div>

          {/* Central Glowing Planet */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-space-950 via-space-900 to-space-800 border-2 border-cyber-purple/40 flex flex-col items-center justify-center shadow-[inset_0_0_30px_rgba(168,85,247,0.3),0_0_30px_rgba(168,85,247,0.2)]">
            {/* Pulsing Core */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-cyber-purple/20 to-cyber-pink/20 blur-xl animate-pulse"></div>
            <div className="text-4xl text-glow-neon">🌌</div>
            <span className="font-extrabold text-xs tracking-widest text-cyber-neon uppercase font-sans mt-3">Code Universe</span>
            <span className="text-[10px] text-slate-400 font-bold tracking-wide">SYSTEM OK</span>
          </div>

          {/* Orbiting Language Icons */}
          {/* Python */}
          <div className="absolute top-2 left-1/4 w-10 h-10 rounded-xl bg-space-900/90 border border-yellow-500/40 flex items-center justify-center text-lg shadow-glow-blue animate-float" style={{ animationDelay: '0s' }}>
            🐍
          </div>
          {/* JavaScript */}
          <div className="absolute bottom-6 right-8 w-10 h-10 rounded-xl bg-space-900/90 border border-yellow-400/40 flex items-center justify-center text-lg shadow-glow-neon animate-float" style={{ animationDelay: '1.5s' }}>
            ⚡
          </div>
          {/* Rust */}
          <div className="absolute top-1/3 -right-4 w-10 h-10 rounded-xl bg-space-900/90 border border-red-500/40 flex items-center justify-center text-lg shadow-glow-pink animate-float" style={{ animationDelay: '3s' }}>
            🦀
          </div>
          {/* SQL */}
          <div className="absolute bottom-12 left-4 w-10 h-10 rounded-xl bg-space-900/90 border border-cyan-500/40 flex items-center justify-center text-lg shadow-glow-blue animate-float" style={{ animationDelay: '4.5s' }}>
            🗄️
          </div>

          {/* Floating Glass Code Editor Block */}
          <div className="absolute -top-10 -right-6 glass-panel border-space-700/60 p-3 shadow-glow-purple max-w-[200px] animate-float" style={{ animationDelay: '0.8s' }}>
            <div className="flex gap-1 mb-1.5 border-b border-space-800 pb-1">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
            </div>
            <pre className="text-[9px] font-mono text-left leading-normal text-slate-300">
              <span className="text-cyber-pink">def</span> <span className="text-cyber-blue">quest_mode</span>():<br />
              &nbsp;&nbsp;coins = 0<br />
              &nbsp;&nbsp;<span className="text-cyber-purple">for</span> mission <span className="text-cyber-purple">in</span> list:<br />
              &nbsp;&nbsp;&nbsp;&nbsp;coins += 100<br />
              &nbsp;&nbsp;<span className="text-cyber-emerald">return</span> coins
            </pre>
          </div>

          {/* Floating XP Reward card */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-panel border-cyber-pink/30 p-2.5 shadow-glow-pink flex items-center gap-2.5 animate-float" style={{ animationDelay: '2.2s' }}>
            <div className="w-7 h-7 rounded-lg bg-cyber-pink/10 border border-cyber-pink/30 flex items-center justify-center text-xs font-bold text-cyber-pink animate-pulse">
              +XP
            </div>
            <div className="text-left">
              <div className="text-[10px] font-black text-white leading-none">REWARD UNLOCKED</div>
              <div className="text-[9px] text-cyber-pink font-bold mt-0.5">+350 XP Received</div>
            </div>
          </div>

          {/* Floating Coins Indicator */}
          <div className="absolute -bottom-8 right-2 glass-panel border-cyber-gold/30 px-3 py-1.5 shadow-glow-purple flex items-center gap-1.5 animate-float" style={{ animationDelay: '1.2s' }}>
            <span className="text-sm">🪙</span>
            <span className="font-extrabold text-[11px] text-cyber-gold tracking-wider">300 COINS</span>
          </div>

          {/* Floating Achievement Badge */}
          <div className="absolute top-1/4 -left-10 glass-panel border-cyber-blue/30 px-3 py-1.5 shadow-glow-blue flex items-center gap-1.5 animate-float" style={{ animationDelay: '3.5s' }}>
            <span className="text-xs">🏆</span>
            <span className="font-black text-[10px] text-cyber-blue tracking-widest uppercase">Bug Hunter</span>
          </div>
        </div>
      </div>
    </div>
  );
}
