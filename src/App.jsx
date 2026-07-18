import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Library from './pages/Library';
import BookDetails from './pages/BookDetails';
import Reader from './pages/Reader';
import DictionaryPage from './pages/Dictionary';
import { Library as LibIcon, BookA, Settings } from 'lucide-react';

import { SettingsProvider } from './utils/SettingsContext';
import SettingsModal from './components/SettingsModal';

function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

  return (
    <>
      <aside className="w-64 h-screen fixed left-0 top-0 border-r border-border bg-background/80 backdrop-blur-xl flex flex-col p-6 z-40">
        <div className="mb-12">
          <h1 className="font-mono text-xl font-semibold tracking-tight">Avotu<span className="text-accent">.</span></h1>
          <p className="text-xs text-text-muted mt-1 font-mono">Neural Library v5.0</p>
        </div>

        <nav className="flex-1 space-y-2">
          <Link 
            to="/" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-200 ${isActive('/') ? 'bg-surface border border-border text-text' : 'text-text-muted hover:text-text hover:bg-surface/50'}`}
          >
            <LibIcon size={18} className={isActive('/') ? 'text-accent' : ''} />
            <span>Library</span>
          </Link>
          <Link 
            to="/dictionary" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-200 ${isActive('/dictionary') ? 'bg-surface border border-border text-text' : 'text-text-muted hover:text-text hover:bg-surface/50'}`}
          >
            <BookA size={18} className={isActive('/dictionary') ? 'text-accent' : ''} />
            <span>Dictionary</span>
          </Link>
        </nav>

        <div className="mt-auto border-t border-border pt-4">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-text-muted hover:text-text hover:bg-surface/50 w-full transition-all duration-200"
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>
      </aside>
      
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}

function App() {
  return (
    <SettingsProvider>
      <Router>
        <div className="flex min-h-screen bg-background">
          <Sidebar />
          <main className="flex-1 ml-64 relative">
            {/* Subtle Organic Gradient Background */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none"></div>
            
            <div className="p-10 max-w-7xl mx-auto relative z-10">
              <Routes>
                <Route path="/" element={<Library />} />
                <Route path="/book/:id" element={<BookDetails />} />
                <Route path="/book/:id/chapter/:chapterId" element={<Reader />} />
                <Route path="/dictionary" element={<DictionaryPage />} />
              </Routes>
            </div>
          </main>
        </div>
      </Router>
    </SettingsProvider>
  );
}

export default App;
