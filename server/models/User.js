const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  username: { type: String, unique: true, sparse: true },
  profile: {
    bio: String,
    college: String,
    degree: String,
    graduationYear: Number,
    location: String,
    skills: [String],
    interests: [String],
    experienceLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    github: String,
    linkedin: String,
    portfolio: String,
    lookingForTeam: { type: Boolean, default: false },
    profilePic: String // Cloudinary URL
  },
  hackScore: { type: Number, default: 0 },
  totalIdeas: { type: Number, default: 0 },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  badges: [String],
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 }
}, {
  timestamps: true
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

