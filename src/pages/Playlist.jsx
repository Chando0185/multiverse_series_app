import React from 'react';
import { usePlaylist } from '../context/PlaylistContext';
import VideoCard from '../components/VideoCard';
import ProgressBar from '../components/ProgressBar';
import { Filter, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { clsx } from 'clsx';

const Playlist = () => {
  const { filteredVideos, filterType, setFilterType } = usePlaylist();

  const filters = [
    { id: 'all', label: 'All Videos' },
    { id: 'completed', label: 'Completed' },
    { id: 'bookmarked', label: 'Bookmarked' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pb-24 animate-fade-in">
      <ProgressBar />

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
        <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50 w-full md:w-auto">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={clsx(
                "px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex-1 md:flex-none",
                filterType === f.id 
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-600/20" 
                  : "text-slate-500 hover:text-slate-300"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-slate-500 font-medium text-sm">
          <span>Sort by: <span className="text-slate-300 font-bold">Standard</span></span>
          <div className="w-px h-4 bg-slate-800" />
          <div className="flex gap-2">
            <button className="p-2 bg-slate-900 rounded-lg text-primary-500"><LayoutGrid className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-slate-900 rounded-lg transition-colors"><List className="w-5 h-5" /></button>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center text-center">
          <div className="bg-slate-900 p-8 rounded-full mb-6 relative">
            <SlidersHorizontal className="w-12 h-12 text-slate-700" />
            <div className="absolute inset-0 bg-primary-600/5 blur-3xl rounded-full" />
          </div>
          <h3 className="text-2xl font-bold mb-2">No videos found</h3>
          <p className="text-slate-500 max-w-sm">
            Try adjusting your search or filters to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  );
};

export default Playlist;
