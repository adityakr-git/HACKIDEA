import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Ideas from './pages/Ideas';
import Chat from './pages/Chat';
import Battle from './pages/Battle';
import ProtectedRoute from './components/ProtectedRoute';
import { Users, Brain, MessageCircle, Zap, Crown } from 'lucide-react';

function App() {
  const { user } = useAuth();

  return (
    <>
      {/* Navigation */}
      {user && (
        <nav className="glass-card fixed top-6 left-1/2 transform -translate-x-1/2 z-50 p-4 rounded-3xl shadow-2xl border-white/30 max-w-5xl mx-4 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-gold-accent bg-clip-text text-transparent">
              HACK<span className="text-gold-accent">IDEA</span>
            </Link>
            <div className="flex items-center gap-2 md:gap-8">
              <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-white/10 transition-all">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                Dashboard
              </Link>
              <Link to="/ideas" className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-white/10 transition-all">
                <Zap size={18} />
                Ideas
              </Link>
              <Link to="/chat/demo-team" className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-white/10 transition-all">
                <MessageCircle size={18} />
                Chat
              </Link>
              <Link to="/battle" className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-white/10 transition-all">
                <Crown size={18} />
                Battle
              </Link>
              <Link to={`/profile/${user?._id || 'demo123'}`} className="glass-card px-6 py-2 rounded-xl hover:neon-glow border hover:border-neon-blue transition-all">
                {user.name || 'Profile'}
              </Link>
            </div>
          </div>
        </nav>
      )}

      <div className={`pt-24 ${user ? 'pb-12' : 'min-h-screen'}`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/profile/:id" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/ideas" element={
            <ProtectedRoute>
              <Ideas />
            </ProtectedRoute>
          } />
          <Route path="/chat/:teamId" element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          } />
          <Route path="/battle" element={
            <ProtectedRoute>
              <Battle />
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

