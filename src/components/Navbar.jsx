import React from 'react';
import { Search, Youtube, GraduationCap } from 'lucide-react';
import { usePlaylist } from '../context/PlaylistContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { searchQuery, setSearchQuery, progress } = usePlaylist();

  return (
    <nav className="glass-header px-6 py-4 mb-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary-600 p-2 rounded-xl group-hover:rotate-6 transition-transform">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Multiverse of <span className="text-primary-500">100+ DS Projects</span>
          </span>
        </Link>

        <div className="relative w-full md:max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-primary-500 transition-colors" />
          <input
            type="text"
            placeholder="Search videos, summaries..."
            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-200 placeholder:text-slate-600 shadow-inner"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col items-end gap-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Global Progress</span>
            <div className="flex items-center gap-3">
              <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-1000 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-sm font-bold text-primary-500">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
