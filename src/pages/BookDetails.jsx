import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, PlayCircle, BookOpen, Lock } from 'lucide-react';

import avotuChapters from '../data/chapters_index.json';

export default function BookDetails() {
  const { id } = useParams();

  // Пока у нас одна книга, захардкодим данные.
  const book = {
    title: 'Avotu: The Black Flame Saga',
    author: 'Anar Agadzanov',
    level: 'A2-B1',
    cover: '/covers/avotu_hq.png',
    lore: 'The world of Agdash is dead, consumed by the demonic legions of Zakhan. Avotu, the last fire elf, carries a black, light-absorbing flame on his head—a manifestation of his survivor\'s guilt and uncontrollable power. Meanwhile, five humans from Yekaterinburg are inexplicably pulled into this nightmarish dimension, armed with nothing but their friendship and will to survive.',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto"
    >
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-mono text-text-muted hover:text-accent transition-colors mb-8">
        <ArrowLeft size={16} />
        RETURN TO LIBRARY
      </Link>

      <div className="flex flex-col md:flex-row gap-10 mb-16">
        {/* Book Cover */}
        <div className="w-full md:w-1/3 shrink-0">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-surface relative aspect-[2/3]"
          >
            <img 
              src={book.cover} 
              alt={book.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          </motion.div>
        </div>

        {/* Book Info */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-2 flex items-center gap-3">
            <span className="text-xs font-mono px-2 py-1 bg-accent/10 text-accent rounded border border-accent/20">
              {book.level}
            </span>
            <span className="text-xs font-mono text-text-muted">
              {avotuChapters.length} CHAPTERS
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-text mb-4 leading-tight">
            {book.title}
          </h1>
          
          <h2 className="text-sm font-mono text-text-muted mb-8 tracking-wider">
            AUTHOR: {book.author}
          </h2>

          <div className="glass-panel p-6 rounded-xl border-l-4 border-l-accent relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <BookOpen size={120} />
            </div>
            <h3 className="text-sm font-semibold tracking-widest text-text mb-3 uppercase">Synopsis & Lore</h3>
            <p className="text-text-muted leading-relaxed relative z-10 text-sm md:text-base">
              {book.lore}
            </p>
          </div>
        </div>
      </div>

      {/* Chapters Section */}
      <div>
        <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
          Table of Contents
          <span className="text-sm font-normal text-text-muted bg-surface px-3 py-1 rounded-full border border-border">
            {avotuChapters.filter(c => c.status === 'ready').length} Available
          </span>
        </h3>

        <div className="grid gap-3">
          {avotuChapters.map((chapter, idx) => {
            const isReady = chapter.status === 'ready';
            
            return (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                key={chapter.id}
              >
                <Link
                  to={isReady ? `/book/${id}/chapter/${chapter.id}` : '#'}
                  className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                    isReady 
                      ? 'bg-surface/40 border-border hover:bg-surface hover:border-accent hover:shadow-glow cursor-pointer' 
                      : 'bg-surface/20 border-border/50 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm border ${
                      isReady ? 'bg-background border-border text-text group-hover:text-accent group-hover:border-accent transition-colors' : 'bg-transparent border-border/50 text-text-muted'
                    }`}>
                      {String(chapter.id).padStart(2, '0')}
                    </div>
                    <div>
                      <h4 className={`font-medium ${isReady ? 'text-text group-hover:text-accent transition-colors' : 'text-text-muted'}`}>
                        {chapter.title}
                      </h4>
                      <p className="text-xs text-text-muted mt-1 font-mono">
                        {isReady ? `${chapter.wordCount} WORDS` : 'TRANSLATING...'}
                      </p>
                    </div>
                  </div>

                  <div className="pr-2">
                    {isReady ? (
                      <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 transform duration-300">
                        <span className="text-xs font-mono font-medium tracking-wider">READ</span>
                        <PlayCircle size={20} />
                      </div>
                    ) : (
                      <Lock size={18} className="text-text-muted" />
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
