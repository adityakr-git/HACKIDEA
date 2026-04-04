const express = require('express');
const Idea = require('../models/Idea');
const router = express.Router();
const authenticateToken = require('./middleware/auth'); // Will create later

// Get all ideas
router.get('/', async (req, res) => {
  try {
    const ideas = await Idea.find().populate('user', 'name username profilePic').sort({ createdAt: -1 }).limit(20);
    // Mock data for demo
    const mockIdeas = [
      {
        _id: '1',
        title: 'AI-Powered Study Buddy',
        description: 'Adaptive learning platform that uses AI to create personalized study plans...',
        category: 'EdTech',
        tags: ['AI', 'Education', 'React', 'Node'],
        hackScore: 92,
        aiAnalysis: { status: 'Build', innovation: 95, feasibility: 88, marketDemand: 90 },
        user: { name: 'Alice Chen', username: 'alice_builds' }
      },
      {
        _id: '2',
        title: 'Decentralized Freelance Marketplace',
        description: 'Web3 platform connecting freelancers with crypto payments...',
        category: 'Web3',
        tags: ['Blockchain', 'React', 'Solidity'],
        hackScore: 87,
        aiAnalysis: { status: 'Build', innovation: 92, feasibility: 82, marketDemand: 85 },
        user: { name: 'Bob Patel', username: 'bob_dev' }
      }
    ];
    res.json(mockIdeas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create idea
router.post('/', authenticateToken, async (req, res) => {
  try {
    const idea = new Idea({ ...req.body, user: req.user.userId });
    await idea.save();
    
    // Update user totalIdeas
    await User.findByIdAndUpdate(req.user.userId, { $inc: { totalIdeas: 1 } });
    
    const populatedIdea = await Idea.findById(idea._id).populate('user', 'name username');
    res.status(201).json(populatedIdea);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get single idea
router.get('/:id', async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id).populate('user comments.user');
    if (!idea) return res.status(404).json({ message: 'Idea not found' });
    
    // Increment views
    idea.views += 1;
    await idea.save();
    
    res.json(idea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

