import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getUserDictionary, deleteWordFromDictionary } from '../utils/dictionary';
import { BookA, Volume2, Search, Trash2, Eye, Check, X } from 'lucide-react';

function FlashCard({ item }) {
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState(false);

  const handlePlayAudio = (e) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(item.word);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  if (mastered) {
    return (
      <motion.div initial={{opacity:1, scale:1}} animate={{opacity:0, scale:0.8}} className="hidden" />
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative min-h-[160px] [perspective:1000px]"
    >
      <div 
        className={`w-full h-full relative transition-all duration-500 [transform-style:preserve-3d] cursor-pointer ${flipped ? '[transform:rotateY(180deg)]' : 'hover:-translate-y-1 shadow-glow'}`}
        onClick={() => !flipped && setFlipped(true)}
      >
        {/* Front */}
        <div className="absolute inset-0 glass-panel p-5 rounded-xl flex flex-col bg-surface [backface-visibility:hidden]">
           <div className="flex justify-between items-start mb-4">
              <h3 className="font-serif text-xl font-medium text-text">{item.word}</h3>
              <button onClick={handlePlayAudio} className="text-text-muted hover:text-accent transition-colors p-1">
                <Volume2 size={16} />
              </button>
            </div>
            <div className="mt-auto flex justify-center pb-2">
              <span className="text-xs font-mono text-text-muted flex items-center gap-2"><Eye size={14}/> TAP TO REVEAL</span>
            </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 glass-panel p-5 flex flex-col bg-surface border-accent/30 rounded-xl [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-glow">
            <div className="flex-1">
              <h4 className="text-accent font-medium text-sm mb-2">{item.translation}</h4>
              <p className="text-xs text-text-muted italic leading-relaxed">"{item.context}"</p>
            </div>
            <div className="flex justify-between pt-3 mt-3 border-t border-border/50">
              <button 
                onClick={(e) => { e.stopPropagation(); setFlipped(false); }} 
                className="text-xs font-medium text-red-400 hover:bg-red-400/10 px-2 py-1.5 rounded flex items-center gap-1 transition-colors"
              >
                <X size={14}/> AGAIN
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setMastered(true); }} 
                className="text-xs font-medium text-green-400 hover:bg-green-400/10 px-2 py-1.5 rounded flex items-center gap-1 transition-colors"
              >
                <Check size={14}/> MASTERED
              </button>
            </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function DictionaryPage() {
  const [words, setWords] = useState([]);
  const [trainingMode, setTrainingMode] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getUserDictionary().then(setWords);
  }, []);

  const handlePlayAudio = (word) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleDelete = async (word) => {
    const success = await deleteWordFromDictionary(word);
    if (success) {
      setWords(words.filter(w => w.word !== word));
    }
  };

  const filteredWords = words.filter(w => w.word.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto"
    >
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-2">Dictionary</h1>
          <p className="text-text-muted text-sm">Your personal terminology and saved lexicons.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search words..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-surface border border-border rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <button 
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${trainingMode ? 'bg-accent text-white shadow-glow' : 'bg-surface border border-border text-text hover:bg-surface-hover'}`} 
            onClick={() => setTrainingMode(!trainingMode)}
          >
            {trainingMode ? 'Exit Training' : 'Training Mode'}
          </button>
        </div>
      </header>

      {words.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center text-text-muted border border-dashed border-border rounded-xl">
          <BookA size={48} className="mb-4 opacity-50" />
          <p>Your dictionary is empty.</p>
          <p className="text-xs mt-2">Read a book and click on words to add them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredWords.map((item, idx) => (
            trainingMode ? (
              <FlashCard key={item.word} item={item} />
            ) : (
              <motion.div 
                key={item.word} 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-panel p-5 rounded-xl flex flex-col group relative"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-xl font-medium text-text">{item.word}</h3>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleDelete(item.word)} className="text-text-muted hover:text-red-400 transition-colors p-1" title="Delete word">
                      <Trash2 size={16} />
                    </button>
                    <button onClick={() => handlePlayAudio(item.word)} className="text-text-muted hover:text-accent transition-colors p-1" title="Pronounce">
                      <Volume2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-border">
                  <h4 className="text-accent font-medium text-sm mb-1">{item.translation}</h4>
                  <p className="text-xs text-text-muted italic leading-relaxed">"{item.context}"</p>
                </div>
              </motion.div>
            )
          ))}
        </div>
      )}
    </motion.div>
  );
}
