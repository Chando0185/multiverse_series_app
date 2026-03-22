import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePlaylist } from '../context/PlaylistContext';
import { ChevronLeft, Github, FileText, CheckCircle, Star, ExternalLink, ArrowRight, Target, Cpu, Layers, Trophy, AlertCircle } from 'lucide-react';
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
        <Link to="/" className="btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  const isCompleted = completedVideos.includes(video.id);
  const isBookmarked = bookmarkedVideos.includes(video.id);

  const currentIndex = videos.findIndex(v => v.id === id);
  const nextVideo = videos[currentIndex + 1];

  const presentation = video.presentation || {};

  return (
    <div className="max-w-6xl mx-auto px-6 pb-24 animate-fade-in">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-slate-400 hover:text-primary-400 font-bold uppercase tracking-widest text-xs mb-8 transition-colors group"
      >
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Player & Info */}
        <div className="lg:col-span-2 space-y-10">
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

          <div className="p-8 glass rounded-3xl space-y-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-10 border-b border-slate-800/50">
              <div className="space-y-4">
                {presentation.category && (
                  <span className="inline-block px-3 py-1 bg-primary-500/10 text-primary-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-lg border border-primary-500/20">
                    {presentation.category}
                  </span>
                )}
                <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">
                  {video.title}
                </h1>
              </div>
              
              <div className="flex items-center gap-3 shrink-0 py-2">
                <button 
                  onClick={() => toggleBookmarked(video.id)}
                  className={clsx(
                    "p-3.5 rounded-2xl transition-all border shadow-lg",
                    isBookmarked 
                      ? "bg-amber-400/10 border-amber-400/30 text-amber-400 shadow-amber-400/5" 
                      : "bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300"
                  )}
                >
                  <Star className={clsx("w-6 h-6", isBookmarked && "fill-amber-400")} />
                </button>
                <button 
                  onClick={() => toggleCompleted(video.id)}
                  className={clsx(
                    "flex items-center gap-3 px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all border shadow-xl",
                    isCompleted 
                      ? "bg-green-500/10 border-green-500/30 text-green-500 shadow-green-500/5" 
                      : "bg-primary-600 border-primary-500 text-white shadow-primary-600/30 active:scale-95 hover:shadow-primary-600/40"
                  )}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Completed
                    </>
                  ) : (
                    'Finish Module'
                  )}
                </button>
              </div>
            </div>

            {/* Quick Summary / Intro */}
            {(video.summary || presentation.problem_statement) && (
              <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/50">
                <p className="text-xl text-slate-300 leading-relaxed font-medium">
                  {video.summary || presentation.problem_statement}
                </p>
              </div>
            )}

            {/* Presentation Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              {/* Vertical line for desktop */}
              <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-slate-800/50 -translate-x-1/2" />

              <div className="space-y-8">
                {presentation.problem_statement && (
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-400">
                      <AlertCircle className="w-4 h-4 text-primary-500" />
                      <h3 className="text-[10px] font-black uppercase tracking-widest">The Problem</h3>
                    </div>
                    <p className="text-lg text-slate-300 leading-relaxed font-medium">
                      {presentation.problem_statement}
                    </p>
                  </section>
                )}

                {presentation.objective && (
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-400">
                      <Target className="w-4 h-4 text-primary-500" />
                      <h3 className="text-[10px] font-black uppercase tracking-widest">Objective</h3>
                    </div>
                    <p className="text-lg text-slate-300 leading-relaxed font-medium">
                      {presentation.objective}
                    </p>
                  </section>
                )}
              </div>

              <div className="space-y-8">
                {presentation.tech_stack && (
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-400">
                      <Cpu className="w-4 h-4 text-primary-500" />
                      <h3 className="text-[10px] font-black uppercase tracking-widest">Tech Stack</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {presentation.tech_stack.map((tech, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {presentation.key_outcomes && (
                  <section>
                    <div className="flex items-center gap-3 mb-4 text-slate-400">
                      <Trophy className="w-4 h-4 text-primary-500" />
                      <h3 className="text-[10px] font-black uppercase tracking-widest">Key Outcomes</h3>
                    </div>
                    <ul className="space-y-3">
                      {presentation.key_outcomes.map((outcome, i) => (
                        <li key={i} className="flex items-start gap-3 group">
                          <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                          <span className="text-slate-300 font-medium leading-relaxed">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>

            {presentation.methodology && (
              <div className="pt-8 border-t border-slate-800/50">
                <div className="flex items-center gap-3 mb-4 text-slate-400">
                  <Layers className="w-4 h-4 text-primary-500" />
                  <h3 className="text-[10px] font-black uppercase tracking-widest">Methodology</h3>
                </div>
                <p className="text-lg text-slate-300 leading-relaxed font-medium italic opacity-80 decoration-primary-500/50 underline underline-offset-8">
                  " {presentation.methodology} "
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Resources & Progress */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Project Resources</h3>
            <div className="space-y-4">
              <a 
                href={video.github_repo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-slate-950/50 rounded-2xl border border-slate-800/50 hover:border-primary-500/30 hover:bg-slate-900 group transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl group-hover:text-primary-400 transition-colors shadow-inner">
                    <Github className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-200">Source Code</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">GitHub Repository</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-primary-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
              
              <a 
                href={presentation.demo_link || video.youtube_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-slate-950/50 rounded-2xl border border-slate-800/50 hover:border-red-500/30 hover:bg-slate-900 group transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-900 rounded-xl group-hover:text-red-500 transition-colors shadow-inner">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-200">Demo Video</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Watch on YouTube</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>

          {nextVideo && (
            <div className="glass p-8 rounded-3xl border-primary-500/20 bg-primary-600/5 relative overflow-hidden group cursor-pointer" onClick={() => navigate(`/video/${nextVideo.id}`)}>
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary-600/10 blur-3xl -mr-24 -mt-24 group-hover:bg-primary-600/20 transition-all duration-700" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500 mb-8 relative z-10">Coming Up Next</h3>
              <div className="relative z-10 space-y-6">
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
                  <img src={nextVideo.thumbnail} alt={nextVideo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-primary-600/10 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="space-y-2">
                  <p className="font-black text-xl leading-tight line-clamp-2 bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent group-hover:text-white transition-colors">{nextVideo.title}</p>
                  <p className="text-xs font-bold text-primary-500/80 uppercase tracking-widest flex items-center gap-2">
                    Click to start
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;
