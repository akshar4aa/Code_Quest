import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codequest';
const JWT_SECRET = process.env.JWT_SECRET || 'codequest_jwt_super_secret_key';

// -------------------------------------------------------------
// MONGOOSE SCHEMAS & MODELS
// -------------------------------------------------------------
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  coins: { type: Number, default: 200 },
  streak: { type: Number, default: 0 },
  completedMissions: { type: Map, of: Boolean, default: {} },
  unlockedWorlds: { type: [String], default: ['python', 'html_css', 'javascript'] },
  selectedAvatar: { type: String, default: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=pixel' },
  selectedTitle: { type: String, default: 'Beginner Byte' },
  selectedFrame: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// -------------------------------------------------------------
// JWT AUTH SHIELD MIDDLEWARE
// -------------------------------------------------------------
const authShield = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access Denied. Token is missing.' });

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.userId = verified.userId;
    next();
  } catch (err) {
    res.status(400).json({ error: 'Invalid Token' });
  }
};

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// Register New Player
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    const existing = await User.findOne({ $or: [{ username }, { email }] });
    if (existing) return res.status(400).json({ error: 'Username or email already exists.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, username: user.username, level: user.level });
  } catch (err) {
    res.status(500).json({ error: 'Failed to register player.' });
  }
});

// Login Player
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid email credentials.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Incorrect password.' });

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, username: user.username, level: user.level });
  } catch (err) {
    res.status(500).json({ error: 'Failed to authenticate player.' });
  }
});

// Retrieve profile
app.get('/api/users/profile', authShield, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'Player profile not found.' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve profile.' });
  }
});

// Update Quest Completion progress
app.post('/api/quests/complete', authShield, async (req, res) => {
  try {
    const { missionId, xpReward, coinsReward } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'Player not found.' });

    // Mark completed
    user.completedMissions.set(missionId, true);

    // Apply XP
    let newXp = user.xp + xpReward;
    let nextLvlXp = user.level * 1000;
    while (newXp >= nextLvlXp) {
      newXp -= nextLvlXp;
      user.level += 1;
      user.coins += (user.level * 100); // Level bonus
      nextLvlXp = user.level * 1000;
    }
    user.xp = newXp;

    // Apply coins
    user.coins += coinsReward;
    await user.save();

    res.json({
      level: user.level,
      xp: user.xp,
      coins: user.coins,
      completedMissions: user.completedMissions
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to synchronize quest completion progress.' });
  }
});

// Get global leaderboards
app.get('/api/leaderboard', async (req, res) => {
  try {
    const users = await User.find()
      .select('username level xp selectedAvatar selectedTitle selectedFrame')
      .sort({ level: -1, xp: -1 })
      .limit(10);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch standings.' });
  }
});

// -------------------------------------------------------------
// CONNECTION SETUP
// -------------------------------------------------------------
if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(MONGO_URI)
    .then(() => {
      console.log('✓ Successfully connected to MongoDB database');
      app.listen(PORT, () => console.log(`✓ CodeQuest backend listening on port ${PORT}`));
    })
    .catch(err => {
      console.log('❌ Database connection failed. Running server in mock-sandbox fallback mode.');
      // Keep listening even if DB fails, allowing mock runs
      app.listen(PORT, () => console.log(`✓ CodeQuest API running (fallback mode) on port ${PORT}`));
    });
}

export default app;
