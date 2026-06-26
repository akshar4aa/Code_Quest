import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { playSound } from '../utils/audio';
import { 
  Users, Share2, Heart, MessageSquare, Copy, 
  Send, Plus, Award, Trophy, MapPin, Building
} from 'lucide-react';

export default function CommunityView() {
  const { username, level, selectedAvatar, selectedTitle, selectedFrame } = useGameStore();

  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'NullPointer',
      avatar: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=samurai',
      frame: 'ring-4 ring-cyber-pink shadow-glow-pink animate-pulse-glow',
      title: 'Rust Volcano Conqueror',
      level: 12,
      text: 'Just optimized my thread pooling model in Rust! Conquered the Borrow Checker Beast under 50 lines. Check out this slice pattern:',
      code: 'fn process_buffer(slice: &[u8]) {\n    let len = slice.len();\n    println!("Buffer segment: {}", len);\n}',
      likes: 24,
      liked: false,
      comments: [
        { author: 'ByteSlinger', text: 'Clean slice allocation! The borrow checker is crying.' }
      ]
    },
    {
      id: 2,
      author: 'HexSorcerer',
      avatar: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=oracle',
      frame: 'ring-4 ring-cyber-gold shadow-glow-gold',
      title: 'Kernel Archmage',
      level: 28,
      text: 'Wrote an interactive web layout centerer for HTML/CSS flexbox realms. Center coordinates aligned perfectly!',
      code: '.portal {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
      likes: 42,
      liked: false,
      comments: []
    }
  ]);

  const [postInput, setPostInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  
  // Comment inputs mapped by postId
  const [commentInputs, setCommentInputs] = useState({});

  // Leaderboard filters
  const [leaderboardTab, setLeaderboardTab] = useState('global');

  // Custom post submittal
  const handleCreatePost = () => {
    if (!postInput.trim()) return;
    playSound.success();

    const newPost = {
      id: Date.now(),
      author: username,
      avatar: selectedAvatar,
      frame: selectedFrame,
      title: selectedTitle,
      level: level,
      text: postInput,
      code: codeInput,
      likes: 0,
      liked: false,
      comments: []
    };

    setPosts([newPost, ...posts]);
    setPostInput('');
    setCodeInput('');
  };

  const handleLike = (postId) => {
    playSound.click();
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: p.liked ? p.likes - 1 : p.likes + 1,
          liked: !p.liked
        };
      }
      return p;
    }));
  };

  const handleFork = (code) => {
    playSound.success();
    navigator.clipboard.writeText(code);
    alert('Code copied to clipboard! Import it to your playground to test.');
  };

  const handleAddComment = (postId) => {
    const input = commentInputs[postId];
    if (!input || !input.trim()) return;
    playSound.click();

    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, { author: username, text: input.trim() }]
        };
      }
      return p;
    }));

    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  // Mock filterable leaderboard lists
  const rankings = {
    global: [
      { rank: 1, name: 'HexSorcerer', level: 28, xp: 9800, guild: 'Binary Guild', icon: '👑' },
      { rank: 2, name: 'NullPointer', level: 12, xp: 8250, guild: 'Compile Squad', icon: '⚔️' },
      { rank: 3, name: 'ByteCommander', level: 9, xp: 7900, guild: 'Stack Slayers', icon: '🛡️' },
      { rank: 4, name: 'PixelKnight', level: level, xp: level * 1000 + 150, guild: 'Academy Trainees', icon: '⚡' },
      { rank: 5, name: 'BufferOverflow', level: 6, xp: 4200, guild: 'Debugger Guild', icon: '🐛' }
    ],
    friends: [
      { rank: 1, name: 'NullPointer', level: 12, xp: 8250, guild: 'Compile Squad', icon: '⚔️' },
      { rank: 2, name: 'PixelKnight', level: level, xp: level * 1000 + 150, guild: 'Academy Trainees', icon: '⚡' },
      { rank: 3, name: 'BufferOverflow', level: 6, xp: 4200, guild: 'Debugger Guild', icon: '🐛' }
    ],
    college: [
      { rank: 1, name: 'MIT_Archmage', level: 32, xp: 12500, guild: 'MIT Coding', icon: '🎓' },
      { rank: 2, name: 'Stanford_Byte', level: 24, xp: 9100, guild: 'Stanford Devs', icon: '🎓' },
      { rank: 3, name: 'PixelKnight', level: level, xp: level * 1000 + 150, guild: 'Academy Trainees', icon: '⚡' }
    ],
    country: [
      { rank: 1, name: 'IndiByte', level: 35, xp: 14000, guild: 'India Devs', icon: '🇮🇳' },
      { rank: 2, name: 'HexSorcerer', level: 28, xp: 9800, guild: 'Binary Guild', icon: '👑' },
      { rank: 3, name: 'PixelKnight', level: level, xp: level * 1000 + 150, guild: 'Academy Trainees', icon: '⚡' }
    ]
  };

  const activeRanks = rankings[leaderboardTab];

  return (
    <div className="flex flex-col xl:flex-row gap-6 text-left">
      
      {/* LEFT: SOCIAL POSTS & SHARING FEED */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Post creation panel */}
        <div className="glass-panel border-space-850 p-5">
          <h2 className="font-extrabold text-white text-md uppercase tracking-wider mb-4 flex items-center gap-2">
            <Share2 className="w-5 h-5 text-cyber-blue" />
            Post Showcase
          </h2>
          <div className="flex flex-col gap-3">
            <textarea
              placeholder="What are you coding, Cadet? Share quests or post hints..."
              value={postInput}
              onChange={(e) => setPostInput(e.target.value)}
              rows={2}
              className="w-full bg-space-950 border border-space-800 focus:border-cyber-purple/50 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition resize-none leading-relaxed"
            />
            
            <textarea
              placeholder="Optional: Paste code snippet here..."
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              rows={2}
              className="w-full bg-space-950/80 border border-space-800 focus:border-cyber-purple/50 rounded-xl px-4 py-2 text-xs text-cyber-neon focus:outline-none transition font-mono resize-none"
            />

            <div className="flex justify-end mt-1">
              <button
                onClick={handleCreatePost}
                className="btn-cyber-primary flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-5 py-2"
              >
                <Plus className="w-4 h-4" /> Share to Nexus Feed
              </button>
            </div>
          </div>
        </div>

        {/* FEED LIST */}
        <div className="flex flex-col gap-5">
          {posts.map(post => (
            <div key={post.id} className="glass-panel border-space-800 p-5 flex flex-col gap-4">
              
              {/* Author header */}
              <div className="flex items-center justify-between border-b border-space-850/60 pb-3">
                <div className="flex items-center gap-3">
                  <div className={`relative w-10 h-10 rounded-full bg-space-950 flex items-center justify-center p-0.5 ${post.frame || 'border border-space-800'}`}>
                    <img src={post.avatar} alt="Author" className="w-full h-full rounded-full" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-space-900 border border-cyber-blue flex items-center justify-center text-[9px] font-bold text-cyber-blue">
                      {post.level}
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-sm text-white uppercase tracking-wide">{post.author}</div>
                    <div className="text-[9px] text-cyber-neon font-bold uppercase tracking-wider">{post.title}</div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-550 font-bold">ACTIVE FEED</span>
              </div>

              {/* Text Body */}
              <p className="text-xs text-slate-300 leading-relaxed">{post.text}</p>

              {/* Code Snippet Box */}
              {post.code && (
                <div className="relative group">
                  <pre className="p-3 rounded-xl bg-space-950 border border-space-850 font-mono text-xs text-cyber-neon text-left overflow-x-auto leading-normal">
                    {post.code}
                  </pre>
                  <button
                    onClick={() => handleFork(post.code)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-space-900 border border-space-800 hover:border-cyber-purple text-slate-400 hover:text-white transition opacity-0 group-hover:opacity-100"
                    title="Fork Code (Copy)"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Likes & Comments Footer summary */}
              <div className="flex items-center gap-6 border-t border-space-850/60 pt-3 text-xs">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-1.5 transition ${post.liked ? 'text-cyber-pink font-bold' : 'text-slate-400 hover:text-white'}`}
                >
                  <Heart className={`w-4 h-4 ${post.liked ? 'fill-cyber-pink' : ''}`} />
                  <span>{post.likes} Likes</span>
                </button>

                <div className="flex items-center gap-1.5 text-slate-400 cursor-default">
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.comments.length} Comments</span>
                </div>
              </div>

              {/* Comments Display Box */}
              {post.comments.length > 0 && (
                <div className="bg-space-950/40 border border-space-850 rounded-xl p-3 flex flex-col gap-2">
                  {post.comments.map((c, cidx) => (
                    <div key={cidx} className="text-xs text-left">
                      <span className="font-bold text-cyber-blue uppercase tracking-wide mr-1.5">{c.author}:</span>
                      <span className="text-slate-350">{c.text}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Field */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Post comment..."
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                  className="flex-1 bg-space-950 border border-space-800 focus:border-cyber-purple/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none transition"
                />
                <button
                  onClick={() => handleAddComment(post.id)}
                  className="p-2 bg-space-800 hover:bg-cyber-purple hover:text-white border border-cyber-purple/20 rounded-xl transition"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* RIGHT: LEADERBOARD STANDINGS */}
      <div className="w-full xl:w-96 glass-panel border-space-850 p-6 flex flex-col justify-between">
        <div>
          <h2 className="font-extrabold text-2xl text-white tracking-wider mb-2 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-cyber-gold" />
            Nexus Standing
          </h2>
          <p className="text-slate-450 text-[10px] font-semibold mb-6">COMPETE AND COMPILE FOR HIGHEST REPUTATION POINTS</p>
          
          {/* Subtabs filter */}
          <div className="grid grid-cols-4 gap-1 border-b border-space-850 pb-2 mb-4 text-center">
            {[
              { id: 'global', label: 'Global', icon: Trophy },
              { id: 'friends', label: 'Friends', icon: Users },
              { id: 'college', label: 'College', icon: Building },
              { id: 'country', label: 'Country', icon: MapPin }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { playSound.click(); setLeaderboardTab(tab.id); }}
                  className={`py-1 text-[10px] uppercase font-bold tracking-wider rounded border transition flex flex-col items-center justify-center gap-1 ${
                    leaderboardTab === tab.id
                      ? 'border-cyber-purple text-cyber-purple bg-cyber-purple/5'
                      : 'border-transparent text-slate-550 hover:text-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Ranking list */}
          <div className="flex flex-col gap-2">
            {activeRanks.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex items-center justify-between p-3 rounded-xl border transition ${
                  item.name === username 
                    ? 'bg-cyber-purple/10 border-cyber-purple/40 text-white shadow-glow-purple font-extrabold' 
                    : 'bg-space-900 border-space-850/70 hover:border-space-800 text-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-slate-500 font-extrabold w-4">{idx + 1}</span>
                  <div className="text-left">
                    <div className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1">
                      {item.name}
                      <span className="text-xs">{item.icon}</span>
                    </div>
                    <div className="text-[9px] text-slate-500 font-semibold">{item.guild}</div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xs text-cyber-blue font-bold font-mono">{item.xp} XP</div>
                  <div className="text-[8px] text-slate-500 font-semibold">LVL {item.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global stats summary */}
        <div className="mt-8 pt-4 border-t border-space-800/60 text-[10px] text-slate-500 font-bold uppercase flex justify-between">
          <span>Active Users: 12,854</span>
          <span>Sync Status: Real-time</span>
        </div>
      </div>

    </div>
  );
}
