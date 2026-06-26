import { create } from 'zustand';

// Static Shop Items configuration
export const SHOP_ITEMS = {
  avatars: [
    { id: 'cypher', name: 'Cypher Ghost', price: 150, image: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=cypher' },
    { id: 'neon', name: 'Neon Samurai', price: 300, image: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=samurai' },
    { id: 'apex', name: 'Apex Predator', price: 500, image: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=apex' },
    { id: 'oracle', name: 'AI Oracle', price: 800, image: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=oracle' }
  ],
  titles: [
    { id: 'stack_slayer', name: 'Stack Slayer', price: 100 },
    { id: 'binary_baron', name: 'Binary Baron', price: 200 },
    { id: 'borrow_checker', name: 'Rust Conqueror', price: 350 },
    { id: 'glitch_hunter', name: 'Bug Hunter', price: 400 },
    { id: 'god_mode', name: 'Kernel Archmage', price: 1000 }
  ],
  frames: [
    { id: 'neon_blue', name: 'Blue Laser Glow', price: 150, class: 'ring-4 ring-cyber-blue shadow-glow-blue' },
    { id: 'pulse_pink', name: 'Cyberpunk Pulse', price: 250, class: 'ring-4 ring-cyber-pink shadow-glow-pink animate-pulse-glow' },
    { id: 'gold_glory', name: 'Aureum Ring', price: 500, class: 'ring-4 ring-cyber-gold shadow-glow-gold' }
  ]
};

export const useGameStore = create((set, get) => ({
  // Player Profile State
  username: 'PixelKnight',
  selectedAvatar: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=pixel',
  selectedTitle: 'Beginner Byte',
  selectedFrame: '',
  level: 1,
  xp: 150,
  xpToNextLevel: 1000,
  coins: 450,
  streak: 3,
  lastLoginDate: null,

  // Game Progress State
  activeTab: 'landing',
  activeWorld: 'python',
  activeMissionId: 'py-1',
  completedMissions: {
    'py-1': true,
  },
  unlockedWorlds: ['python', 'html_css', 'javascript'], // initial unlocked worlds
  showLevelUp: false,

  // Inventory
  purchasedAvatars: ['https://api.dicebear.com/7.x/bottts-neutral/svg?seed=pixel'],
  purchasedTitles: ['Beginner Byte'],
  purchasedFrames: [''],

  // Action: Complete Mission
  completeMission: (missionId, xpReward, coinsReward) => {
    const currentCompleted = get().completedMissions;
    if (currentCompleted[missionId]) {
      // Already completed, just add small repeated reward or return
      get().addXP(Math.round(xpReward * 0.2));
      get().addCoins(Math.round(coinsReward * 0.2));
      return;
    }

    set((state) => ({
      completedMissions: { ...state.completedMissions, [missionId]: true },
    }));

    get().addXP(xpReward);
    get().addCoins(coinsReward);
  },

  // Action: Add XP with level up logic
  addXP: (amount) => {
    set((state) => {
      let newXp = state.xp + amount;
      let currentLevel = state.level;
      let xpRequired = state.xpToNextLevel;
      let leveledUp = false;

      while (newXp >= xpRequired) {
        newXp -= xpRequired;
        currentLevel += 1;
        xpRequired = currentLevel * 1000; // Level 2: 2000, Level 3: 3000 etc.
        leveledUp = true;
      }

      if (leveledUp) {
        // Trigger canvas-confetti dynamically from component
        return {
          xp: newXp,
          level: currentLevel,
          xpToNextLevel: xpRequired,
          showLevelUp: true,
          coins: state.coins + (currentLevel * 100), // Coin reward for leveling up
        };
      }

      return { xp: newXp };
    });
  },

  dismissLevelUp: () => set({ showLevelUp: false }),

  // Action: Add Coins
  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),

  // Action: Buy Item from Store
  buyItem: (itemType, item) => {
    const { coins, purchasedAvatars, purchasedTitles, purchasedFrames } = get();
    if (coins < item.price) return false; // not enough coins

    if (itemType === 'avatar') {
      if (purchasedAvatars.includes(item.image)) return false;
      set((state) => ({
        coins: state.coins - item.price,
        purchasedAvatars: [...state.purchasedAvatars, item.image],
        selectedAvatar: item.image
      }));
    } else if (itemType === 'title') {
      if (purchasedTitles.includes(item.name)) return false;
      set((state) => ({
        coins: state.coins - item.price,
        purchasedTitles: [...state.purchasedTitles, item.name],
        selectedTitle: item.name
      }));
    } else if (itemType === 'frame') {
      if (purchasedFrames.includes(item.class)) return false;
      set((state) => ({
        coins: state.coins - item.price,
        purchasedFrames: [...state.purchasedFrames, item.class],
        selectedFrame: item.class
      }));
    }

    return true;
  },

  // Action: Select Cosmetics from inventory
  selectCosmetic: (itemType, value) => {
    if (itemType === 'avatar') {
      set({ selectedAvatar: value });
    } else if (itemType === 'title') {
      set({ selectedTitle: value });
    } else if (itemType === 'frame') {
      set({ selectedFrame: value });
    }
  },

  // Action: Unlock new language world
  unlockWorld: (worldId, price) => {
    const { coins, unlockedWorlds } = get();
    if (unlockedWorlds.includes(worldId)) return true;
    if (coins < price) return false;

    set((state) => ({
      coins: state.coins - price,
      unlockedWorlds: [...state.unlockedWorlds, worldId]
    }));
    return true;
  },

  setActiveWorld: (worldId) => set({ activeWorld: worldId }),
  setActiveMission: (missionId) => set({ activeMissionId: missionId }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  changeUsername: (name) => set({ username: name || 'CodeHero' }),
  
  claimDailyReward: () => {
    set((state) => ({
      coins: state.coins + 50,
      streak: state.streak + 1,
    }));
  }
}));
