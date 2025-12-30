
import React, { useState } from 'react';
import { TelegramPost, AppSettings } from '../types';
import { Share2, Clock, Send, Sparkles, Loader2 } from 'lucide-react';
import { optimizeForPinterest } from '../services/geminiService';

interface DashboardProps {
  posts: TelegramPost[];
  onSync: (id: string) => void;
  settings: AppSettings;
}

const Dashboard: React.FC<DashboardProps> = ({ posts, onSync, settings }) => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [optimizations, setOptimizations] = useState<Record<string, any>>({});

  const handleAIAnalyze = async (post: TelegramPost) => {
    setAnalyzingId(post.id);
    try {
      const result = await optimizeForPinterest(post.text, post.mediaUrl);
      setOptimizations(prev => ({ ...prev, [post.id]: result }));
    } catch (error) {
      console.error("AI Analysis failed", error);
    } finally {
      setAnalyzingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Recent Posts</h2>
        <p className="text-slate-500 mt-1">From channel: <span className="font-semibold text-rose-600">{settings.channelUsername}</span></p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="relative h-64 overflow-hidden group">
              <img 
                src={post.mediaUrl} 
                alt="Post content" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-sm">
                <Send className="w-3 h-3" /> Telegram
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                <Clock className="w-3.5 h-3.5" />
                {new Date(post.timestamp).toLocaleString()}
              </div>
              
              <p className="text-slate-700 text-sm line-clamp-3 mb-6 flex-1 italic">
                "{post.text}"
              </p>

              {optimizations[post.id] && (
                <div className="mb-6 p-3 bg-rose-50 border border-rose-100 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-500">
                   <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-rose-500" />
                    <span className="text-xs font-bold text-rose-700">AI OPTIMIZED</span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{optimizations[post.id].title}</h4>
                   <p className="text-xs text-slate-600 mt-1 line-clamp-2">{optimizations[post.id].description}</p>
                   <div className="flex flex-wrap gap-1 mt-2">
                    {optimizations[post.id].tags.map((tag: string) => (
                      <span key={tag} className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-rose-200 text-rose-600">#{tag}</span>
                    ))}
                   </div>
                </div>
              )}

              <div className="flex gap-2 mt-auto">
                <button 
                  onClick={() => onSync(post.id)}
                  className="flex-1 bg-rose-600 hover:bg-rose-700 text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm active:scale-[0.98]"
                >
                  <Share2 className="w-4 h-4" /> Sync to Pinterest
                </button>
                <button 
                  onClick={() => handleAIAnalyze(post)}
                  disabled={analyzingId === post.id}
                  className="w-12 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl flex items-center justify-center hover:bg-rose-100 transition-colors disabled:opacity-50"
                  title="Optimize with AI"
                >
                  {analyzingId === post.id ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Sparkles className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
