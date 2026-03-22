import React, { createContext, useContext, useState, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import playlistData from '../data/playlist.json';

const PlaylistContext = createContext();

export const PlaylistProvider = ({ children }) => {
  const [completedVideos, setCompletedVideos] = useLocalStorage('completed-videos', []);
  const [bookmarkedVideos, setBookmarkedVideos] = useLocalStorage('bookmarked-videos', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'completed', 'bookmarked'

  const toggleStatus = (id, list, setList) => {
    setList(prev => 
      prev.includes(id) ? prev.filter(vId => vId !== id) : [...prev, id]
    );
  };

  const toggleCompleted = (id) => toggleStatus(id, completedVideos, setCompletedVideos);
  const toggleBookmarked = (id) => toggleStatus(id, bookmarkedVideos, setBookmarkedVideos);

  const filteredVideos = useMemo(() => {
    return playlistData.videos.filter(video => {
      const p = video.presentation || {};
      const searchTerms = [
        video.title,
        video.summary,
        p.category,
        p.problem_statement,
        p.objective,
        ...(p.tech_stack || [])
      ].filter(Boolean).map(s => s.toLowerCase());

      const matchesSearch = searchQuery === '' || 
                          searchTerms.some(term => term.includes(searchQuery.toLowerCase()));
      
      const matchesFilter = filterType === 'all' ||
                           (filterType === 'completed' && completedVideos.includes(video.id)) ||
                           (filterType === 'bookmarked' && bookmarkedVideos.includes(video.id));
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterType, completedVideos, bookmarkedVideos]);

  const progress = useMemo(() => {
    if (playlistData.videos.length === 0) return 0;
    return (completedVideos.length / playlistData.videos.length) * 100;
  }, [completedVideos]);

  return (
    <PlaylistContext.Provider value={{
      videos: playlistData.videos,
      filteredVideos,
      completedVideos,
      bookmarkedVideos,
      searchQuery,
      setSearchQuery,
      filterType,
      setFilterType,
      toggleCompleted,
      toggleBookmarked,
      progress
    }}>
      {children}
    </PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error('usePlaylist must be used within a PlaylistProvider');
  }
  return context;
};
