import { Brain } from 'lucide-react';

const AIButton = ({ onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="glass-card p-4 hover:neon-glow transition-all rounded-xl flex items-center gap-3 group"
    >
      <div className="w-3 h-3 bg-gradient-to-r from-neon-blue to-purple-400 rounded-full animate-ping group-hover:animate-none"></div>
      <Brain size={24} className="text-neon-blue group-hover:rotate-12 transition-transform" />
      <span className="font-semibold">AI Analyze</span>
    </button>
  );
};

export default AIButton;

