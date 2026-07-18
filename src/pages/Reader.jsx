import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, PlayCircle, Save, Loader2, Volume2, Languages, CheckCircle2 } from 'lucide-react';
import { translateWordAPI, saveWordToDictionary } from '../utils/dictionary';
import { useSettings } from '../utils/SettingsContext';

function InteractiveWord({ token, precomputedDict, context, activeWordId, setActiveWordId, wordIndex }) {
  const [translation, setTranslation] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const rawText = token.text;
  const isPunctuationOnly = !/[a-zA-Z]/.test(rawText);
  const isOpen = activeWordId === wordIndex;

  const handleClick = async (e) => {
    e.stopPropagation();
    if (isPunctuationOnly) return;
    
    if (isOpen) {
      setActiveWordId(null);
      return;
    }
    
    setActiveWordId(wordIndex);
    
    if (!translation && !loading) {
      const lookupKey = token.key ? token.key.toLowerCase() : rawText.replace(/[.,!?;:"'()*]/g, '').trim().toLowerCase();
      
      const pre = precomputedDict && precomputedDict[lookupKey];
      if (pre) {
        setTranslation(pre.translation);
        setExplanation(pre.explanation);
      } else {
        setLoading(true);
        const trans = await translateWordAPI(lookupKey);
        setTranslation(trans);
        setLoading(false);
      }
    }
  };

  const handleSave = async (e) => {
    e.stopPropagation();
    const lookupKey = token.key ? token.key : rawText.replace(/[.,!?;:"'()*]/g, '').trim();
    const success = await saveWordToDictionary(lookupKey, translation, context);
    if (success) setSaved(true);
  };

  const handlePlayAudio = (e) => {
    e.stopPropagation();
    const lookupKey = token.key ? token.key : rawText.replace(/[.,!?;:"'()*]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(lookupKey);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  if (isPunctuationOnly) {
    return <span>{rawText}</span>;
  }

  const displayLabel = token.key ? token.key : rawText.replace(/[.,!?;:"'()*]/g, '').trim();

  return (
    <span className="relative inline-block" onClick={handleClick}>
      <span className={`interactive-word ${isOpen ? 'active' : ''}`}>{rawText}</span>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 left-1/2 -translate-x-1/2 bottom-[120%] glass-panel p-4 rounded-lg shadow-2xl w-64 text-left border border-border" 
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-3 pb-3 border-b border-border">
              <div>
                <div className="font-serif text-lg text-text font-medium leading-none mb-1">{displayLabel}</div>
                <div className="text-[10px] text-text-muted font-mono tracking-widest uppercase">Target [RU]</div>
              </div>
              <button onClick={handlePlayAudio} className="text-text-muted hover:text-accent transition-colors p-1 rounded-md hover:bg-surface-hover">
                <Volume2 size={16} />
              </button>
            </div>
            
            {loading ? (
              <div className="text-xs text-text-muted flex items-center gap-2 py-2 font-mono">
                <Loader2 size={14} className="animate-spin" />
                SYNTHESIZING...
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <span className="text-sm text-text font-medium">{translation}</span>
                  {explanation && <div className="text-xs text-text-muted mt-2 leading-relaxed">{explanation}</div>}
                </div>
                
                <button 
                  onClick={handleSave} 
                  disabled={saved}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-md text-xs font-medium transition-all bg-accent/10 text-accent hover:bg-accent hover:text-white disabled:opacity-50 disabled:hover:bg-accent/10 disabled:hover:text-accent border border-accent/20"
                >
                  <Save size={14} />
                  {saved ? 'SAVED TO DICTIONARY' : 'SAVE WORD'}
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

function tokenizeParagraph(text, dictionary) {
  const rawTokens = text.split(/(\s+)/).filter(t => t.length > 0);
  const finalTokens = [];
  let i = 0;
  
  const clean = (t) => t.replace(/[.,!?;:"'()*]/g, '').trim().toLowerCase();
  const phraseKeys = Object.keys(dictionary || {}).filter(k => k.includes(' '));
  phraseKeys.sort((a, b) => b.length - a.length);

  while (i < rawTokens.length) {
    const token = rawTokens[i];
    
    if (/^\s+$/.test(token)) {
      finalTokens.push({ text: token, isSpace: true });
      i++;
      continue;
    }

    let matchedPhraseCount = 0;
    let matchedPhraseKey = '';

    for (let phrase of phraseKeys) {
      const phraseWords = phrase.split(' ');
      let match = true;
      let rawTokenIdx = i;
      
      for (let wIdx = 0; wIdx < phraseWords.length; wIdx++) {
        while (rawTokenIdx < rawTokens.length && /^\s+$/.test(rawTokens[rawTokenIdx])) {
          rawTokenIdx++;
        }
        if (rawTokenIdx >= rawTokens.length || clean(rawTokens[rawTokenIdx]) !== phraseWords[wIdx]) {
          match = false;
          break;
        }
        rawTokenIdx++;
      }
      
      if (match) {
        matchedPhraseCount = rawTokenIdx - i;
        matchedPhraseKey = phrase;
        break;
      }
    }
    
    if (matchedPhraseCount > 0) {
      const phraseText = rawTokens.slice(i, i + matchedPhraseCount).join('');
      finalTokens.push({ text: phraseText, isPhrase: true, key: matchedPhraseKey });
      i += matchedPhraseCount;
      continue;
    }
    
    const cleanToken = clean(token);
    if (['the', 'a', 'an'].includes(cleanToken)) {
      let nextWordIdx = i + 1;
      while (nextWordIdx < rawTokens.length && /^\s+$/.test(rawTokens[nextWordIdx])) {
        nextWordIdx++;
      }
      
      if (nextWordIdx < rawTokens.length) {
        const nextWord = rawTokens[nextWordIdx];
        let isNextWordStartOfPhrase = false;
        for (let phrase of phraseKeys) {
          if (phrase.startsWith(clean(nextWord) + ' ')) {
            isNextWordStartOfPhrase = true;
            break;
          }
        }
        
        if (!isNextWordStartOfPhrase) {
          const articleGroupText = rawTokens.slice(i, nextWordIdx + 1).join('');
          finalTokens.push({ text: articleGroupText, isArticleGroup: true });
          i = nextWordIdx + 1;
          continue;
        }
      }
    }
    
    finalTokens.push({ text: token, isWord: true });
    i++;
  }
  
  return finalTokens;
}

function Paragraph({ text, dictionary, activeWordId, setActiveWordId, paragraphIdx }) {
  const [showTranslation, setShowTranslation] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);
  const { settings } = useSettings();

  const tokens = tokenizeParagraph(text, dictionary);

  const handleTranslate = async () => {
    if (showTranslation) {
      setShowTranslation(false);
      return;
    }
    if (translatedText) {
      setShowTranslation(true);
      return;
    }
    setLoading(true);
    const trans = await translateWordAPI(text);
    setTranslatedText(trans);
    setShowTranslation(true);
    setLoading(false);
  };

  const handlePlayAudio = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const fontSizeClass = settings.fontSize === 'small' ? 'text-base' : settings.fontSize === 'large' ? 'text-xl' : 'text-lg';
  const fontFamClass = settings.fontFamily === 'serif' ? 'font-serif' : 'font-sans';

  return (
    <div className="group relative mb-8">
      {/* Paragraph side tools */}
      <div className="absolute right-full top-0 pr-4 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2">
        <button onClick={handlePlayAudio} className="text-text-muted hover:text-accent p-2 rounded-full bg-surface border border-border shadow-sm transition-colors" title="Read Aloud">
          <Volume2 size={16} />
        </button>
        <button onClick={handleTranslate} className="text-text-muted hover:text-accent p-2 rounded-full bg-surface border border-border shadow-sm transition-colors" title="Translate Paragraph">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Languages size={16} />}
        </button>
      </div>

      <p className={`opacity-95 leading-[1.8] tracking-normal ${fontSizeClass} ${fontFamClass}`}>
        {tokens.map((token, idx) => {
          if (token.isSpace) {
            return <span key={idx}>{token.text}</span>;
          }
          const wordIndexId = `${paragraphIdx}-${idx}`;
          return (
            <InteractiveWord 
              key={idx} 
              token={token} 
              precomputedDict={dictionary} 
              context={text}
              activeWordId={activeWordId}
              setActiveWordId={setActiveWordId}
              wordIndex={wordIndexId}
            />
          );
        })}
      </p>

      <AnimatePresence>
        {showTranslation && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mt-4"
          >
            <div className={`p-4 rounded-lg bg-surface/50 border-l-4 border-l-accent text-text-muted italic ${fontSizeClass === 'text-xl' ? 'text-lg' : 'text-sm'}`}>
              {translatedText}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Reader() {
  const { id, chapterId } = useParams();
  const navigate = useNavigate();
  const [chapterData, setChapterData] = useState(null);
  const [activeWordId, setActiveWordId] = useState(null);
  const { settings } = useSettings();

  useEffect(() => {
    import(`../data/chapter${chapterId}.json`)
      .then((module) => {
        setChapterData(module.default);
      })
      .catch((err) => {
        console.error("Failed to load chapter", err);
      });
  }, [chapterId]);

  useEffect(() => {
    const close = () => setActiveWordId(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, []);

  const handleComplete = () => {
    const progress = localStorage.getItem('avotu_progress') ? JSON.parse(localStorage.getItem('avotu_progress')) : {};
    progress[`${id}_chap_${chapterId}`] = true;
    localStorage.setItem('avotu_progress', JSON.stringify(progress));
    navigate(`/book/${id}`);
  };

  if (!chapterData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-accent" />
      </div>
    );
  }

  const paragraphs = chapterData.text.split('\n\n');

  let themeClass = '';
  if (settings.theme === 'charcoal') themeClass = 'bg-[#1E1E24] text-[#E0E0E0]';
  if (settings.theme === 'sepia') themeClass = 'bg-[#f4ecd8] text-[#433422] border-[#e8dcc3]';

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`max-w-3xl mx-auto rounded-xl transition-colors duration-500 ${themeClass ? themeClass + ' p-8 shadow-2xl' : ''}`}
    >
      <nav className="flex justify-between items-center py-6 mb-8 border-b border-border/50">
        <Link to={`/book/${id}`} className="text-xs font-mono text-text-muted hover:text-accent transition-colors flex items-center gap-2">
          <ArrowLeft size={16} />
          BACK
        </Link>
        <div className="text-xs font-mono text-text-muted">READING MODE</div>
      </nav>

      <article className="pb-24">
        <header className="mb-14 text-center">
          <h1 className="text-3xl font-serif font-medium mb-4">{chapterData.title}</h1>
          <div className="flex items-center justify-center gap-3 text-xs text-text-muted font-mono opacity-80">
            <span>VOL {chapterId}</span>
            <span className="w-1 h-1 bg-border rounded-full"></span>
            <span>A2-B1</span>
          </div>
        </header>

        <div className="relative">
          {paragraphs.map((p, idx) => (
            <Paragraph 
              key={idx} 
              text={p} 
              dictionary={chapterData.dictionary} 
              activeWordId={activeWordId} 
              setActiveWordId={setActiveWordId} 
              paragraphIdx={idx} 
            />
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex justify-center">
           <button onClick={handleComplete} className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium shadow-glow hover:bg-accent/90 transition-all">
             <CheckCircle2 size={20} />
             Complete Chapter
           </button>
        </div>
      </article>
    </motion.div>
  );
}
