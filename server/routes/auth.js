const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Demo login
    if (email === 'demo@hackidea.com' && password === 'demodemo') {
      const demoUser = {
        _id: 'demo123',
        name: 'Demo User',
        email,
        username: 'demo_user',
        hackScore: 85,
        profile: {
          college: 'MIT',
          skills: ['React', 'Node.js', 'AI', 'Fullstack']
        }
      };
      
      const token = jwt.sign({ userId: demoUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, user: demoUser });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Signup
router.post('/signup', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

