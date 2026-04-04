import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PieChart, Pie, Cell, Gauge } from 'recharts';
import { Users, Brain, TrendingUp, Award, MessageCircle } from 'lucide-react';
import axios from 'axios';
import IdeaCard from '../components/IdeaCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {
    try {
      const res = await axios.get('/api/ideas');
      setIdeas(res.data.slice(0, 3)); // Show top 3
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Sample data for charts
  const hackScoreData = [
    { skill: 'Innovation', score: 85 },
    { skill: 'Feasibility', score: 78 },
    { skill: 'Market', score: 92 },
    { skill: 'Tech', score: 88 }
  ];

  const COLORS = ['#00d4ff', '#ffd700', '#ff6b6b', '#4ecdc4'];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="glass-card p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-neon-blue to-gold-accent bg-clip-text text-transparent mb-2">
              Welcome back, {user?.name || 'Builder'}!
            </h1>
            <p className="text-xl text-gray-300">Your HackScore: <span className="text-3xl font-bold text-gold-accent">{user?.hackScore || 85}</span></p>
          </div>
          <div className="flex gap-4">
            <div className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-neon-blue">{user?.totalIdeas || 5}</div>
              <div className="text-gray-400 text-sm">Ideas</div>
            </div>
            <div className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-gold-accent">{user?.followers?.length || 23}</div>
              <div className="text-gray-400 text-sm">Followers</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Analytics Charts */}
        <div className="lg:col-span-2 space-y-8">
          {/* HackScore Radar */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3"><Brain size={28} className="text-neon-blue" /> HackScore Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={hackScoreData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" />
                <Radar name="HackScore" dataKey="score" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Ideas List */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3"><TrendingUp size={28} className="text-gold-accent" /> Recent Ideas</h2>
            {loading ? (
              <div className="animate-pulse space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-24 glass-card animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {ideas.map(idea => (
                  <IdeaCard key={idea._id} idea={idea} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          {/* Success Probability */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-4">Success Probability</h3>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={[{ value: 78, name: 'Success' }, { value: 22, name: 'Risk' }]} 
                     dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
                  {COLORS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center mt-4">
              <div className="text-3xl font-bold text-green-400">78%</div>
              <div className="text-gray-400 text-sm">High Confidence</div>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MessageCircle size={20} className="text-neon-blue" />
              Notifications
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 p-3 glass-card bg-white/10">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>🤖 AI: Your idea got 92/100 HackScore!</span>
              </div>
              <div className="flex items-center gap-3 p-3 glass-card bg-white/5">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>New team member joined!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

