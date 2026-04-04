const express = require('express');
const Team = require('../models/Team');
const router = express.Router();
const authenticateToken = require('./middleware/auth');

// Get all teams
router.get('/', authenticateToken, async (req, res) => {
  try {
    const teams = await Team.find({ 'members.user': req.user.userId })
      .populate('members.user', 'name username profilePic')
      .populate('idea');
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create team (mock for demo)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const team = new Team({
      name: `Team #${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
      members: [{ user: req.user.userId, role: 'Founder' }],
      ...req.body
    });
    await team.save();
    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

