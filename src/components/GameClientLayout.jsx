import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { 
  Trophy, Sparkles, Volume2, VolumeX, Flame, 
  Coins, User, LayoutDashboard, Compass, ShoppingBag, 
  Share2, Settings, RefreshCw, X, Menu, Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GameClientLayout({ children }) {
  const {
    username,
    selectedAvatar,
    selectedTitle,
    selectedFrame,
    level,
    xp,
    xpToNextLevel,
    coins,
    streak,
    activeTab,
    setActiveTab,
    showLevelUp,
    dismissLevelUp,
    changeUsername
  } = useGameStore();

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newUsername, setNewUsername] = useState(username);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Handle ambient background music toggle
  const toggleSound = () => {
    playSound.click();
    if (soundEnabled) {
      playSound.stopAmbient();
      setSoundEnabled(false);
    } else {
      playSound.startAmbient();
      setSoundEnabled(true);
    }
  };

  // Launch confetti and play sound on level up!
  useEffect(() => {
    if (showLevelUp) {
      playSound.levelUp();
      // Drop canvas confetti!
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { 
          particleCount, 
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
        }));
        confetti(Object.assign({}, defaults, { 
          particleCount, 
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
        }));
      }, 250);
    }
  }, [showLevelUp]);

  const handleSaveUsername = () => {
    playSound.click();
    changeUsername(newUsername);
    setShowSettings(false);
  };

  const navItems = [
    { id: 'landing', label: 'Nexus Port', icon: Play, color: 'text-cyber-neon' },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-cyber-blue' },
    { id: 'roadmap', label: 'Worlds Map', icon: Compass, color: 'text-cyber-purple' },
    { id: 'shop', label: 'Cosmetic Store', icon: ShoppingBag, color: 'text-cyber-gold' },
    { id: 'community', label: 'Showcase', icon: Share2, color: 'text-cyber-pink' },
    { id: 'profile', label: 'Armory', icon: User, color: 'text-slate-300' },
  ];

  const handleTabClick = (tabId) => {
    playSound.click();
    setActiveTab(tabId);
  };

  const xpPercent = Math.min((xp / xpToNextLevel) * 100, 100);

  return (
    <div className="min-h-screen flex flex-col relative cyber-grid">
      <div className="stars-bg"></div>
      <div className="scanlines-overlay"></div>

      {/* TOP HEADER HUD */}
      <header className="sticky top-0 z-40 bg-space-950/85 backdrop-blur-md border-b border-space-800/80 px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo & Sidebar toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => { playSound.click(); setSidebarOpen(!sidebarOpen); }}
            className="p-2 hover:bg-space-800 rounded-lg text-slate-400 hover:text-white transition"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleTabClick('landing')}>
            <div className="relative">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyber-purple to-cyber-pink flex items-center justify-center shadow-glow-purple">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-cyber-neon rounded-full border-2 border-space-950 animate-ping"></div>
            </div>
            <span className="font-extrabold text-xl tracking-wider bg-gradient-to-r from-white via-slate-200 to-cyber-neon bg-clip-text text-transparent uppercase font-sans">
              CodeQuest
            </span>
          </div>
        </div>

        {/* Player Status HUD Panel */}
        <div className="hidden md:flex items-center gap-6 glass-panel px-4 py-1.5 border-space-700/50 shadow-glow-blue max-w-xl flex-grow justify-between">
          {/* Avatar and Title info */}
          <div className="flex items-center gap-3">
            <div className={`relative w-10 h-10 rounded-full bg-space-950 flex items-center justify-center p-0.5 ${selectedFrame}`}>
              <img src={selectedAvatar} alt="Player avatar" className="w-full h-full rounded-full" />
            </div>
            <div>
              <div className="font-bold text-xs text-white tracking-wide uppercase">{username}</div>
              <div className="text-[10px] text-cyber-neon font-medium">{selectedTitle}</div>
            </div>
          </div>

          {/* Level & XP Gauge */}
          <div className="flex items-center gap-3 flex-grow max-w-[200px] ml-4">
            <div className="w-7 h-7 rounded-full bg-space-800 border border-cyber-neon flex items-center justify-center text-[11px] font-bold text-cyber-neon shadow-glow-blue">
              {level}
            </div>
            <div className="flex-grow">
              <div className="flex justify-between text-[9px] text-slate-400 font-semibold mb-0.5">
                <span>XP PROGRESS</span>
                <span>{xp} / {xpToNextLevel}</span>
              </div>
              <div className="w-full h-1.5 bg-space-950 rounded-full overflow-hidden border border-space-800">
                <div 
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-neon shadow-glow-neon transition-all duration-500" 
                  style={{ width: `${xpPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Coins and Streak Counters */}
          <div className="flex items-center gap-4 border-l border-space-800 pl-4">
            {/* Coins */}
            <div className="flex items-center gap-1.5 group cursor-help" title="Earned from quests and missions">
              <Coins className="w-4 h-4 text-cyber-gold group-hover:scale-110 transition" />
              <span className="font-bold text-xs text-cyber-gold tracking-wide">{coins}</span>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-1.5 group cursor-help animate-pulse" title="Daily coding streak">
              <Flame className="w-4 h-4 text-cyber-pink group-hover:scale-110 transition" />
              <span className="font-bold text-xs text-cyber-pink tracking-wide">{streak} Day{streak !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2">
          {/* Audio */}
          <button 
            onClick={toggleSound}
            className={`p-2 rounded-lg transition-all border ${soundEnabled ? 'bg-space-800/80 border-cyber-neon/40 text-cyber-neon shadow-glow-blue' : 'bg-space-950 border-space-800 text-slate-400 hover:text-white'}`}
            title={soundEnabled ? 'Ambient Muted' : 'Unmute Ambient Sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Settings Toggle */}
          <button 
            onClick={() => { playSound.click(); setShowSettings(true); }}
            className="p-2 rounded-lg bg-space-950 border border-space-800 text-slate-400 hover:text-white hover:border-space-700 transition"
            title="Account Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* NAVIGATION SIDEBAR */}
        <aside 
          className={`z-30 absolute md:relative inset-y-0 left-0 bg-space-950/95 md:bg-space-950/40 border-r border-space-800/80 transition-all duration-300 flex flex-col justify-between ${
            sidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full md:w-16 md:translate-x-0 overflow-hidden'
          }`}
        >
          {/* Navigation Links */}
          <div className="py-6 px-3 flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group text-left ${
                    isActive 
                      ? 'bg-space-800 border-l-4 border-cyber-purple text-white shadow-glow-purple' 
                      : 'text-slate-400 hover:bg-space-900/50 hover:text-slate-100'
                  }`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 group-hover:scale-110 transition ${item.color} ${isActive ? 'scale-105' : ''}`} />
                  {sidebarOpen && (
                    <span className="font-bold text-sm tracking-wide uppercase font-sans">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* System status details in footer */}
          {sidebarOpen && (
            <div className="p-4 border-t border-space-800/50 text-[10px] text-slate-500 font-semibold tracking-wider flex flex-col gap-1">
              <div>PLATFORM: CLIENT V1.0.0</div>
              <div>CONNECTION: SECURE MOCK</div>
              <div>ENVIRONMENT: LOCAL</div>
            </div>
          )}
        </aside>

        {/* MAIN VIEWS WORKSPACE */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col relative">
          {children}
        </main>
      </div>

      {/* SETTINGS POPUP MODAL */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md glass-panel border-space-700 shadow-glow-purple p-6 relative">
            <button 
              onClick={() => { playSound.click(); setShowSettings(false); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-bold text-xl text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-cyber-purple" />
              PLAYER SETTINGS
            </h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 tracking-wider mb-1.5 uppercase">Username</label>
                <input 
                  type="text" 
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full bg-space-950 border border-space-800 focus:border-cyber-purple/50 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition"
                />
              </div>

              <div className="border-t border-space-800 pt-4 mt-2 flex justify-end gap-3">
                <button 
                  onClick={() => { playSound.click(); setShowSettings(false); }}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition uppercase"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveUsername}
                  className="px-5 py-2 text-xs font-bold bg-cyber-purple hover:bg-cyber-purple/80 text-white rounded-xl shadow-glow-purple transition uppercase"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LEVEL UP CELEBRATORY POPUP */}
      {showLevelUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm glass-panel border-cyber-neon/50 shadow-glow-neon p-8 text-center relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-purple/10 to-transparent -z-10 animate-pulse"></div>
            
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-cyber-neon to-cyber-blue flex items-center justify-center border-4 border-cyber-neon shadow-glow-neon mb-6">
              <Sparkles className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '6s' }} />
            </div>

            <h1 className="text-3xl font-extrabold text-white tracking-widest text-glow-blue uppercase font-sans mb-1">
              LEVEL UP!
            </h1>
            <p className="text-cyber-neon font-bold text-sm tracking-wider mb-6">
              YOU REACHED LEVEL {level}
            </p>

            <div className="bg-space-950/80 border border-space-800 rounded-xl p-4 mb-6">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Rewards Unlocked</div>
              <div className="flex justify-around items-center">
                <div className="flex items-center gap-1.5">
                  <Coins className="w-5 h-5 text-cyber-gold" />
                  <span className="font-bold text-cyber-gold">+{level * 100} Coins</span>
                </div>
                <div className="w-px h-6 bg-space-800"></div>
                <div className="text-cyber-purple font-bold text-xs uppercase tracking-wider">
                  New Quests Unlocked
                </div>
              </div>
            </div>

            <button 
              onClick={() => { playSound.click(); dismissLevelUp(); }}
              className="w-full btn-cyber-primary font-bold text-xs uppercase tracking-wider py-3 shadow-glow-pink"
            >
              Claim Rewards & Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
