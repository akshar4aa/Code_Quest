import React, { useState, useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { WORLDS } from '../data/coursesData';
import { 
  Play, Check, AlertTriangle, Lightbulb, Bot, 
  Send, Sparkles, HelpCircle, RefreshCw, ChevronRight,
  Shield, Skull, Heart, Trophy, ArrowLeft, Zap, RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PlaygroundView() {
  const { 
    activeWorld, 
    activeMissionId, 
    completeMission, 
    setActiveTab,
    addCoins,
    addXP
  } = useGameStore();

  // Find active world
  const world = WORLDS.find(w => w.id === activeWorld) || WORLDS[0];
  
  // Detect if activeMissionId is a boss battle
  const isBossBattle = activeMissionId.endsWith('_boss');
  
  // Get active mission
  const activeMission = isBossBattle 
    ? {
        id: world.boss.id,
        title: world.boss.codeChallenge.title,
        subtitle: 'BOSS SHOWDOWN',
        description: `${world.boss.description}\n\nTask: ${world.boss.codeChallenge.description}`,
        instruction: 'Resolve the challenge using code to deal maximum damage to the boss!',
        startingCode: world.boss.codeChallenge.startingCode,
        language: world.boss.codeChallenge.language,
        xpReward: world.boss.rewardXp,
        coinsReward: world.boss.rewardCoins,
        hints: ['Recursion needs a base case to stop infinite loops.', 'Return 1 for n = 0 or n = 1.', 'Call factorial(n - 1) inside the return.'],
        testCases: world.boss.codeChallenge.testCases
      }
    : world.missions.find(m => m.id === activeMissionId) || world.missions[0];

  const [code, setCode] = useState(activeMission.startingCode);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [activeHintIndex, setActiveHintIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  
  // RPG State
  const [bossHp, setBossHp] = useState(isBossBattle ? world.boss.hp : 80);
  const maxBossHp = isBossBattle ? world.boss.hp : 80;
  const [playerHp, setPlayerHp] = useState(3); // 3 Hearts (max)
  const [mana, setMana] = useState(100); // 100 Mana for AI aids
  const [combatLog, setCombatLog] = useState([
    `⚔️ Combat Initiated! You stand before the challenges of ${world.name}.`
  ]);
  const [bossDamageAnim, setBossDamageAnim] = useState(false);
  const [playerDamageAnim, setPlayerDamageAnim] = useState(false);
  const [bossDefeated, setBossDefeated] = useState(false);
  const [playerDefeated, setPlayerDefeated] = useState(false);
  const [damageDealt, setDamageDealt] = useState(0);

  // AI Mentor state
  const [aiChat, setAiChat] = useState([
    { sender: 'bot', text: `Greetings, Cadet! I am your AI Mentor. I am analyzing your progress on "${activeMission.title}". Ask me for hints or to explain compilation issues! Asking me queries consumes 15 Mana Energy.` }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  // Reset code when active mission changes
  useEffect(() => {
    setCode(activeMission.startingCode);
    setConsoleLogs([]);
    setTestResults([]);
    setActiveHintIndex(-1);
    setBossHp(maxBossHp);
    setPlayerHp(3);
    setMana(100);
    setBossDefeated(false);
    setPlayerDefeated(false);
    setCombatLog([
      `⚔️ Combat Initiated! You stand before the challenges of ${world.name}.`
    ]);
  }, [activeMissionId, activeWorld]);

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat]);

  const addCombatMessage = (msg) => {
    setCombatLog(prev => [msg, ...prev]);
  };

  // Run and Compile Code
  const handleRunCode = () => {
    if (playerDefeated || bossDefeated) return;
    playSound.click();
    setIsRunning(true);
    setConsoleLogs(['[COMMENCING COMPILE ORBITAL STAGE...]', `[TARGET LANGUAGE: ${activeMission.language.toUpperCase()}]`]);
    setTestResults([]);

    addCombatMessage(`✨ Player casts code execution spell in ${activeMission.language.toUpperCase()}!`);

    setTimeout(() => {
      const logs = [];
      let success = true;

      if (activeMission.language === 'javascript') {
        const originalLog = console.log;
        console.log = (...args) => {
          logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
        };

        try {
          const result = new Function(code)();
          if (result !== undefined) {
            logs.push(`Returned: ${result}`);
          }
        } catch (e) {
          logs.push(`Error: ${e.message}`);
          success = false;
        }

        console.log = originalLog;
      } else {
        logs.push('[SIMULATING SANDBOX INTERPRETER COMPLIANCE...]');
        logs.push('[VERIFYING COMPILER BOUNDARIES...]');
      }

      // Check test cases
      const results = activeMission.testCases.map((tc, idx) => {
        let pass = false;
        
        if (activeMission.language === 'javascript') {
          pass = logs.some(log => log.includes(tc.expected)) || (tc.regex && tc.regex.test(code));
        } else {
          pass = tc.regex ? tc.regex.test(code) : code.includes(tc.expected);
        }

        if (!pass) success = false;
        return {
          id: idx,
          name: `Test Case ${idx + 1}: Check logic against constraint "${tc.input || tc.expected}"`,
          passed: pass
        };
      });

      if (success) {
        logs.push('✓ ALL COMPILER CONSTRAINTS PASSED SUCCESSFULLY!');
      } else {
        logs.push('❌ SYSTEM DETECTED SYNTAX OR LOGICAL IRREGULARITY.');
      }

      setConsoleLogs(prev => [...prev, ...logs]);
      setTestResults(results);
      setIsRunning(false);

      if (success) {
        handleSuccess(results.length);
      } else {
        handleFailure();
      }
    }, 1200);
  };

  const handleSuccess = (casesCount) => {
    playSound.success();
    setMana(prev => Math.min(prev + 30, 100)); // Refill mana
    
    // Deal damage to Boss!
    setBossDamageAnim(true);
    const dmg = Math.round(maxBossHp / casesCount);
    setDamageDealt(dmg);
    addCombatMessage(`💥 CRITICAL STRIKE! Player deals ${dmg} damage to the enemy!`);
    
    setTimeout(() => {
      setBossHp(prev => {
        const nextHp = Math.max(prev - dmg, 0);
        if (nextHp <= 0) {
          handleBossDefeated();
        }
        return nextHp;
      });
      setBossDamageAnim(false);
    }, 800);
  };

  const handleFailure = () => {
    playSound.error();
    setPlayerDamageAnim(true);
    addCombatMessage(`💥 BACKLASH! Compiler returns syntax distortion. Player takes 1 Heart damage!`);
    
    setTimeout(() => {
      setPlayerHp(prev => {
        const nextHp = Math.max(prev - 1, 0);
        if (nextHp <= 0) {
          setPlayerDefeated(true);
          addCombatMessage('💀 PLAYER DEFEATED! The code core collapsed.');
        }
        return nextHp;
      });
      setPlayerDamageAnim(false);
    }, 800);
  };

  const handleBossDefeated = () => {
    setBossDefeated(true);
    addCombatMessage(`🏆 VICTORY! Guardian defeated. Rewards dispatched.`);
    completeMission(activeMission.id, activeMission.xpReward, activeMission.coinsReward);
    
    // Mega confetti burst!
    const end = Date.now() + (2 * 1000);
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleRespawn = () => {
    playSound.success();
    setPlayerHp(3);
    setMana(100);
    setPlayerDefeated(false);
    setBossHp(maxBossHp);
    setCode(activeMission.startingCode);
    setConsoleLogs([]);
    setTestResults([]);
    setActiveHintIndex(-1);
    setCombatLog([
      `⚔️ Respawn Complete. Code Core restored. Fight on!`
    ]);
  };

  // AI chat question handling
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    
    if (mana < 15) {
      playSound.error();
      addCombatMessage('⚠️ INSUFFICIENT ENERGY! Need 15 Mana to query AI Mentor.');
      return;
    }

    playSound.click();
    setMana(prev => Math.max(prev - 15, 0)); // consume mana

    const userText = chatInput;
    setAiChat(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');

    addCombatMessage('💬 Querying AI mentor. Spent 15 Mana Energy.');

    // Generate responsive prompt based on code analysis
    setTimeout(() => {
      let reply = '';
      const lowercaseUser = userText.toLowerCase();

      if (lowercaseUser.includes('hint') || lowercaseUser.includes('help') || lowercaseUser.includes('stuck')) {
        reply = `I suggest checking your variable declarations. Active instructions indicate: "${activeMission.instruction}". You can also click the lightbulb icon to unlock the official hints!`;
      } else if (lowercaseUser.includes('error') || lowercaseUser.includes('fix') || lowercaseUser.includes('wrong')) {
        if (activeMission.language === 'python' && code.includes('let ')) {
          reply = "Greetings Cadet! I detected a Javascript declaration keyword `let` inside a Python script. In Python, you do not write `let` or `var` to initialize variables, just write: `portal_key = 'OPEN_SESAME'`.";
        } else if (activeMission.language === 'rust' && !code.includes('let mut')) {
          reply = "The Rust compiler is strict about ownership and variable mutability. Remember, variables are immutable by default in Rust. Use the `let mut` statement so you can update values.";
        } else if (activeMission.language === 'css' && !code.includes('flex')) {
          reply = "To satisfy the Minotaur, configure `.portal` with flex rules using: `display: flex;` then use centering tags.";
        } else {
          reply = `Check the active requirements for your mission: "${activeMission.instruction}". Ensure you write the identifiers exactly as spelled.`;
        }
      } else if (lowercaseUser.includes('answer') || lowercaseUser.includes('solution') || lowercaseUser.includes('give me code')) {
        reply = "I cannot transmit the direct code packet solution due to Academy restrictions. Try to declare variables exactly, write clean loops, or explain your logic so I can guide you!";
      } else {
        reply = `Interesting query, cadet. Your current workspace language is ${activeMission.language.toUpperCase()}. Make sure your compiler definitions match this syntax! Let me know if you'd like another hint.`;
      }

      setAiChat(prev => [...prev, { sender: 'bot', text: reply }]);
      playSound.success();
    }, 1000);
  };

  const handleRevealHint = () => {
    if (mana < 30) {
      playSound.error();
      addCombatMessage('⚠️ INSUFFICIENT ENERGY! Need 30 Mana to unlock hints.');
      return;
    }
    if (activeHintIndex < activeMission.hints.length - 1) {
      playSound.click();
      setMana(prev => Math.max(prev - 30, 0)); // consume mana
      setActiveHintIndex(prev => prev + 1);
      addCombatMessage('💡 Decoded a quest hint. Spent 30 Mana Energy.');
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left h-full">
      {/* Back button */}
      <div className="flex items-center gap-2">
        <button 
          onClick={() => { playSound.click(); setActiveTab('roadmap'); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-space-900 border border-space-800 text-xs font-bold text-slate-400 hover:text-white transition uppercase tracking-wider"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Map Deck
        </button>
        <span className="text-slate-500 font-semibold">/</span>
        <span className="text-slate-350 font-semibold uppercase text-xs tracking-wider">{world.name} - {activeMission.title}</span>
      </div>

      {/* RPG BATTLE METERS (Player HP and Boss HP side-by-side) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* PLAYER STATUS (HEARTS & MANA) */}
        <div className={`glass-panel border-space-800 p-4 transition-all duration-350 relative overflow-hidden ${
          playerDamageAnim ? 'bg-red-950/20 border-red-500 ring-2 ring-red-500 animate-shake' : ''
        }`}>
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/5 to-transparent"></div>
          <div className="relative z-10 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-400">
              <span className="flex items-center gap-1 uppercase">🛡️ Player Status (Byte Mage)</span>
              <span className="text-cyber-blue font-bold">MANA: {mana}/100</span>
            </div>

            <div className="flex justify-between items-center mt-1">
              {/* Hearts representation */}
              <div className="flex gap-1.5">
                {Array.from({ length: 3 }).map((_, idx) => {
                  const filled = idx < playerHp;
                  return (
                    <Heart 
                      key={idx} 
                      className={`w-6 h-6 transition-all duration-300 ${
                        filled ? 'text-cyber-pink fill-cyber-pink shadow-glow-pink scale-110' : 'text-space-800 fill-space-950'
                      }`} 
                    />
                  );
                })}
              </div>

              {/* Mana slider */}
              <div className="w-40 h-2.5 bg-space-950 rounded-full border border-space-850 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-cyber-blue transition-all duration-300"
                  style={{ width: `${mana}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* ENEMY / BOSS STATUS HP BAR */}
        <div className={`glass-panel border-space-800 p-4 transition-all duration-350 relative overflow-hidden ${
          bossDamageAnim ? 'bg-cyber-pink/10 border-cyber-pink ring-2 ring-cyber-pink animate-bounce' : ''
        }`}>
          <div className="absolute inset-0 bg-gradient-to-l from-cyber-pink/5 to-transparent"></div>
          <div className="relative z-10 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-400">
              <span className="flex items-center gap-1.5 uppercase">
                <Skull className="w-3.5 h-3.5 text-cyber-pink" /> 
                {isBossBattle ? `REALM BOSS: ${world.boss.name}` : `MINION: Syntax Sentry`}
              </span>
              <span className="text-cyber-pink font-bold">{bossHp}/{maxBossHp} HP</span>
            </div>

            <div className="flex items-center gap-3 mt-1">
              <span className="text-2xl">{isBossBattle ? world.boss.avatar : '🤖'}</span>
              <div className="flex-1 h-4 bg-space-950 rounded-full border border-space-850 overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-red-600 via-cyber-pink to-pink-500 shadow-glow-pink transition-all duration-300"
                  style={{ width: `${(bossHp / maxBossHp) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* COMBAT WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[500px] relative">
        
        {/* LEFT COLUMN: CODE EDITOR & INPUT LOGS */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Mission Guidelines */}
          <div className="glass-panel border-space-850 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-2 text-glow-blue flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyber-blue" />
              Active quest
            </h2>
            <div className="text-xs text-slate-350 leading-relaxed mb-4 bg-space-950/60 p-3 rounded-xl border border-space-850 whitespace-pre-line leading-relaxed">
              {activeMission.description}
            </div>
            
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Quest Objectives</div>
            <div className="bg-space-950/30 border border-space-850 rounded-xl p-3 text-xs text-cyber-neon font-bold">
              ⚔️ {activeMission.instruction}
            </div>
          </div>

          {/* Code sandbox block */}
          <div className="glass-panel border-space-800 flex flex-col overflow-hidden min-h-[350px]">
            
            <div className="bg-space-950/90 border-b border-space-800 px-4 py-2.5 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-400 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse"></span>
                src/quest_main.{activeMission.language === 'python' ? 'py' : activeMission.language === 'rust' ? 'rs' : activeMission.language === 'sql' ? 'sql' : activeMission.language === 'css' ? 'css' : 'js'}
              </span>
              <button 
                onClick={() => { playSound.click(); setCode(activeMission.startingCode); }}
                className="text-[10px] text-slate-500 hover:text-white uppercase tracking-wider flex items-center gap-1.5 transition"
                title="Reset code"
              >
                <RefreshCw className="w-3 h-3" />
                Reset Sandbox
              </button>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full flex-1 p-4 playground-editor text-sm text-cyber-neon focus:outline-none resize-none font-mono"
              rows={12}
              disabled={playerDefeated || bossDefeated}
            />

            <div className="bg-space-950 border-t border-space-850 p-4 flex items-center justify-end gap-3">
              <button
                onClick={handleRunCode}
                disabled={isRunning || playerDefeated || bossDefeated}
                className="btn-cyber-primary flex items-center gap-2 text-xs uppercase font-extrabold tracking-widest shadow-glow-pink py-2.5 px-6"
              >
                <Play className="w-4 h-4 fill-white" />
                {isRunning ? 'Compiling spell...' : 'Cast Spell (Run)'}
              </button>
            </div>
          </div>

          {/* Console Outputs */}
          <div className="glass-panel border-space-800 p-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Compiler Stream</h3>
            <div className="bg-space-950 border border-space-850 p-4 rounded-xl min-h-[100px] max-h-[180px] overflow-y-auto font-mono text-xs text-left">
              {consoleLogs.length > 0 ? (
                consoleLogs.map((log, idx) => {
                  let logColor = 'text-slate-400';
                  if (log.startsWith('✓')) logColor = 'text-cyber-emerald font-bold';
                  if (log.startsWith('❌') || log.startsWith('Error')) logColor = 'text-cyber-pink font-bold';
                  if (log.startsWith('[')) logColor = 'text-cyber-blue';
                  return (
                    <div key={idx} className={`${logColor} mb-1`}>
                      {log}
                    </div>
                  );
                })
              ) : (
                <div className="text-slate-650">Sandbox idle. Ready to parse spell input...</div>
              )}
            </div>

            {testResults.length > 0 && (
              <div className="mt-4 flex flex-col gap-2 border-t border-space-850 pt-4">
                {testResults.map(tr => (
                  <div key={tr.id} className="flex items-center gap-2 text-xs">
                    {tr.passed ? (
                      <Check className="w-4 h-4 text-cyber-emerald" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-cyber-pink" />
                    )}
                    <span className={tr.passed ? 'text-slate-300 font-semibold' : 'text-slate-500 font-medium'}>
                      {tr.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: COMBAT FEED LOG & AI MENTOR */}
        <div className="flex flex-col gap-6">
          
          {/* RPG Turn-based Combat log */}
          <div className="glass-panel border-space-800 p-5">
            <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-3 flex items-center gap-2">
              <RotateCcw className="w-4.5 h-4.5 text-cyber-pink" />
              Combat Feed Log
            </h2>
            <div className="bg-space-950 border border-space-850 p-3 rounded-xl min-h-[120px] max-h-[180px] overflow-y-auto font-mono text-[10px] text-left flex flex-col gap-1.5">
              {combatLog.map((log, idx) => (
                <div key={idx} className="text-slate-300 border-b border-space-900/60 pb-1 font-semibold leading-relaxed">
                  {log}
                </div>
              ))}
            </div>
          </div>

          {/* Decodable Hints panel */}
          <div className="glass-panel border-space-800 p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-extrabold text-white text-md uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-cyber-gold animate-bounce" />
                Spell Decodes
              </h2>
              <span className="text-[10px] text-cyber-gold font-bold uppercase">Cost: 30 Mana</span>
            </div>
            
            <div className="flex flex-col gap-3">
              {Array.from({ length: activeHintIndex + 1 }).map((_, idx) => (
                <div key={idx} className="bg-space-950/60 border border-cyber-gold/20 p-3 rounded-xl text-xs text-slate-350 leading-relaxed text-left border-l-4 border-l-cyber-gold">
                  💡 {activeMission.hints[idx]}
                </div>
              ))}
              
              <button
                onClick={handleRevealHint}
                disabled={activeHintIndex >= activeMission.hints.length - 1 || mana < 30 || playerDefeated || bossDefeated}
                className={`w-full py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition ${
                  activeHintIndex >= activeMission.hints.length - 1 || mana < 30
                    ? 'bg-space-950 border-space-850 text-slate-650 cursor-not-allowed'
                    : 'bg-space-900 border-cyber-gold/30 hover:border-cyber-gold/80 text-cyber-gold active:scale-95'
                }`}
              >
                Reveal Decode ({activeHintIndex + 2} / {activeMission.hints.length})
              </button>
            </div>
          </div>

          {/* AI mentor panel */}
          <div className="glass-panel border-space-800 flex flex-col h-[340px] overflow-hidden">
            <div className="bg-space-950/80 border-b border-space-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cyber-purple/10 border border-cyber-purple flex items-center justify-center text-cyber-purple shadow-glow-purple">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
                <div className="text-left">
                  <div className="font-extrabold text-xs text-white uppercase tracking-wider">AI Mentor</div>
                  <div className="text-[8px] text-cyber-emerald font-bold uppercase tracking-widest animate-pulse">Online hologram</div>
                </div>
              </div>
              <span className="text-[9px] text-cyber-blue font-bold uppercase font-mono">15 Mana/Msg</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 font-sans text-xs">
              {aiChat.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[85%] rounded-2xl p-3 ${
                    msg.sender === 'user'
                      ? 'bg-cyber-purple text-white self-end rounded-tr-none'
                      : 'bg-space-950 border border-space-800 text-slate-300 self-start rounded-tl-none leading-relaxed text-left'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="p-3 border-t border-space-850 bg-space-950 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask Mentor..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                className="flex-1 bg-space-900 border border-space-800 focus:border-cyber-purple/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none transition"
                disabled={playerDefeated || bossDefeated}
              />
              <button 
                onClick={handleSendChat}
                disabled={playerDefeated || bossDefeated}
                className="p-2 rounded-xl bg-cyber-purple hover:bg-cyber-purple/80 text-white shadow-glow-purple active:scale-95 transition"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* GAME OVER RESPOND WINDOW */}
      {playerDefeated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm glass-panel border-red-500/50 shadow-glow-pink p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-red-600/10 to-transparent -z-10 animate-pulse"></div>
            
            <div className="w-20 h-20 mx-auto rounded-full bg-red-950 border-4 border-red-600 flex items-center justify-center text-red-500 shadow-glow-pink mb-6">
              <Skull className="w-10 h-10 animate-bounce" />
            </div>

            <h1 className="text-3xl font-extrabold text-white tracking-widest text-glow-pink uppercase font-sans mb-2">
              GAME OVER
            </h1>
            <p className="text-red-500 font-bold text-xs tracking-wider mb-6">
              YOUR COMPILER SYSTEM HAS COLLAPSED
            </p>

            <p className="text-slate-400 text-xs leading-relaxed mb-6">
              The guardian minion has counter-attacked and disrupted your memory buffers. Re-synthesize your core systems.
            </p>

            <button 
              onClick={handleRespawn}
              className="w-full btn-cyber-primary font-bold text-xs uppercase tracking-wider py-3 shadow-glow-pink flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Respawn & Try Again
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS OVERLAY BOX FOR MINIONS (Normal quests) */}
      {bossDefeated && !isBossBattle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm glass-panel border-cyber-emerald/50 shadow-glow-green p-8 text-center relative overflow-hidden">
            <div className="w-20 h-20 mx-auto rounded-full bg-cyber-emerald/10 border-4 border-cyber-emerald flex items-center justify-center text-cyber-emerald shadow-glow-green mb-6 animate-pulse">
              <Check className="w-10 h-10" />
            </div>

            <h1 className="text-2xl font-black text-white tracking-wider uppercase mb-1">
              QUEST RESOLVED!
            </h1>
            <p className="text-cyber-emerald font-bold text-xs tracking-wider mb-6 uppercase">
              Minion Terminated
            </p>

            <div className="bg-space-950 border border-space-850 rounded-xl p-4 mb-6 text-xs text-left flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase font-bold">XP earned:</span>
                <span className="text-cyber-blue font-extrabold">+{activeMission.xpReward} XP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase font-bold">Coins earned:</span>
                <span className="text-cyber-gold font-extrabold">+{activeMission.coinsReward} COINS</span>
              </div>
            </div>

            <button 
              onClick={() => { playSound.click(); setActiveTab('roadmap'); }}
              className="w-full btn-cyber-success font-bold text-xs uppercase tracking-wider py-3 shadow-glow-green"
            >
              Continue to Roadmap
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
