import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { WORLDS } from '../data/coursesData';
import { 
  Lock, Unlock, ArrowRight, Play, CheckCircle, 
  Flame, Skull, Award, Coins, Compass, X
} from 'lucide-react';

export default function RoadmapView() {
  const { 
    unlockedWorlds, 
    unlockWorld, 
    coins, 
    completedMissions, 
    setActiveWorld, 
    setActiveMission, 
    setActiveTab 
  } = useGameStore();

  const [selectedWorldId, setSelectedWorldId] = useState('python');
  const [purchaseError, setPurchaseError] = useState(null);

  const handleWorldClick = (world) => {
    playSound.click();
    setSelectedWorldId(world.id);
    setPurchaseError(null);
  };

  const handleUnlock = (worldId, price) => {
    playSound.click();
    const success = unlockWorld(worldId, price);
    if (success) {
      playSound.success();
      setPurchaseError(null);
    } else {
      playSound.error();
      setPurchaseError('Insufficient coins inside the armory!');
    }
  };

  const handleStartMission = (worldId, missionId) => {
    playSound.click();
    setActiveWorld(worldId);
    setActiveMission(missionId);
    setActiveTab('playground');
  };

  const handleStartBoss = (worldId) => {
    playSound.click();
    setActiveWorld(worldId);
    setActiveMission(`${worldId}_boss`);
    setActiveTab('playground');
  };

  // Positions on the visual map grid (simulating galactic coords)
  const worldCoordinates = {
    python: { x: '20%', y: '30%' },
    html_css: { x: '45%', y: '20%' },
    javascript: { x: '70%', y: '35%' },
    sql: { x: '35%', y: '70%' },
    rust: { x: '65%', y: '75%' }
  };

  const selectedWorld = WORLDS.find(w => w.id === selectedWorldId);
  const isUnlocked = unlockedWorlds.includes(selectedWorldId);

  return (
    <div className="flex flex-col xl:flex-row gap-6 text-left h-full relative">
      
      {/* LEFT SIDE: THE INTERACTIVE GALAXY ROADMAP */}
      <div className="flex-1 glass-panel border-space-850 p-6 flex flex-col justify-between min-h-[500px] relative overflow-hidden">
        
        {/* Decorative Grid and Star Details */}
        <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-cyber-purple/5 to-transparent pointer-events-none"></div>
        
        <div>
          <h2 className="font-extrabold text-2xl text-glow-purple text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <Compass className="w-6 h-6 text-cyber-purple" />
            Galactic Quest Map
          </h2>
          <p className="text-slate-400 text-xs font-semibold mb-6">SELECT A SYSTEM ORB TO VIEW EXPEDITION MISSION DECK</p>
        </div>

        {/* The Solar System Grid Container */}
        <div className="relative w-full h-[380px] flex items-center justify-center border border-space-800/40 rounded-xl bg-space-950/60 p-4 overflow-hidden">
          
          {/* Animated SVG Path Links connecting systems */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id="purple-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            {/* Draw connectors if coordinates are loaded */}
            <path 
              d="M 120 114 L 270 76 L 420 133 L 390 285 L 210 266 Z" 
              fill="none" 
              stroke="url(#purple-blue)" 
              strokeWidth="2" 
              strokeDasharray="6,4"
              className="animate-pulse"
            />
          </svg>

          {/* Render Planet Nodes */}
          {WORLDS.map((world) => {
            const coords = worldCoordinates[world.id] || { x: '50%', y: '50%' };
            const worldUnlocked = unlockedWorlds.includes(world.id);
            const active = selectedWorldId === world.id;

            return (
              <button
                key={world.id}
                onClick={() => handleWorldClick(world)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 z-10"
                style={{ left: coords.x, top: coords.y }}
              >
                {/* Planet Body Ring */}
                <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-350 border ${
                  active 
                    ? 'scale-110 ring-4 ring-cyber-purple shadow-glow-purple border-cyber-purple bg-space-900' 
                    : worldUnlocked
                      ? 'border-space-700 bg-space-950/90 group-hover:border-cyber-blue group-hover:scale-105 shadow-sm'
                      : 'border-space-850 bg-space-950/40 opacity-70 group-hover:opacity-100'
                }`}>
                  {/* Planet core glow */}
                  <div className={`absolute inset-1 rounded-full bg-gradient-to-tr ${world.color} opacity-40 blur-xs transition`}></div>
                  
                  {/* Icon */}
                  <span className="text-2xl sm:text-3xl relative z-10">{world.icon}</span>

                  {/* Lock Indicator */}
                  {!worldUnlocked && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-space-950 border border-cyber-pink/50 flex items-center justify-center text-cyber-pink">
                      <Lock className="w-3 h-3" />
                    </div>
                  )}

                  {/* Complete Check */}
                  {worldUnlocked && world.missions.every(m => completedMissions[m.id]) && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-space-950 border border-cyber-emerald/50 flex items-center justify-center text-cyber-emerald">
                      <CheckCircle className="w-3 h-3" />
                    </div>
                  )}
                </div>

                {/* Hover/Active Label */}
                <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-0.5 rounded bg-space-900 border text-[10px] uppercase font-bold tracking-wider whitespace-nowrap transition duration-200 ${
                  active ? 'border-cyber-purple text-white' : 'border-space-800 text-slate-400 group-hover:text-white'
                }`}>
                  {world.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex gap-4 text-[10px] text-slate-500 font-bold uppercase border-t border-space-800/60 pt-4">
          <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyber-purple"></span> SELECTED</div>
          <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyber-emerald"></span> COMPLETED</div>
          <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyber-pink flex items-center justify-center text-[7px] text-white">🔒</span> LOCKED</div>
        </div>
      </div>

      {/* RIGHT SIDE: SELECTED WORLD DECK VIEW */}
      <div className="w-full xl:w-96 glass-panel border-space-850 p-6 flex flex-col justify-between">
        
        {/* World Card Title */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-3xl">{selectedWorld.icon}</span>
              <h3 className="font-extrabold text-xl text-white tracking-wide mt-2">{selectedWorld.name}</h3>
              <p className="text-[11px] text-cyber-neon font-bold uppercase tracking-wider">{selectedWorld.tagline}</p>
            </div>
            <span className={`text-[10px] px-2.5 py-0.5 rounded border font-bold uppercase tracking-widest ${
              selectedWorld.difficulty === 'Beginner' ? 'border-cyber-blue/30 text-cyber-blue bg-cyber-blue/5' :
              selectedWorld.difficulty === 'Explorer' ? 'border-cyber-purple/30 text-cyber-purple bg-cyber-purple/5' :
              selectedWorld.difficulty === 'Warrior' ? 'border-cyber-gold/30 text-cyber-gold bg-cyber-gold/5' :
              'border-cyber-pink/30 text-cyber-pink bg-cyber-pink/5'
            }`}>
              {selectedWorld.difficulty}
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed mb-6">
            Explore {selectedWorld.name} missions. Run tests to unlock rewards and build code skills.
          </p>

          {/* Locked View with Unlock Button */}
          {!isUnlocked ? (
            <div className="bg-space-950/80 border border-space-800/80 rounded-2xl p-6 text-center shadow-inner flex flex-col items-center justify-center">
              <Lock className="w-10 h-10 text-cyber-pink mb-3 animate-pulse" />
              <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-2">SYSTEM LOCKED</h4>
              <p className="text-[11px] text-slate-500 mb-6 font-medium">You must allocate coins from your personal vault to decode this galaxy path.</p>
              
              {purchaseError && <div className="text-[10px] text-cyber-pink font-bold uppercase mb-4">{purchaseError}</div>}

              <button
                onClick={() => handleUnlock(selectedWorld.id, selectedWorld.unlockPrice)}
                className="w-full btn-cyber-primary flex items-center justify-center gap-2 text-xs uppercase font-extrabold tracking-widest shadow-glow-pink"
              >
                <Coins className="w-4 h-4" />
                Unlock for {selectedWorld.unlockPrice} Coins
              </button>
            </div>
          ) : (
            /* Unlocked View: Missions & Boss Battle */
            <div className="flex flex-col gap-4">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">MISSIONS LOG</div>
              
              {/* List of Missions */}
              <div className="flex flex-col gap-2">
                {selectedWorld.missions.map((mission) => {
                  const completed = completedMissions[mission.id];
                  return (
                    <div 
                      key={mission.id}
                      onClick={() => handleStartMission(selectedWorld.id, mission.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer hover:scale-[1.02] transition-all group ${
                        completed 
                          ? 'bg-space-950/60 border-cyber-emerald/20 text-slate-300' 
                          : 'bg-space-900 border-space-800 hover:border-space-700 text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {completed ? (
                          <CheckCircle className="w-4 h-4 text-cyber-emerald flex-shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-space-600 flex items-center justify-center text-[8px] font-bold text-slate-500 group-hover:border-cyber-blue group-hover:text-cyber-blue">
                            ▶
                          </div>
                        )}
                        <div className="text-left">
                          <div className={`text-xs font-bold uppercase tracking-wide group-hover:text-cyber-neon transition ${completed ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                            {mission.title}
                          </div>
                          <div className="text-[9px] text-slate-500 font-semibold">{mission.subtitle}</div>
                        </div>
                      </div>
                      <span className="text-[10px] text-cyber-gold font-bold font-mono">+{mission.coinsReward}🪙</span>
                    </div>
                  );
                })}

                {/* Boss Fight Module card */}
                {selectedWorld.boss && (
                  <div 
                    onClick={() => handleStartBoss(selectedWorld.id)}
                    className="mt-2 flex items-center justify-between p-4 rounded-xl border border-cyber-pink/20 bg-gradient-to-r from-space-950 to-cyber-pink/5 cursor-pointer hover:border-cyber-pink transition-all duration-300 group hover:shadow-glow-pink"
                  >
                    <div className="flex items-center gap-3">
                      <Skull className="w-5 h-5 text-cyber-pink animate-pulse" />
                      <div className="text-left">
                        <div className="text-xs font-black text-white uppercase tracking-wider group-hover:text-cyber-pink transition">
                          BOSS: {selectedWorld.boss.name}
                        </div>
                        <div className="text-[9px] text-cyber-pink font-semibold uppercase tracking-wider">{selectedWorld.boss.title}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-cyber-pink/15 text-cyber-pink px-2.5 py-1 rounded border border-cyber-pink/30 uppercase tracking-widest">
                      Battle
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer status / Action details */}
        {isUnlocked && (
          <div className="mt-8 pt-4 border-t border-space-800/60 flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase">
            <span>Progress: {Math.round((selectedWorld.missions.filter(m => completedMissions[m.id]).length / selectedWorld.missions.length) * 100)}%</span>
            <span>Reward Rate: Standard</span>
          </div>
        )}
      </div>
    </div>
  );
}
