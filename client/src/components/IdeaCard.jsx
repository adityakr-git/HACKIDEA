const IdeaCard = ({ idea }) => {
  return (
    <div className="glass-card p-6 hover:neon-glow transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-white bg-clip-text text-transparent line-clamp-1">
          {idea.title}
        </div>
        <div className="text-gold-accent font-bold text-lg">{idea.hackScore}/100</div>
      </div>
      
      <p className="text-gray-300 mb-4 line-clamp-2">{idea.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {idea.tags?.map((tag, i) => (
          <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-400 pt-4 border-t border-white/10">
        <span>AI Status: <span className="font-bold text-green-400">BUILD</span></span>
        <div className="flex items-center gap-4">
          <span>👀 {idea.views || 127}</span>
          <span>👍 {idea.upvotes?.length || 23}</span>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;

