import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Brain, Rocket } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-neon-blue via-white to-gold-accent bg-clip-text text-transparent mb-8 animate-pulse">
            HACK<span className="text-gold-accent">IDEA</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            AI-powered idea-to-startup ecosystem. Turn your ideas into real products with collaboration, 
            analytics, and your personal AI co-founder.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
            <Link 
              to="/login" 
              className="btn-primary text-lg px-12 py-4 flex items-center gap-3"
            >
              <Rocket size={24} /> Start Building
              <ArrowRight size={20} />
            </Link>
            <Link 
              to="/dashboard" 
              className="glass-card px-12 py-4 border-2 hover:bg-white/20 flex items-center gap-3"
            >
              <Sparkles size={24} /> Demo Login
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="glass-card p-8 hover:neon-glow">
              <Brain size={48} className="mx-auto mb-4 text-neon-blue" />
              <h3 className="text-2xl font-bold mb-2">AI Co-Founder</h3>
              <p className="text-gray-300">Your personal AI mentor analyzes ideas, suggests improvements, and builds roadmaps.</p>
            </div>
            <div className="glass-card p-8 hover:neon-glow">
              <Users size={48} className="mx-auto mb-4 text-gold-accent" />
              <h3 className="text-2xl font-bold mb-2">Auto Teams</h3>
              <p className="text-gray-300">AI matches you with perfect co-founders based on skills and interests.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;

