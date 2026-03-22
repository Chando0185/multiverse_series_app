import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { PlaylistProvider } from './context/PlaylistContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Playlist from './pages/Playlist';
import VideoDetail from './pages/VideoDetail';

const AppContent = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[#0a0a0c]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-900/10 blur-[150px] rounded-full" />
      </div>

      <Navbar />
      
      <main className="pt-4">
        <Routes>
          <Route path="/" element={<Playlist />} />
          <Route path="/video/:id" element={<VideoDetail />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 flex flex-col items-center justify-center gap-4 text-slate-600">
        <div className="flex items-center gap-6 font-bold uppercase tracking-[0.2em] text-[10px]">
          <span>© 2026 Multiverse of 100+ Data Science Projects</span>
          <div className="w-1 h-1 bg-slate-800 rounded-full" />
          <a href="#" className="hover:text-primary-500 transition-colors">Privacy</a>
          <div className="w-1 h-1 bg-slate-800 rounded-full" />
          <a href="#" className="hover:text-primary-500 transition-colors">Terms</a>
        </div>
        <p className="text-[10px] font-medium opacity-50">Empowering the next generation of data scientists.</p>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <PlaylistProvider>
        <AppContent />
      </PlaylistProvider>
    </Router>
  );
};

export default App;
