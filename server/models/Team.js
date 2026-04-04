const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: String,
  idea: { type: mongoose.Schema.Types.ObjectId, ref: 'Idea' },
  members: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    role: String,
    joinedAt: { type: Date, default: Date.now }
  }],
  messages: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: String,
    timestamp: { type: Date, default: Date.now },
    isAI: { type: Boolean, default: false }
  }],
  status: { type: String, enum: ['forming', 'active', 'completed'], default: 'forming' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Team', teamSchema);

