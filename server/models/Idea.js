const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  tags: [String],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hackScore: { type: Number, default: 0 },
  aiAnalysis: {
    innovation: Number,
    feasibility: Number,
    marketDemand: Number,
    status: { type: String, enum: ['Build', 'Maybe', 'Reject'] }
  },
  analytics: {
    successProbability: Number,
    growthProjection: [Number],
    riskScore: Number
  },
  isPinned: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    timestamp: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Idea', ideaSchema);

