import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePlaylist } from '../context/PlaylistContext';
import { ChevronLeft, Github, FileText, CheckCircle, Star, ExternalLink, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';

const VideoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { videos, completedVideos, bookmarkedVideos, toggleCompleted, toggleBookmarked } = usePlaylist();
  
  const video = videos.find(v => v.id === id);
  
  if (!video) {
    return (
      <div className="flex flex-col items-center justify-center py-32 animate-fade-in">
        <h2 className="text-3xl font-bold mb-4">Video not found</h2>
        <Link to="/playlist" className="btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  const isCompleted = completedVideos.includes(video.id);
  const isBookmarked = bookmarkedVideos.includes(video.id);

  // Simple "Next Video" logic for the PRD's dashboard feel
  const currentIndex = videos.findIndex(v => v.id === id);
  const nextVideo = videos[currentIndex + 1];

  return (
    <div className="max-w-6xl mx-auto px-6 pb-24 animate-fade-in">
      <Link 
        to="/playlist" 
        className="inline-flex items-center gap-2 text-slate-400 hover:text-primary-400 font-bold uppercase tracking-widest text-xs mb-8 transition-colors group"
      >
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Player & Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-video rounded-3xl overflow-hidden glass shadow-2xl bg-slate-900 border-none group">
            <iframe
              className="w-full h-full"
              src={video.youtube_url}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="p-8 glass rounded-3xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-8 border-b border-slate-800/50">
              <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                {video.title}
              </h1>
              <div className="flex items-center gap-3 shrink-0">
                <button 
                  onClick={() => toggleBookmarked(video.id)}
                  className={clsx(
                    "p-3 rounded-2xl transition-all border",
                    isBookmarked 
                      ? "bg-amber-400/10 border-amber-400/30 text-amber-400" 
                      : "bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300"
                  )}
                >
                  <Star className={clsx("w-6 h-6", isBookmarked && "fill-amber-400")} />
                </button>
                <button 
                  onClick={() => toggleCompleted(video.id)}
                  className={clsx(
                    "flex items-center gap-3 px-6 py-3 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all border",
                    isCompleted 
                      ? "bg-green-500/10 border-green-500/30 text-green-500" 
                      : "bg-primary-600 border-primary-500 text-white shadow-xl shadow-primary-600/20 active:scale-95"
                  )}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Completed
                    </>
                  ) : (
                    'Mark as Finished'
                  )}
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 text-slate-400 uppercase tracking-widest text-xs">Module Summary</h3>
              <p className="text-xl text-slate-300 leading-relaxed font-medium">
                {video.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Resources & Progress */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Resources</h3>
            <div className="space-y-3">
              <a 
                href={video.github_repo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800/50 hover:border-primary-500/30 hover:bg-slate-900 group transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl group-hover:text-primary-400"><Github className="w-5 h-5" /></div>
                  <span className="font-bold">Source Code</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-primary-500" />
              </a>
              <a 
                href={video.docs} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800/50 hover:border-primary-500/30 hover:bg-slate-900 group transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl group-hover:text-primary-400"><FileText className="w-5 h-5" /></div>
                  <span className="font-bold">Documentation</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-primary-500" />
              </a>
            </div>
          </div>

          {nextVideo && (
            <div className="glass p-8 rounded-3xl border-primary-500/20 bg-primary-600/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 blur-3xl -mr-16 -mt-16 group-hover:bg-primary-600/20 transition-all duration-700" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary-500 mb-6 relative z-10">Up Next</h3>
              <div className="relative z-10 space-y-4">
                <p className="font-bold text-lg leading-tight line-clamp-2">{nextVideo.title}</p>
                <button 
                  onClick={() => navigate(`/video/${nextVideo.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Go to video
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;
