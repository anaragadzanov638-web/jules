import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const books = [
  {
    id: 'avotu',
    title: 'Avotu: The Black Flame Saga',
    level: 'A2-B1',
    chapters: 27,
    progress: 4,
    author: 'Anar Agadzanov',
    theme: {
      coverBg: 'bg-black',
      coverImg: '/covers/avotu_hq.png',
      spineBg: 'bg-[#100b0c]',
      titleColor: 'text-[#ececec]',
      accentColor: 'text-[#ef4444]',
      pageEdge: 'from-[#d4d4d8] to-[#e4e4e7]',
      design: 'avotu'
    }
  },
  {
    id: 'locked-1',
    title: 'Cybernetic Archives: Core',
    level: 'B2',
    chapters: 12,
    progress: 0,
    author: 'System',
    theme: {
      coverBg: 'bg-[#000511]',
      coverImg: '/covers/cyber_hq.png',
      spineBg: 'bg-[#02050b]',
      titleColor: 'text-[#eef2ff]',
      accentColor: 'text-[#3b82f6]',
      pageEdge: 'from-[#94a3b8] to-[#cbd5e1]',
      design: 'cyber'
    }
  }
];

const AvotuDesign = () => (
  <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden pointer-events-none">
    {/* Abstract Black Flame / Void */}
    <div className="relative w-full h-full flex flex-col items-center justify-center -mt-10">
      {/* Outer Crimson Glow */}
      <div className="absolute w-40 h-40 bg-red-900/40 rounded-full blur-3xl"></div>
      
      {/* The Black Flame Element */}
      <div className="relative w-24 h-32">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-24 bg-black rounded-[100%] shadow-[0_0_40px_rgba(220,38,38,0.2)]"></div>
        {/* Inner void detail */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-16 bg-[#050000] rounded-[100%] blur-sm"></div>
      </div>
      
      {/* Ash Particles / Texture overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_100%)]"></div>
    </div>
  </div>
);

const CyberDesign = () => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
    <div className="absolute w-40 h-40 bg-blue-900/20 rounded-full blur-3xl"></div>
    <div className="w-16 h-16 border-[1px] border-blue-500/30 rotate-45 flex items-center justify-center">
      <div className="w-8 h-8 border-[1px] border-blue-400/20"></div>
    </div>
  </div>
);

export default function Library() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="pb-20"
    >
      <header className="mb-16 border-b border-border pb-6">
        <h1 className="text-4xl font-serif text-text mb-2">Your Library</h1>
        <p className="text-text-muted text-sm font-sans tracking-wide">Select a module to begin sensory integration.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-16">
        {books.map((book) => (
          <Link 
            key={book.id} 
            to={book.id === 'avotu' ? `/book/${book.id}` : '#'}
            className={`group flex flex-col items-center ${book.id !== 'avotu' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {/* 3D Book Container */}
            <div className="relative w-[240px] h-[360px] [perspective:1500px]">
              
              {/* Fake Shadow on the "Shelf" */}
              <div className="absolute -bottom-6 left-[5%] w-[90%] h-12 bg-black/60 blur-2xl rounded-[100%] transition-opacity duration-700 group-hover:opacity-40 z-0"></div>

              {/* The 3D Book Body */}
              <div className="relative w-full h-full transition-all duration-700 ease-out [transform-style:preserve-3d] [transform:rotateY(-15deg)_rotateX(5deg)] group-hover:-translate-y-4 group-hover:[transform:rotateY(-35deg)_rotateX(5deg)]">
                
                {/* FRONT COVER */}
                <div className={`absolute w-full h-full [transform:translateZ(16px)] ${book.theme.coverBg} rounded-r-md rounded-l-sm overflow-hidden z-30 shadow-[-2px_0_5px_rgba(0,0,0,0.2)]`}>
                  
                  {/* High Quality AI Cover Art */}
                  <img src={book.theme.coverImg} alt={book.title} className="absolute inset-0 w-full h-full object-cover" />
                  
                  {/* Book Material Texture Overlay (Matte finish) */}
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay z-30"></div>
                  
                  {/* Crease & Spine Indentation (More realistic) */}
                  <div className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/60 via-transparent to-transparent z-40"></div>
                  <div className="absolute inset-y-0 left-5 w-2 bg-gradient-to-r from-black/40 via-white/10 to-transparent z-40"></div>
                  <div className="absolute inset-y-0 left-[20px] w-[1px] bg-black/40 z-40"></div>
                  
                  {/* Vignette for crisp typography contrast */}
                  <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-black via-black/80 to-transparent z-40"></div>
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent z-40"></div>
                  
                  {/* Typography Overlay */}
                  <div className="absolute inset-0 z-50 flex flex-col justify-between p-6 pt-10 text-center">
                    <div>
                      <h3 className="font-serif text-[1.8rem] font-bold text-[#f8f8f8] tracking-widest uppercase leading-tight drop-shadow-md">
                        {book.title.split(':')[0]}
                      </h3>
                      {book.title.includes(':') && (
                        <p className="text-[9px] font-sans text-gray-200 mt-4 uppercase tracking-[0.4em] font-semibold drop-shadow">
                          {book.title.split(':')[1].trim()}
                        </p>
                      )}
                    </div>
                    
                    <div className="mb-2">
                      <div className="w-8 h-[1px] bg-white/30 mx-auto mb-4"></div>
                      <p className="text-[8px] font-sans text-gray-400 tracking-[0.3em] uppercase mb-2">A Novel By</p>
                      <p className="text-[11px] font-serif text-[#e4e4e7] tracking-[0.2em] uppercase font-medium drop-shadow">
                        {book.author}
                      </p>
                    </div>
                  </div>
                </div>

                {/* BACK COVER */}
                <div className={`absolute w-full h-full [transform:rotateY(180deg)_translateZ(16px)] ${book.theme.coverBg} rounded-l-md rounded-r-sm z-10`}>
                </div>

                {/* RIGHT EDGE (PAGES) - Solid smooth block without borders */}
                <div className={`absolute w-[28px] h-[350px] top-[5px] left-1/2 -ml-[14px] [transform:rotateY(90deg)_translateZ(118px)] bg-gradient-to-l ${book.theme.pageEdge} z-20 shadow-[inset_4px_0_15px_rgba(0,0,0,0.1)]`}>
                </div>

                {/* LEFT SPINE */}
                <div className={`absolute w-[32px] h-[360px] top-0 left-1/2 -ml-[16px] [transform:rotateY(-90deg)_translateZ(120px)] ${book.theme.spineBg} flex items-center justify-center z-20 shadow-[inset_0_0_15px_rgba(0,0,0,0.9)]`}>
                  <div className="w-full h-full bg-gradient-to-r from-black/80 via-white/5 to-black/80"></div>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                  <div className="absolute text-gray-400 font-serif tracking-[0.3em] text-[10px] [transform:rotate(-90deg)] whitespace-nowrap opacity-70">
                    {book.title.split(':')[0]}
                  </div>
                </div>
              </div>
            </div>

            {/* Info below book */}
            <div className="mt-12 w-full max-w-[240px] text-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
              <p className="text-[10px] font-mono text-accent uppercase tracking-widest mb-1.5 font-semibold">
                {book.progress > 0 ? `${book.progress}% INTEGRATED` : 'UNREAD'}
              </p>
              <div className="flex justify-center items-center gap-3 text-[9px] font-sans text-gray-500 uppercase tracking-widest">
                <span>{book.level}</span>
                <span className="w-1 h-1 rounded-full bg-border"></span>
                <span>{book.chapters} CHAPTERS</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
