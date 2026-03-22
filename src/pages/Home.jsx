import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Youtube, ArrowRight, Sparkles, Zap, Shield, Play } from 'lucide-react';

const Home = () => {
  const [url, setUrl] = useState('');
  const navigate = useNavigate();

  const handleLoad = (e) => {
    e.preventDefault();
    // In a real app, this would fetch the playlist data.
    // For now, we just navigate to the playlist dashboard.
    navigate('/playlist');
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center relative px-6 py-12">
      {/* Decorative Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 blur-[120px] rounded-full -z-10 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="max-w-4xl w-full text-center space-y-8 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-bold uppercase tracking-widest mb-4">
          <Sparkles className="w-4 h-4" />
          The Ultimate Learning Dashboard
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
          Master Any <span className="text-primary-500 font-serif italic font-medium inline-block transform -rotate-1">Playlist.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
          Transform scattered YouTube tutorials into a structured, distraction-free learning environment with progress tracking.
        </p>

        <form onSubmit={handleLoad} className="max-w-2xl mx-auto w-full mt-12 group">
          <div className="relative glass p-2 rounded-[2.5rem] shadow-2xl transition-all duration-500 focus-within:ring-4 focus-within:ring-primary-500/20 focus-within:scale-[1.02]">
            <input
              type="text"
              placeholder="Paste YouTube Playlist URL..."
              className="w-full bg-transparent border-none py-5 pl-8 pr-48 focus:outline-none text-lg md:text-xl font-medium placeholder:text-slate-600"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bottom-2 bg-primary-600 hover:bg-primary-500 text-white px-8 rounded-[2rem] font-bold text-lg flex items-center gap-3 transition-all active:scale-95 group-hover:shadow-[0_0_30px_-5px_rgba(14,165,233,0.5)]"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <p className="mt-6 text-slate-500 text-sm font-medium flex items-center justify-center gap-6">
            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-primary-500" /> Fast Setup</span>
            <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary-500" /> Offline Sync</span>
            <span className="flex items-center gap-2"><Play className="w-4 h-4 text-primary-500" /> Pure Focus</span>
          </p>
        </form>
      </div>

      {/* Feature Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mt-24 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        {[
          { icon: <Youtube className="w-6 h-6" />, title: 'Curated Content', desc: 'Auto-imports titles, summaries, and resources.' },
          { icon: <Zap className="w-6 h-6" />, title: 'Save Progress', desc: 'Track your completion status for every single video.' },
          { icon: <Sparkles className="w-6 h-6" />, title: 'Bookmark Gems', desc: 'Star the most valuable insights for quick reference.' }
        ].map((f, i) => (
          <div key={i} className="glass p-8 rounded-3xl hover:bg-slate-800/40 transition-colors border-slate-800/50">
            <div className="bg-primary-600/10 p-4 rounded-2xl inline-block mb-4 text-primary-500">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
