import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { WORLDS } from '../data/coursesData';
import { 
  Award, Shield, GitPullRequest, Flame, 
  Coins, Download, Share2, Printer, X, CheckCircle,
  Zap, Swords, ShieldAlert, Cpu
} from 'lucide-react';

export default function ProfileView() {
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
    completedMissions
  } = useGameStore();

  const [activeCertWorld, setActiveCertWorld] = useState(null);

  // Compute RPG Attributes dynamically based on completed quests
  const getRPGAttributes = () => {
    // Count completions per world
    const pythonCompleted = WORLDS.find(w => w.id === 'python')?.missions.filter(m => completedMissions[m.id]).length || 0;
    const jsCompleted = WORLDS.find(w => w.id === 'javascript')?.missions.filter(m => completedMissions[m.id]).length || 0;
    const htmlCompleted = WORLDS.find(w => w.id === 'html_css')?.missions.filter(m => completedMissions[m.id]).length || 0;
    const rustCompleted = WORLDS.find(w => w.id === 'rust')?.missions.filter(m => completedMissions[m.id]).length || 0;
    const sqlCompleted = WORLDS.find(w => w.id === 'sql')?.missions.filter(m => completedMissions[m.id]).length || 0;

    return [
      { 
        id: 'syn', 
        name: 'SYNTAX (SYN)', 
        val: pythonCompleted * 15 + htmlCompleted * 10 + 10, 
        desc: 'Compiler parsing precision. Level up in Python and HTML/CSS.',
        color: 'bg-cyber-purple shadow-glow-purple', 
        textColor: 'text-cyber-purple' 
      },
      { 
        id: 'log', 
        name: 'LOGIC (LOG)', 
        val: sqlCompleted * 20 + pythonCompleted * 10 + 15, 
        desc: 'Algorithmic structural rules. Boosted in SQL dungeons.', 
        color: 'bg-cyber-blue shadow-glow-blue',
        textColor: 'text-cyber-blue' 
      },
      { 
        id: 'mem', 
        name: 'MEMORY (MEM)', 
        val: rustCompleted * 30 + jsCompleted * 10 + 5, 
        desc: 'Ownership and buffer stability. Upgraded in Rust systems.', 
        color: 'bg-cyber-pink shadow-glow-pink',
        textColor: 'text-cyber-pink' 
      },
      { 
        id: 'spd', 
        name: 'SPEED (SPD)', 
        val: jsCompleted * 25 + htmlCompleted * 10 + 8, 
        desc: 'Asynchronous event throughput. Boosted in JavaScript realms.', 
        color: 'bg-cyber-neon shadow-glow-neon',
        textColor: 'text-cyber-neon' 
      }
    ];
  };

  // Get dynamic Character subclass tier
  const getSubclass = () => {
    if (level >= 10) return 'Kernel Archmage';
    if (level >= 6) return 'Syntax Gladiator';
    if (level >= 3) return 'Byte Ranger';
    return 'Code Trainee';
  };

  // Generate simulated GitHub contribution graph data (15 weeks)
  const getContributionData = () => {
    const days = [];
    const colors = ['bg-space-950 border-space-850', 'bg-emerald-950/40', 'bg-emerald-900/60', 'bg-cyber-emerald/60 shadow-glow-green', 'bg-cyber-emerald shadow-glow-neon'];
    for (let i = 0; i < 105; i++) {
      const isWeekend = i % 7 === 0 || i % 7 === 6;
      const val = isWeekend ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 5);
      days.push({ id: i, levelClass: colors[val], count: val * 2 });
    }
    return days;
  };

  const handlePrintCertificate = () => {
    playSound.success();
    window.print();
  };

  const handleShareCertificate = () => {
    playSound.click();
    alert('Certificate link copied to clipboard! Share on LinkedIn to showcase your skill.');
  };

  const handleCertClick = (world) => {
    playSound.click();
    setActiveCertWorld(world);
  };

  const contributionDays = getContributionData();
  const attributes = getRPGAttributes();

  // Achievement definitions
  const achievements = [
    { id: 'first', name: 'First Quest', desc: 'Complete your first programming quest.', icon: '🏁', unlocked: completedMissions['py-1'] },
    { id: 'xp_1000', name: 'XP Hoarder', desc: 'Reach 1,000 XP inside the Academy.', icon: '⚡', unlocked: level > 1 || xp >= 1000 },
    { id: 'streak_3', name: 'Day Tripper', desc: 'Achieve a 3-day coding streak.', icon: '🔥', unlocked: streak >= 3 },
    { id: 'bug_hunter', name: 'Glitch Hunter', desc: 'Pass 10 compilation test cases.', icon: '🐛', unlocked: Object.keys(completedMissions).length >= 2 },
    { id: 'boss_slayer', name: 'Hydra Cleaver', desc: 'Defeat a World Guardian Boss.', icon: '🐉', unlocked: completedMissions['py_boss'] || completedMissions['css_boss'] || completedMissions['js_boss'] },
    { id: 'legend', name: 'Grand Master', desc: 'Unlock Rust Volcano System.', icon: '👑', unlocked: coins >= 200 }
  ];

  const xpPercent = Math.min((xp / xpToNextLevel) * 100, 100);

  return (
    <div className="flex flex-col gap-6 text-left relative">
      
      {/* Profile Overview Card & RPG Stats Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* PLAYER IDENTITY CARD */}
        <div className="glass-panel border-space-850 p-6 flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-purple/10 to-transparent rounded-full blur-xl pointer-events-none"></div>
          
          <div className="w-full flex flex-col items-center">
            {/* Subclass tag */}
            <span className="text-[9px] px-2.5 py-0.5 rounded-full border border-cyber-neon/30 text-cyber-neon bg-cyber-neon/5 font-extrabold uppercase tracking-widest mb-3 animate-pulse">
              ⚔️ {getSubclass()}
            </span>

            {/* Avatar container with custom ring */}
            <div className={`relative w-28 h-28 rounded-full bg-space-950 flex items-center justify-center p-1 mb-4 ${selectedFrame || 'border border-space-800'}`}>
              <img src={selectedAvatar} alt="Player avatar" className="w-full h-full rounded-full" />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-space-900 border border-cyber-neon flex items-center justify-center text-xs font-black text-cyber-neon shadow-glow-blue">
                {level}
              </div>
            </div>

            <h2 className="font-extrabold text-xl text-white uppercase tracking-wider leading-none mb-1">{username}</h2>
            <p className="text-xs font-bold text-cyber-neon uppercase tracking-widest">{selectedTitle}</p>

            {/* XP progress bar */}
            <div className="w-full mt-6">
              <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase mb-1">
                <span>XP: {xp} / {xpToNextLevel}</span>
                <span>{Math.round(xpPercent)}%</span>
              </div>
              <div className="w-full h-2 bg-space-950 rounded-full border border-space-800 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-neon shadow-glow-neon transition-all duration-500"
                  style={{ width: `${xpPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Quick stats counter */}
          <div className="grid grid-cols-2 gap-4 w-full mt-6 pt-6 border-t border-space-800/60">
            <div className="bg-space-950/40 border border-space-850 p-2.5 rounded-xl">
              <div className="text-[10px] font-semibold text-slate-500 uppercase">Armory Vault</div>
              <div className="flex items-center justify-center gap-1 mt-1 text-cyber-gold font-black text-md">
                <Coins className="w-4 h-4" />
                {coins}
              </div>
            </div>
            <div className="bg-space-950/40 border border-space-850 p-2.5 rounded-xl">
              <div className="text-[10px] font-semibold text-slate-500 uppercase">Combat Streak</div>
              <div className="flex items-center justify-center gap-1 mt-1 text-cyber-pink font-black text-md">
                <Flame className="w-4 h-4" />
                {streak} Days
              </div>
            </div>
          </div>
        </div>

        {/* RPG STATS SHEET */}
        <div className="lg:col-span-2 glass-panel border-space-850 p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-white text-md uppercase tracking-wider mb-1 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyber-purple" />
              RPG Character attributes
            </h3>
            <p className="text-slate-450 text-[10px] font-bold mb-6 uppercase tracking-wide">Dynamic ratings scaling with compilations and quest closures</p>
          </div>

          {/* Stats Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {attributes.map(attr => (
              <div key={attr.id} className="flex flex-col gap-1.5 text-left bg-space-950/40 p-3.5 border border-space-850/60 rounded-xl">
                <div className="flex justify-between items-center text-xs font-extrabold">
                  <span className={attr.textColor}>{attr.name}</span>
                  <span className="font-mono text-white text-glow-blue">{attr.val} PTS</span>
                </div>
                <div className="w-full h-2 bg-space-950 rounded-full overflow-hidden border border-space-800">
                  <div 
                    className={`h-full ${attr.color} transition-all duration-500`}
                    style={{ width: `${Math.min((attr.val / 150) * 100, 100)}%` }}
                  ></div>
                </div>
                <p className="text-[9px] text-slate-500 font-semibold mt-0.5 leading-normal uppercase">{attr.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-slate-550 font-bold uppercase mt-6 pt-4 border-t border-space-800/60 text-center">
            ⚔️ Complete quests in specific worlds to permanently upgrade corresponding character attributes.
          </div>
        </div>
      </div>

      {/* ACTIVITY GRAPH */}
      <div className="glass-panel border-space-850 p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-extrabold text-white text-md uppercase tracking-wider mb-1 flex items-center gap-2">
            <GitPullRequest className="w-5 h-5 text-cyber-emerald" />
            Activity contribution graph
          </h3>
          <p className="text-slate-450 text-[10px] font-semibold mb-6 uppercase">RECORDS OF COMPILING RUNS AND COMPLETED CODE QUESTS</p>
        </div>

        {/* Contribution Grid */}
        <div className="overflow-x-auto w-full py-1">
          <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[500px]">
            {contributionDays.map((day) => (
              <div 
                key={day.id} 
                className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${day.levelClass}`}
                title={`${day.count} compilation tasks compiled`}
              ></div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center text-[10px] text-slate-550 font-bold uppercase mt-4 pt-4 border-t border-space-800/60">
          <span>Grid Scope: 15 Weeks</span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            <span className="w-2.5 h-2.5 rounded-sm bg-space-950 border border-space-850"></span>
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-950/40"></span>
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-900/60"></span>
            <span className="w-2.5 h-2.5 rounded-sm bg-cyber-emerald/60"></span>
            <span className="w-2.5 h-2.5 rounded-sm bg-cyber-emerald"></span>
            <span>More</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT BOTTOM: CERTIFICATES BOX */}
        <div className="glass-panel border-space-850 p-6">
          <h3 className="font-extrabold text-white text-md uppercase tracking-wider mb-2 flex items-center gap-2">
            <Award className="w-5 h-5 text-cyber-gold" />
            Graduation credentials
          </h3>
          <p className="text-slate-400 text-xs font-medium mb-4">Complete all missions in a programming world to unlock official credentials.</p>
          
          <div className="flex flex-col gap-3">
            {WORLDS.slice(0, 3).map((world) => {
              // Check if completed
              const isCompleted = world.missions.every(m => completedMissions[m.id]);
              return (
                <div 
                  key={world.id}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    isCompleted 
                      ? 'bg-space-950/60 border-cyber-gold/30 hover:border-cyber-gold text-slate-200 cursor-pointer' 
                      : 'bg-space-900 border-space-800/80 text-slate-500'
                  } transition`}
                  onClick={() => isCompleted && handleCertClick(world)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{world.icon}</span>
                    <div className="text-left">
                      <div className="font-bold text-xs uppercase tracking-wide">{world.name} Cert</div>
                      <div className="text-[9px] text-slate-500 font-semibold">{isCompleted ? 'GRADUATE CREDENTIAL UNLOCKED' : 'MISSIONS INCOMPLETE'}</div>
                    </div>
                  </div>

                  {isCompleted ? (
                    <button 
                      className="px-2.5 py-1 bg-cyber-gold/15 border border-cyber-gold/30 text-cyber-gold text-[10px] font-bold rounded uppercase tracking-wider hover:bg-cyber-gold hover:text-black transition"
                    >
                      View
                    </button>
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT BOTTOM: ACHIEVEMENTS GRID */}
        <div className="lg:col-span-2 glass-panel border-space-850 p-6">
          <h3 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-cyber-pink" />
            Academy Trophies & Milestones
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {achievements.map((ach) => (
              <div 
                key={ach.id}
                className={`p-4 rounded-xl border flex gap-3 text-left relative overflow-hidden transition ${
                  ach.unlocked 
                    ? 'bg-space-950/80 border-cyber-pink/20 text-white shadow-glow-pink hover:scale-[1.02]' 
                    : 'bg-space-900 border-space-800/50 text-slate-500 opacity-60'
                }`}
              >
                <span className={`text-3xl ${ach.unlocked ? '' : 'filter grayscale opacity-30'}`}>{ach.icon}</span>
                <div>
                  <div className="font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    {ach.name}
                    {ach.unlocked && <span className="text-cyber-pink font-extrabold text-[8px] bg-cyber-pink/15 px-1.5 py-0.5 rounded">✓</span>}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Graduation Certificate Popup */}
      {activeCertWorld && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-slate-900 border-4 border-amber-600 p-8 text-center relative font-serif shadow-[0_0_50px_rgba(217,119,6,0.3)]">
            <button 
              onClick={() => { playSound.click(); setActiveCertWorld(null); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition font-sans"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border border-amber-800/40 p-8 flex flex-col items-center justify-between">
              
              <div className="font-serif text-3xl font-black text-amber-500 tracking-widest uppercase mb-1">
                CODEQUEST ACADEMY
              </div>
              <div className="text-[10px] text-amber-600 font-bold uppercase tracking-widest font-sans mb-8">
                Official Graduation Credential
              </div>

              <div className="text-xs text-slate-455 italic mb-3 font-sans">This certifies that software apprentice</div>
              <h1 className="text-3xl font-extrabold text-white uppercase tracking-wider mb-3 underline font-sans">
                {username}
              </h1>
              
              <p className="text-sm text-slate-300 max-w-md font-sans leading-relaxed mb-6">
                has victoriously conquered all programming trials, resolved compilers, and terminated the Guardian Beast of the
                <span className="text-amber-500 font-black uppercase ml-1">{activeCertWorld.name} Realm</span>.
              </p>

              <div className="w-16 h-16 border-2 border-amber-500 rounded-full flex items-center justify-center text-3xl mb-8 shadow-md">
                🎓
              </div>

              <div className="grid grid-cols-2 gap-12 w-full max-w-md text-xs font-sans text-slate-455 border-t border-amber-950/40 pt-4 mt-4">
                <div>
                  <div className="italic text-slate-200">AI Mentor Hologram</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase mt-1">Academy Coordinator</div>
                </div>
                <div>
                  <div className="italic text-slate-200">Pixel Knight Seal</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase mt-1">Director of Engineering</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center mt-6">
              <button 
                onClick={handlePrintCertificate}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 font-sans transition"
              >
                <Printer className="w-4 h-4" />
                Print PDF
              </button>
              <button 
                onClick={handleShareCertificate}
                className="px-5 py-2.5 rounded-xl bg-space-850 hover:bg-space-800 border border-slate-700 text-slate-350 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 font-sans transition"
              >
                <Share2 className="w-4 h-4" />
                Share Credential
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
