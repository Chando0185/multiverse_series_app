import React from 'react';
import { usePlaylist } from '../context/PlaylistContext';

const ProgressBar = () => {
  const { progress, completedVideos, videos } = usePlaylist();

  return (
    <div className="mb-12 glass p-8 rounded-3xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 blur-3xl -mr-16 -mt-16 group-hover:bg-primary-600/20 transition-all duration-700" />
      
      <div className="flex flex-col md:flex-row items-end justify-between gap-6 relative z-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-black tracking-tight text-white mb-1">
            Your Learning <span className="text-primary-500 font-serif italic">Journey</span>
          </h2>
          <p className="text-slate-400 font-medium">
            You've mastered <span className="text-white font-bold">{completedVideos.length}</span> out of <span className="text-white font-bold">{videos.length}</span> modules.
          </p>
        </div>
        
        <div className="flex flex-col items-end gap-3 w-full md:max-w-xs">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-black text-primary-500">{Math.round(progress)}%</span>
            <span className="text-slate-600 font-bold uppercase tracking-widest text-xs">Complete</span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full p-1 border border-slate-800/50 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-primary-500/20"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
