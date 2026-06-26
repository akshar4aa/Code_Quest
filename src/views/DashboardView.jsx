import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { WORLDS } from '../data/coursesData';
import { 
  Flame, Gift, CheckCircle, Zap, Shield, 
  ArrowRight, Users, Trophy, BookOpen, Star
} from 'lucide-react';

export default function DashboardView() {
  const { 
    coins, 
    streak, 
    claimDailyReward, 
    completedMissions, 
    setActiveWorld, 
    setActiveMission, 
    setActiveTab 
  } = useGameStore();

  const [claimedToday, setClaimedToday] = useState(false);

  const handleClaim = () => {
    if (claimedToday) return;
    playSound.success();
    claimDailyReward();
    setClaimedToday(true);
  };

  // Extract recommended lessons from WORLDS based on what's not completed
  const getRecommendedMissions = () => {
    const list = [];
    WORLDS.forEach(world => {
      world.missions.forEach(mission => {
        if (!completedMissions[mission.id] && list.length < 2) {
          list.push({
            ...mission,
            worldId: world.id,
            worldName: world.name,
            icon: world.icon
          });
        }
      });
    });
    return list;
  };

  const handleLaunchMission = (worldId, missionId) => {
    playSound.click();
    setActiveWorld(worldId);
    setActiveMission(missionId);
    setActiveTab('playground'); // go directly to playground
  };

  const handleLaunchBoss = (worldId) => {
    playSound.click();
    setActiveWorld(worldId);
    setActiveMission(`${worldId}_boss`); // indicate it is a boss battle
    setActiveTab('playground');
  };

  const recommendations = getRecommendedMissions();

  // Mock global leaderboard top ranking
  const topPlayers = [
    { rank: 1, name: 'HexSorcerer', xp: 9800, badge: '👑' },
    { rank: 2, name: 'NullPointer', xp: 8250, badge: '⚔️' },
    { rank: 3, name: 'ByteCommander', xp: 7900, badge: '🛡️' },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Header and Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white uppercase tracking-wider">COMMAND CENTER</h1>
          <p className="text-slate-400 text-sm">Welcome back, check your daily quests and coordinate missions.</p>
        </div>

        {/* Claim Daily Card */}
        <button
          onClick={handleClaim}
          disabled={claimedToday}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border font-bold text-xs uppercase tracking-wider transition duration-300 ${
            claimedToday 
              ? 'bg-space-900 border-space-800 text-slate-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-cyber-gold/20 to-yellow-500/20 border-cyber-gold/40 text-cyber-gold hover:shadow-glow-purple shadow-sm active:scale-95'
          }`}
        >
          <Gift className="w-4 h-4 animate-bounce" />
          {claimedToday ? 'Claimed Login Reward' : 'Claim Daily Reward (+50 🪙)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: ACTIVE QUESTS & DAILY TARGETS */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Daily Quests Check List */}
          <div className="glass-panel border-space-800/80 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-cyber-blue" />
              Daily Operations
            </h2>
            <div className="flex flex-col gap-3">
              {/* Task 1 */}
              <div className="flex items-center justify-between bg-space-950/50 border border-space-850 p-3 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyber-emerald/10 border border-cyber-emerald flex items-center justify-center text-cyber-emerald text-xs">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">Daily Login Authentication</div>
                    <div className="text-[10px] text-slate-500 font-medium">Verify login to synchronization grid</div>
                  </div>
                </div>
                <div className="text-[10px] text-cyber-emerald font-black">COMPLETED</div>
              </div>

              {/* Task 2 */}
              <div className="flex items-center justify-between bg-space-950/50 border border-space-850 p-3 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-space-900 border border-space-700 flex items-center justify-center text-[10px] text-slate-400 font-bold">
                    2/3
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">Complete 3 Code Quests</div>
                    <div className="text-[10px] text-slate-500 font-medium">Resolve sandboxed compiler tasks</div>
                  </div>
                </div>
                <div className="text-[10px] text-cyber-blue font-black">IN PROGRESS</div>
              </div>

              {/* Task 3 */}
              <div className="flex items-center justify-between bg-space-950/50 border border-space-850 p-3 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-space-900 border border-space-700 flex items-center justify-center text-[10px] text-slate-400 font-bold">
                    0/1
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">Defeat a World Boss</div>
                    <div className="text-[10px] text-slate-500 font-medium">Exterminate a syntax guardian beast</div>
                  </div>
                </div>
                <div className="text-[10px] text-cyber-pink font-black">LOCKED</div>
              </div>
            </div>
          </div>

          {/* Recommended Lessons / Active Missions */}
          <div className="glass-panel border-space-800/80 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyber-purple" />
              Recommended Quests
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendations.length > 0 ? (
                recommendations.map(mission => (
                  <div 
                    key={mission.id}
                    className="glass-panel glass-panel-hover border-space-800 p-4 flex flex-col justify-between h-40 group cursor-pointer"
                    onClick={() => handleLaunchMission(mission.worldId, mission.id)}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-2xl">{mission.icon}</span>
                        <span className="text-[9px] bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-bold uppercase px-2 py-0.5 rounded">
                          {mission.worldName}
                        </span>
                      </div>
                      <div className="font-bold text-sm text-white group-hover:text-cyber-purple transition">
                        {mission.title}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{mission.description}</p>
                    </div>

                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-space-800/50">
                      <div className="text-[10px] text-cyber-gold font-bold">+{mission.coinsReward} COINS</div>
                      <div className="flex items-center text-[10px] text-cyber-neon font-bold uppercase tracking-wider gap-1">
                        <span>Solve Quest</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition" />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-6 text-slate-500 text-sm font-semibold">
                  🎉 All standard missions completed! Go challenge the World Bosses!
                </div>
              )}
            </div>
          </div>

          {/* Active Boss Challenges */}
          <div className="glass-panel border-space-800/80 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyber-pink animate-pulse" />
              Active Boss Battles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORLDS.slice(0, 2).map((world) => (
                <div 
                  key={world.boss.id} 
                  className="bg-space-950/60 border border-space-800 p-4 rounded-xl flex items-center justify-between group hover:border-cyber-pink/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-cyber-pink/5 border border-cyber-pink/20 flex items-center justify-center text-3xl shadow-glow-pink">
                      {world.boss.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white group-hover:text-cyber-pink transition">{world.boss.name}</div>
                      <div className="text-[10px] text-cyber-pink font-semibold uppercase tracking-wider">{world.boss.title}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleLaunchBoss(world.id)}
                    className="px-3 py-1.5 rounded-lg bg-space-800 hover:bg-cyber-pink hover:text-white border border-cyber-pink/30 hover:border-cyber-pink text-cyber-pink text-xs font-bold transition uppercase tracking-wider"
                  >
                    Fight
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: STREAK CALENDAR, MINI LEADERBOARDS & ACHS */}
        <div className="flex flex-col gap-6">
          
          {/* Coding Streak Meter */}
          <div className="glass-panel border-space-850 p-5 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-cyber-pink/10 border border-cyber-pink/20 flex items-center justify-center text-cyber-pink shadow-glow-pink animate-pulse mb-3">
              <Flame className="w-8 h-8" />
            </div>
            <h2 className="font-black text-2xl text-white tracking-wide">{streak} DAY STREAK</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Multiplier Active: 1.5x XP</p>
            
            {/* Streak Grid Visualizer */}
            <div className="grid grid-cols-7 gap-1.5 mt-5 w-full">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
                const completed = idx < streak;
                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold transition ${
                      completed 
                        ? 'bg-gradient-to-tr from-cyber-pink to-pink-500 text-white shadow-glow-pink font-extrabold' 
                        : 'bg-space-950 border border-space-800 text-slate-500'
                    }`}>
                      {completed ? '✓' : day}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mini Global Leaderboard */}
          <div className="glass-panel border-space-850 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-cyber-gold" />
              Nexus Top Ranks
            </h2>
            <div className="flex flex-col gap-2">
              {topPlayers.map((player) => (
                <div key={player.rank} className="flex items-center justify-between p-2 rounded-xl bg-space-950/40 border border-space-850/60">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-slate-400 w-4">{player.rank}</span>
                    <span className="text-sm font-semibold text-white">{player.name}</span>
                    <span className="text-xs">{player.badge}</span>
                  </div>
                  <span className="text-xs font-bold text-cyber-blue font-mono">{player.xp} XP</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => { playSound.click(); setActiveTab('community'); }}
              className="w-full text-center text-[10px] text-cyber-blue hover:text-cyber-neon font-bold uppercase tracking-widest mt-4 flex items-center justify-center gap-1 transition"
            >
              <span>View Full Standings</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Mini Showcase / Achievements Grid */}
          <div className="glass-panel border-space-850 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-cyber-neon" />
              Achievements
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {/* Badges */}
              <div className="bg-space-950/60 border border-space-800 rounded-xl p-2 flex flex-col items-center justify-center cursor-help group" title="First Quest Complete">
                <span className="text-xl group-hover:scale-110 transition">🏁</span>
                <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase text-center truncate w-full">First Quest</span>
              </div>
              <div className="bg-space-950/60 border border-space-800 rounded-xl p-2 flex flex-col items-center justify-center cursor-help group" title="Earned 100 XP">
                <span className="text-xl group-hover:scale-110 transition">⚡</span>
                <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase text-center truncate w-full">XP Cadet</span>
              </div>
              <div className="bg-space-950/60 border border-space-800 rounded-xl p-2 flex flex-col items-center justify-center cursor-help group" title="3-Day Coding Streak">
                <span className="text-xl group-hover:scale-110 transition">🔥</span>
                <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase text-center truncate w-full">Day Tripper</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
