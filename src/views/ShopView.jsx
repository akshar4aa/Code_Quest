import React, { useState } from 'react';
import { useGameStore, SHOP_ITEMS } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { ShoppingBag, Coins, Check, CreditCard, Sparkles, Gift, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ShopView() {
  const { 
    coins, 
    purchasedAvatars, 
    purchasedTitles, 
    purchasedFrames, 
    selectedAvatar,
    selectedTitle,
    selectedFrame,
    buyItem, 
    selectCosmetic,
    addCoins,
    addXP
  } = useGameStore();

  const [activeTab, setActiveTab] = useState('avatars');
  const [purchaseError, setPurchaseError] = useState(null);
  const [successItem, setSuccessItem] = useState(null);

  // Gamified RPG State
  const [lootBoxAward, setLootBoxAward] = useState(null);
  const [isLootSpinning, setIsLootSpinning] = useState(false);
  
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelPrize, setWheelPrize] = useState(null);
  const [wheelClaimed, setWheelClaimed] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);

  const handleTabClick = (tab) => {
    playSound.click();
    setActiveTab(tab);
    setPurchaseError(null);
    setSuccessItem(null);
    setLootBoxAward(null);
  };

  const handleAction = (itemType, item) => {
    playSound.click();
    
    // Check if already purchased
    const owned = isOwned(itemType, item);
    if (owned) {
      const val = itemType === 'avatar' ? item.image : itemType === 'title' ? item.name : item.class;
      selectCosmetic(itemType, val);
      playSound.success();
      return;
    }

    // Attempt purchase
    const success = buyItem(itemType, item);
    if (success) {
      playSound.success();
      setSuccessItem(item.name);
      setPurchaseError(null);
      setTimeout(() => setSuccessItem(null), 3000);
    } else {
      playSound.error();
      setPurchaseError('Insufficient coins in your personal vault!');
    }
  };

  const isOwned = (itemType, item) => {
    if (itemType === 'avatar') return purchasedAvatars.includes(item.image);
    if (itemType === 'title') return purchasedTitles.includes(item.name);
    if (itemType === 'frame') return purchasedFrames.includes(item.class);
    return false;
  };

  const isEquipped = (itemType, item) => {
    if (itemType === 'avatar') return selectedAvatar === item.image;
    if (itemType === 'title') return selectedTitle === item.name;
    if (itemType === 'frame') return selectedFrame === item.class;
    return false;
  };

  // -------------------------------------------------------------
  // GAMIFIED LOOT BOX OPENER
  // -------------------------------------------------------------
  const handleOpenLootBox = () => {
    if (coins < 100) {
      playSound.error();
      setPurchaseError('Insufficient coins inside your personal vault! Loot Box costs 100 🪙.');
      return;
    }
    playSound.click();
    setIsLootSpinning(true);
    setLootBoxAward(null);
    setPurchaseError(null);

    // Deduct coins
    addCoins(-100);

    setTimeout(() => {
      // Collect all items that user does NOT currently own
      const lockTitles = SHOP_ITEMS.titles.filter(t => !purchasedTitles.includes(t.name));
      const lockFrames = SHOP_ITEMS.frames.filter(f => !purchasedFrames.includes(f.class));
      const candidates = [];
      
      lockTitles.forEach(t => candidates.push({ type: 'title', item: t }));
      lockFrames.forEach(f => candidates.push({ type: 'frame', item: f }));

      if (candidates.length === 0) {
        // Refund and notify
        addCoins(100);
        playSound.error();
        setPurchaseError('You already own all shop cosmetics in our database!');
        setIsLootSpinning(false);
        return;
      }

      // Pick random prize
      const rolled = candidates[Math.floor(Math.random() * candidates.length)];
      
      // Unlock item using global buy logic
      buyItem(rolled.type, { ...rolled.item, price: 0 }); // price 0 since already paid
      
      playSound.success();
      setLootBoxAward({
        name: rolled.item.name,
        type: rolled.type === 'title' ? 'Cosmetic Title' : 'Laser Glow Border',
        image: rolled.type === 'frame' ? rolled.item.class : null
      });
      setIsLootSpinning(false);

      // Trigger Confetti
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }, 2000);
  };

  // -------------------------------------------------------------
  // DALLY PRIZE SPIN WHEEL
  // -------------------------------------------------------------
  const prizes = [
    { text: '+50 Coins', val: 50, type: 'coins' },
    { text: '+100 XP', val: 100, type: 'xp' },
    { text: '+150 Coins', val: 150, type: 'coins' },
    { text: '+200 XP', val: 200, type: 'xp' },
    { text: 'JACKPOT (500 🪙)', val: 500, type: 'coins' },
    { text: '+10 Coins (Sad)', val: 10, type: 'coins' }
  ];

  const handleSpinWheel = () => {
    if (wheelSpinning || wheelClaimed) return;
    playSound.click();
    setWheelSpinning(true);
    setWheelPrize(null);

    // Pick random prize index
    const prizeIdx = Math.floor(Math.random() * prizes.length);
    const stopAngle = 360 * 5 + (prizeIdx * (360 / prizes.length)); // Spin 5 times + offset
    setWheelRotation(stopAngle);

    setTimeout(() => {
      playSound.success();
      const prize = prizes[prizeIdx];
      setWheelPrize(prize);
      setWheelClaimed(true);
      setWheelSpinning(false);

      // Award rewards
      if (prize.type === 'coins') {
        addCoins(prize.val);
      } else {
        addXP(prize.val);
      }

      confetti({ particleCount: 50, spread: 45, origin: { y: 0.6 } });
    }, 4000); // 4 seconds animation
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white uppercase tracking-wider">COSMETIC STORE</h1>
          <p className="text-slate-400 text-sm">Deploy earned coins to unlock high-fidelity identity assets and daily wheels.</p>
        </div>

        {/* Coins indicator */}
        <div className="flex items-center gap-2 px-5 py-2 rounded-xl bg-space-900 border border-cyber-gold/40 text-cyber-gold font-bold shadow-glow-purple">
          <Coins className="w-5 h-5" />
          <span className="text-sm tracking-widest">{coins} COINS</span>
        </div>
      </div>

      {/* Tab Selectors */}
      <div className="flex gap-2 border-b border-space-850 pb-px">
        {[
          { id: 'avatars', label: 'Avatars', icon: '🤖' },
          { id: 'titles', label: 'Titles', icon: '🏷️' },
          { id: 'frames', label: 'Laser Frames', icon: '💫' },
          { id: 'loot', label: 'RPG Loot Center', icon: '🎁' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`px-5 py-3 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 border-b-2 transition ${
              activeTab === tab.id 
                ? 'border-cyber-purple text-cyber-purple' 
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {purchaseError && (
        <div className="bg-cyber-pink/10 border border-cyber-pink/30 text-cyber-pink rounded-xl p-3 text-xs font-bold uppercase tracking-wider">
          ⚠️ {purchaseError}
        </div>
      )}

      {successItem && (
        <div className="bg-cyber-emerald/10 border border-cyber-emerald/30 text-cyber-emerald rounded-xl p-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyber-gold animate-bounce" />
          Successfully unlocked and equipped "{successItem}"!
        </div>
      )}

      {/* SHOP GRID */}
      {activeTab === 'avatars' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {SHOP_ITEMS.avatars.map(item => {
            const owned = isOwned('avatar', item);
            const equipped = isEquipped('avatar', item);
            return (
              <div key={item.id} className="glass-panel border-space-800 p-5 flex flex-col items-center justify-between text-center">
                <div className={`relative w-20 h-20 rounded-full bg-space-950 flex items-center justify-center p-1 mb-4 ${equipped ? 'ring-4 ring-cyber-purple shadow-glow-purple' : 'border border-space-800'}`}>
                  <img src={item.image} alt={item.name} className="w-full h-full rounded-full" />
                </div>
                <div className="font-bold text-sm text-white mb-1">{item.name}</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-4">CYBERNETIC AVATAR</div>
                
                <button
                  onClick={() => handleAction('avatar', item)}
                  className={`w-full py-2 rounded-xl text-xs font-extrabold uppercase tracking-widest transition duration-200 ${
                    equipped 
                      ? 'bg-space-950 border border-cyber-purple text-cyber-purple cursor-default' 
                      : owned 
                        ? 'bg-space-850 hover:bg-space-800 border border-slate-700 text-slate-350'
                        : 'bg-cyber-purple hover:bg-cyber-purple/80 text-white shadow-glow-purple shadow-sm'
                  }`}
                >
                  {equipped ? 'EQUIPPED' : owned ? 'EQUIP' : `${item.price} 🪙`}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'titles' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {SHOP_ITEMS.titles.map(item => {
            const owned = isOwned('title', item);
            const equipped = isEquipped('title', item);
            return (
              <div key={item.id} className="glass-panel border-space-800 p-5 flex flex-col justify-between text-left group hover:border-space-700 transition">
                <div>
                  <div className="font-black text-sm text-cyber-neon mb-1 font-mono uppercase tracking-wider">{item.name}</div>
                  <p className="text-[10px] text-slate-400 mb-6">Equip to display on your global identity tags.</p>
                </div>
                
                <button
                  onClick={() => handleAction('title', item)}
                  className={`w-full py-2 rounded-xl text-xs font-extrabold uppercase tracking-widest transition duration-200 ${
                    equipped 
                      ? 'bg-space-950 border border-cyber-purple text-cyber-purple cursor-default' 
                      : owned 
                        ? 'bg-space-850 hover:bg-space-800 border border-slate-700 text-slate-350'
                        : 'bg-cyber-purple hover:bg-cyber-purple/80 text-white shadow-glow-purple shadow-sm'
                  }`}
                >
                  {equipped ? 'EQUIPPED' : owned ? 'EQUIP' : `${item.price} 🪙`}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'frames' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {SHOP_ITEMS.frames.map(item => {
            const owned = isOwned('frame', item);
            const equipped = isEquipped('frame', item);
            return (
              <div key={item.id} className="glass-panel border-space-800 p-5 flex flex-col items-center justify-between text-center">
                <div className={`relative w-16 h-16 rounded-full bg-space-950 flex items-center justify-center p-0.5 mb-6 ${item.class}`}>
                  <img src="https://api.dicebear.com/7.x/bottts-neutral/svg?seed=pixel" className="w-full h-full rounded-full" alt="Avatar frame preview" />
                </div>
                
                <div className="font-bold text-sm text-white mb-1">{item.name}</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-4">LASER GLOW BORDER</div>

                <button
                  onClick={() => handleAction('frame', item)}
                  className={`w-full py-2 rounded-xl text-xs font-extrabold uppercase tracking-widest transition duration-200 ${
                    equipped 
                      ? 'bg-space-950 border border-cyber-purple text-cyber-purple cursor-default' 
                      : owned 
                        ? 'bg-space-850 hover:bg-space-800 border border-slate-700 text-slate-350'
                        : 'bg-cyber-purple hover:bg-cyber-purple/80 text-white shadow-glow-purple shadow-sm'
                  }`}
                >
                  {equipped ? 'EQUIPPED' : owned ? 'EQUIP' : `${item.price} 🪙`}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* GAMIFIED RPG LOOT CENTER */}
      {activeTab === 'loot' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* LOOT BOX MODULE */}
          <div className="glass-panel border-space-850 p-6 flex flex-col justify-between text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-purple/15 to-transparent rounded-full blur-xl pointer-events-none"></div>
            
            <div>
              <h3 className="font-extrabold text-lg text-white uppercase tracking-wider mb-2 flex items-center justify-center gap-2">
                <Gift className="w-5 h-5 text-cyber-purple animate-bounce" />
                Mystery Cosmetic Box
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed mb-6">
                Consume 100 coins to roll a mystery drop! Yields high tier cosmetic titles or glowing avatar laser frames.
              </p>

              {/* Loot Box visual representation */}
              <div className="relative w-36 h-36 mx-auto flex items-center justify-center border border-space-800 rounded-2xl bg-space-950/60 p-4 mb-6 shadow-inner">
                {isLootSpinning ? (
                  <div className="text-5xl animate-spin" style={{ animationDuration: '0.8s' }}>🎁</div>
                ) : lootBoxAward ? (
                  <div className="animate-fade-in flex flex-col items-center">
                    {lootBoxAward.image ? (
                      <div className={`w-14 h-14 rounded-full bg-space-950 flex items-center justify-center p-0.5 mb-2 ${lootBoxAward.image}`}>
                        <img src={selectedAvatar} className="w-full h-full rounded-full" alt="Loot award preview" />
                      </div>
                    ) : (
                      <span className="text-3xl mb-2">🏆</span>
                    )}
                    <div className="text-cyber-neon font-black text-xs uppercase font-mono tracking-widest">{lootBoxAward.name}</div>
                    <div className="text-[9px] text-slate-500 uppercase mt-0.5">{lootBoxAward.type}</div>
                  </div>
                ) : (
                  <div className="text-5xl animate-float">🎁</div>
                )}
              </div>
            </div>

            <button
              onClick={handleOpenLootBox}
              disabled={isLootSpinning}
              className="w-full btn-cyber-primary text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Coins className="w-4 h-4" />
              {isLootSpinning ? 'Decrypting Loot...' : 'Open Mystery Box (100 🪙)'}
            </button>
          </div>

          {/* DALLY SPIN WHEEL MODULE */}
          <div className="glass-panel border-space-850 p-6 flex flex-col justify-between text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-blue/15 to-transparent rounded-full blur-xl pointer-events-none"></div>
            
            <div>
              <h3 className="font-extrabold text-lg text-white uppercase tracking-wider mb-2 flex items-center justify-center gap-2">
                <RotateCcw className="w-5 h-5 text-cyber-blue" />
                Daily Fortune Spinner
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed mb-6">
                Spin the fortune wheel once per day to secure coin bonuses and XP boosters.
              </p>

              {/* Wheel graphics */}
              <div className="relative w-44 h-44 mx-auto flex items-center justify-center mb-6">
                {/* Pointer indicator */}
                <div className="absolute top-0 w-4 h-4 bg-cyber-pink border-t-2 border-white rotate-45 z-20 shadow-glow-pink"></div>
                
                {/* Spinner Circle */}
                <div 
                  className="w-40 h-40 rounded-full border-4 border-space-800 bg-space-950 relative overflow-hidden flex items-center justify-center text-[10px] font-bold text-slate-400 shadow-lg transition-transform duration-4000 ease-out"
                  style={{ 
                    transform: `rotate(-${wheelRotation}deg)`,
                    backgroundImage: 'conic-gradient(from 0deg, #1e1e38 0deg 60deg, #111122 60deg 120deg, #1e1e38 120deg 180deg, #111122 180deg 240deg, #1e1e38 240deg 300deg, #111122 300deg 360deg)'
                  }}
                >
                  <div className="absolute w-full h-px bg-space-800/40"></div>
                  <div className="absolute w-px h-full bg-space-800/40"></div>
                  
                  {/* Wheel Sectors Text (Simulated labels around borders) */}
                  <span className="absolute text-[8px] font-black uppercase text-cyber-gold" style={{ transform: 'rotate(30deg) translateY(-50px)' }}>Jackpot</span>
                  <span className="absolute text-[8px] font-semibold text-slate-350" style={{ transform: 'rotate(90deg) translateY(-50px)' }}>+50c</span>
                  <span className="absolute text-[8px] font-semibold text-cyber-blue" style={{ transform: 'rotate(150deg) translateY(-50px)' }}>+100xp</span>
                  <span className="absolute text-[8px] font-semibold text-slate-350" style={{ transform: 'rotate(210deg) translateY(-50px)' }}>+10c</span>
                  <span className="absolute text-[8px] font-semibold text-cyber-blue" style={{ transform: 'rotate(270deg) translateY(-50px)' }}>+200xp</span>
                  <span className="absolute text-[8px] font-semibold text-slate-350" style={{ transform: 'rotate(330deg) translateY(-50px)' }}>+150c</span>
                  
                  {/* Center hub */}
                  <div className="w-8 h-8 rounded-full bg-space-900 border-2 border-cyber-blue flex items-center justify-center text-xs shadow-glow-blue z-10">
                    🌀
                  </div>
                </div>
              </div>

              {/* Prize announcement */}
              {wheelPrize && (
                <div className="animate-fade-in text-cyber-neon font-black text-sm uppercase font-mono tracking-widest mb-4">
                  ⭐ WINNER: {wheelPrize.text}!
                </div>
              )}
            </div>

            <button
              onClick={handleSpinWheel}
              disabled={wheelSpinning || wheelClaimed}
              className={`w-full py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition duration-200 ${
                wheelClaimed 
                  ? 'bg-space-950 border border-space-850 text-slate-650 cursor-not-allowed' 
                  : 'btn-cyber-secondary flex items-center justify-center gap-2 shadow-glow-blue'
              }`}
            >
              {wheelClaimed ? 'Spun Today' : wheelSpinning ? 'Spinning wheel...' : 'Spin Daily Wheel'}
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
