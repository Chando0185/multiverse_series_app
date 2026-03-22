import React from 'react';
import { Play, Github, FileText, CheckCircle, Bookmark, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePlaylist } from '../context/PlaylistContext';
import { clsx } from 'clsx';

const VideoCard = ({ video }) => {
  const { completedVideos, bookmarkedVideos, toggleCompleted, toggleBookmarked } = usePlaylist();
  
  const isCompleted = completedVideos.includes(video.id);
  const isBookmarked = bookmarkedVideos.includes(video.id);

  return (
    <div className="premium-card group flex flex-col h-full animate-slide-up bg-slate-900/40 relative">
      {/* Thumbnail Area */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
        
        {/* Progress Overlay */}
        {isCompleted && (
          <div className="absolute top-3 right-3 bg-green-500/90 text-white p-1.5 rounded-full shadow-lg backdrop-blur-sm animate-pulse-slow z-10">
            <CheckCircle className="w-5 h-5" />
          </div>
        )}

        {/* Category Badge */}
        {video.presentation?.category && (
          <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-primary-400 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg border border-slate-700/50 z-10">
            {video.presentation.category}
          </div>
        )}

        {/* Play Button Overlay */}
        <Link 
          to={`/video/${video.id}`}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-primary-600/10 backdrop-blur-[2px]"
        >
          <div className="bg-primary-600 p-4 rounded-full shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-6 h-6 text-white fill-current" />
          </div>
        </Link>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow bg-gradient-to-b from-slate-900/50 to-slate-950/80">
        <div className="flex justify-between items-start gap-4 mb-3">
          <Link to={`/video/${video.id}`}>
            <h3 className="font-bold text-lg leading-tight group-hover:text-primary-400 transition-colors line-clamp-2">
              {video.title}
            </h3>
          </Link>
          <button 
            onClick={() => toggleBookmarked(video.id)}
            className={clsx(
              "shrink-0 p-2 rounded-lg transition-all",
              isBookmarked ? "text-amber-400 bg-amber-400/10" : "text-slate-500 hover:text-slate-300 bg-slate-800/50"
            )}
          >
            <Star className={clsx("w-5 h-5", isBookmarked && "fill-amber-400")} />
          </button>
        </div>

        <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
          {video.summary || video.presentation?.problem_statement}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-slate-800/50">
          <div className="flex gap-2">
            <a 
              href={video.github_repo} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-slate-500 hover:text-primary-400 hover:bg-primary-500/5 rounded-lg transition-all"
              title="GitHub Repository"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={video.docs} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-slate-500 hover:text-primary-400 hover:bg-primary-500/5 rounded-lg transition-all"
              title="Documentation"
            >
              <FileText className="w-5 h-5" />
            </a>
          </div>

          <button 
            onClick={() => toggleCompleted(video.id)}
            className={clsx(
              "flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all border",
              isCompleted 
                ? "bg-green-500/10 border-green-500/30 text-green-500" 
                : "border-slate-800 text-slate-500 hover:border-primary-500/30 hover:text-primary-400"
            )}
          >
            {isCompleted ? 'Finished' : 'Mark Done'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
