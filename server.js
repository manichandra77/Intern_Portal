import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Dummy data
const users = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex@example.com",
    referralCode: "ALEX2025",
    donationsRaised: 2450,
    rank: 1,
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Sarah Chen",
    email: "sarah@example.com", 
    referralCode: "SARAH2025",
    donationsRaised: 1890,
    rank: 2,
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Mike Rodriguez",
    email: "mike@example.com",
    referralCode: "MIKE2025", 
    donationsRaised: 1654,
    rank: 3,
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma@example.com",
    referralCode: "EMMA2025",
    donationsRaised: 1423,
    rank: 4,
    avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David Kim",
    email: "david@example.com",
    referralCode: "DAVID2025",
    donationsRaised: 987,
    rank: 5,
    avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=150&h=150&fit=crop&crop=face"
  }
];

const rewards = [
  {
    id: 1,
    title: "Welcome Badge",
    description: "Complete your first donation",
    threshold: 0,
    unlocked: true,
    icon: "🎯"
  },
  {
    id: 2,
    title: "Rising Star",
    description: "Raise $500 in donations",
    threshold: 500,
    unlocked: true,
    icon: "⭐"
  },
  {
    id: 3,
    title: "Fundraising Hero",
    description: "Raise $1000 in donations", 
    threshold: 1000,
    unlocked: true,
    icon: "🦸"
  },
  {
    id: 4,
    title: "Champion Fundraiser",
    description: "Raise $2000 in donations",
    threshold: 2000,
    unlocked: true,
    icon: "🏆"
  },
  {
    id: 5,
    title: "Legendary Status",
    description: "Raise $5000 in donations",
    threshold: 5000,
    unlocked: false,
    icon: "👑"
  }
];

// Routes

// Get user profile
app.get('/api/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// Login endpoint (dummy)
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  // Simple dummy authentication
  const user = users.find(u => u.email === email);
  
  if (user && password === 'password') {
    res.json({ 
      success: true, 
      user: user,
      token: 'dummy-jwt-token'
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid credentials' 
    });
  }
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
  const sortedUsers = [...users].sort((a, b) => b.donationsRaised - a.donationsRaised);
  res.json(sortedUsers);
});

// Get rewards for user
app.get('/api/rewards/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const userRewards = rewards.map(reward => ({
    ...reward,
    unlocked: user.donationsRaised >= reward.threshold
  }));
  
  res.json(userRewards);
});

// Get donation stats
app.get('/api/stats/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json({
    totalRaised: user.donationsRaised,
    rank: user.rank,
    totalParticipants: users.length,
    nextMilestone: rewards.find(r => r.threshold > user.donationsRaised)?.threshold || null
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});