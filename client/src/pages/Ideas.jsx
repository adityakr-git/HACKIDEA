import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Search, Filter, Brain, Zap } from 'lucide-react';
import IdeaCard from '../components/IdeaCard';
import AIButton from '../components/AIButton';

const Ideas = () => {
  const [ideas, setIdeas] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showAI, setShowAI] = useState(false);

  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/ideas');
      setIdeas(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredIdeas = ideas.filter(idea => {
    const matchesSearch = idea.title.toLowerCase().includes(search.toLowerCase()) ||
                          idea.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || idea.category === category;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', 'EdTech', 'Web3', 'AI', 'Health', 'FinTech', 'SaaS'];

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="glass-card p-8 mb-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-neon-blue to-gold-accent bg-clip-text text-transparent mb-4">
              Idea Galaxy
            </h1>
            <p className="text-xl text-gray-300">Discover, analyze, and battle the best startup ideas</p>
          </div>
          <div className="flex gap-4">
            <AIButton onClick={() => setShowAI(true)} />
            <button className="glass-card p-4 hover:neon-glow transition-all rounded-xl">
              <Plus size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 max-w-md">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search ideas by title, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 glass-card border border-white/20 rounded-xl bg-transparent outline-none placeholder-gray-400"
            />
          </div>
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2 rounded-xl font-medium transition-all ${
                  category === cat
                    ? 'bg-neon-blue text-black shadow-neon-glow'
                    : 'glass-card hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Ideas Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-neon-blue mx-auto mb-4"></div>
            <p className="text-gray-400">Loading ideas from the galaxy...</p>
          </div>
        ) : filteredIdeas.length === 0 ? (
          <div className="col-span-full text-center py-20 glass-card p-12">
            <Zap size={64} className="mx-auto mb-4 text-gray-500" />
            <h3 className="text-2xl font-bold mb-2 text-gray-400">No ideas found</h3>
            <p className="text-gray-500">Try different search terms or categories</p>
          </div>
        ) : (
          filteredIdeas.map(idea => (
            <IdeaCard key={idea._id} idea={idea} />
          ))
        )}
      </div>

      {showAI && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50" onClick={() => setShowAI(false)}>
          <div className="glass-card p-12 max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-blue to-purple-500 rounded-2xl flex items-center justify-center">
                <Brain size={32} className="text-black" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">AI Idea Analyzer</h2>
                <p className="text-gray-400">Get instant HackScore and improvement suggestions</p>
              </div>
            </div>
            
            <textarea
              placeholder="Paste your idea here... (Title + Description)"
              className="w-full p-6 glass-card resize-vertical h-40 mb-6 text-lg"
            />
            
            <div className="flex gap-4">
              <button className="btn-primary flex-1 py-4 text-lg font-bold">
                Analyze Idea
              </button>
              <button 
                onClick={() => setShowAI(false)}
                className="px-8 py-4 glass-card border border-white/30 hover:bg-white/20 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ideas;

