import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';
import { Sword, Crown, Zap, Brain } from 'lucide-react';
import IdeaCard from '../components/IdeaCard';

const Battle = () => {
  const [idea1, setIdea1] = useState({
    title: 'AI Study Buddy',
    hackScore: 92,
    category: 'EdTech'
  });
  const [idea2, setIdea2] = useState({
    title: 'Web3 Freelance',
    hackScore: 87,
    category: 'Web3'
  });
  const [battleResult, setBattleResult] = useState(null);

  const battleData1 = [
    { metric: 'Innovation', score: 95 },
    { metric: 'Feasibility', score: 88 },
    { metric: 'Market', score: 90 },
    { metric: 'Tech', score: 92 }
  ];

  const battleData2 = [
    { metric: 'Innovation', score: 92 },
    { metric: 'Feasibility', score: 82 },
    { metric: 'Market', score: 85 },
    { metric: 'Tech', score: 88 }
  ];

  const startBattle = () => {
    setBattleResult({
      winner: 'Idea 1',
      winProbability: 68,
      analysis: 'AI Study Buddy wins due to higher feasibility and market demand'
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="glass-card p-12 mb-12 text-center">
        <h1 className="text-6xl font-black bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 bg-clip-text text-transparent mb-8">
          BATTLE MODE ⚔️
        </h1>
        <p className="text-xl text-gray-300 mb-12">AI judges which idea has higher startup potential</p>
        <button onClick={startBattle} className="btn-primary px-16 py-6 text-2xl font-bold shadow-2xl hover:shadow-neon-glow transform hover:scale-110 transition-all">
          🤖 AI JUDGE BATTLE
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Idea 1 */}
        <div className="glass-card p-8 hover:neon-glow">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
            <div>
              <h2 className="text-2xl font-bold">{idea1.title}</h2>
              <div className="text-4xl font-black text-green-400">{idea1.hackScore}</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={battleData1}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <Radar name="Score" dataKey="score" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Idea 2 */}
        <div className="glass-card p-8 hover:neon-glow">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-3 h-3 bg-orange-400 rounded-full animate-ping"></div>
            <div>
              <h2 className="text-2xl font-bold">{idea2.title}</h2>
              <div className="text-4xl font-black text-orange-400">{idea2.hackScore}</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={battleData2}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <Radar name="Score" dataKey="score" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {battleResult && (
        <div className="glass-card p-12 text-center mb-16">
          <div className="text-8xl mb-8">👑</div>
          <h2 className="text-4xl font-black mb-4">Winner: {battleResult.winner}</h2>
          <div className="text-6xl font-black text-green-400 mb-8">{battleResult.winProbability}% WIN RATE</div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">{battleResult.analysis}</p>
        </div>
      )}
    </div>
  );
};

export default Battle;

