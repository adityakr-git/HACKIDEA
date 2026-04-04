import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import io from 'socket.io-client';
import { Send, Bot, UserRound } from 'lucide-react';

const Chat = () => {
  const { teamId } = useParams();
  const { user, setSocket } = useAuth();
  const [messages, setMessages] = useState([
    { id: 1, user: 'ai-bot', username: 'AI Co-Founder', message: 'Welcome to the team! 🚀 Share your idea and I\'ll help build the roadmap.', timestamp: new Date(), isAI: true },
    { id: 2, user: 'team-member', username: 'Alice', message: 'Hey team! Excited to build this MVP together!', timestamp: new Date() }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [socketConnected, setSocketConnected] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Connect to Socket.IO
    const socket = io('http://localhost:5000');
    setSocket(socket);

    socket.emit('join-team-room', teamId);

    socket.on('connect', () => {
      setSocketConnected(true);
    });

    socket.on('team-message', (data) => {
      setMessages(prev => [...prev, data]);
    });

    return () => {
      socket.disconnect();
    };
  }, [teamId, setSocket]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !socketConnected) return;

    const messageData = {
      teamId,
      message: newMessage,
      userId: user?._id || 'demo',
      username: user?.name || 'Demo User'
    };

    // Emit via socket
    socket.emit('team-message', messageData);

    // Clear input
    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto">
      {/* Header */}
      <div className="glass-card p-6 border-b border-white/20 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
            <div className="text-xl font-bold">👥</div>
          </div>
          <div>
            <h1 className="text-2xl font-bold">Team Chat</h1>
            <p className="text-gray-400">Team #{teamId.slice(-4)} • {socketConnected ? '🟢 Connected' : '🔴 Disconnected'}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 ${msg.isAI ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`max-w-xs lg:max-w-md p-4 rounded-2xl ${
              msg.isAI
                ? 'glass-card bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30'
                : 'glass-card bg-gradient-to-r from-neon-blue to-blue-500/50 border border-neon-blue/50'
            }`}
            >
              <div className="flex items-start gap-3 mb-2">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  msg.isAI
                    ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                    : 'bg-gradient-to-br from-neon-blue to-cyan-500'
                }`}>
                  {msg.isAI ? <Bot size={16} className="text-white" /> : <UserRound size={16} className="text-black" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate mb-1">
                    {msg.username}
                    {msg.isAI && ' 🤖'}
                  </div>
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</div>
                </div>
              </div>
              <div className="text-xs text-gray-400 ml-11">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="glass-card p-6 border-t border-white/20 shrink-0">
        <div className="flex gap-3">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message... Mention @ai for AI assistance!"
            className="flex-1 p-4 glass-card border border-white/20 rounded-2xl resize-none outline-none bg-transparent max-h-32"
            rows={1}
          />
          <button
            onClick={sendMessage}
            disabled={!newMessage.trim() || !socketConnected}
            className="glass-card p-4 hover:neon-glow transition-all rounded-2xl border border-white/30 w-14 h-14 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} className={`${socketConnected ? 'text-neon-blue' : 'text-gray-500'}`} />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
          <div className={`w-2 h-2 rounded-full ${socketConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span>AI responds to @ai mentions and team discussions</span>
        </div>
      </div>
    </div>
  );
};

export default Chat;

