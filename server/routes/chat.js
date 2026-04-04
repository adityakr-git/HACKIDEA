const express = require('express');
const ChatMessage = require('../models/ChatMessage');
const router = express.Router();

// Get chat history
router.get('/:teamId', async (req, res) => {
  try {
    const messages = await ChatMessage.find({ teamId: req.params.teamId })
      .populate('user', 'name username')
      .sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save message
router.post('/', async (req, res) => {
  try {
    const message = new ChatMessage(req.body);
    await message.save();
    const populated = await ChatMessage.findById(message._id).populate('user');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

