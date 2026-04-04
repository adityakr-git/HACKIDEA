const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/ideas', require('./routes/ideas'));
app.use('/api/users', require('./routes/users'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/teams', require('./routes/teams'));
app.use('/api/chat', require('./routes/chat'));

// Socket.IO - Real-time chat & AI
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-team-room', (teamId) => {
    socket.join(`team_${teamId}`);
    console.log(`User ${socket.id} joined team room: ${teamId}`);
  });

  socket.on('team-message', async (data) => {
    const { teamId, message, userId, username } = data;
    
    // Save to DB (handled by frontend API call first)
    io.to(`team_${teamId}`).emit('team-message', {
      message,
      userId,
      username,
      timestamp: new Date()
    });

    // AI Response trigger
    if (message.toLowerCase().includes('ai') || message.toLowerCase().includes('@ai')) {
      setTimeout(() => {
        io.to(`team_${teamId}`).emit('team-message', {
          message: '🤖 AI Co-Founder: Great idea! Next step: Build MVP with these 3 features... 1) User auth 2) Core functionality 3) Analytics dashboard.',
          userId: 'ai-bot',
          username: 'AI Co-Founder',
          timestamp: new Date()
        });
      }, 1000);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = { io };

