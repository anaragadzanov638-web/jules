import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Type, Search, Moon } from 'lucide-react';
import { useSettings } from '../utils/SettingsContext';

export default function SettingsModal({ isOpen, onClose }) {
  const { settings, updateSettings } = useSettings();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          ></motion.div>

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-surface border border-border rounded-xl shadow-2xl z-[101] overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Moon size={18} className="text-accent" />
                Reader Preferences
              </h2>
              <button onClick={onClose} className="text-text-muted hover:text-text transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-8">
              {/* Theme Selection */}
              <div>
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3 block">Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => updateSettings({ theme: 'dark' })}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${settings.theme === 'dark' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    Dark
                  </button>
                  <button
                    onClick={() => updateSettings({ theme: 'charcoal' })}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${settings.theme === 'charcoal' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    Charcoal
                  </button>
                  <button
                    onClick={() => updateSettings({ theme: 'sepia' })}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${settings.theme === 'sepia' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    Sepia
                  </button>
                </div>
              </div>

              {/* Font Family */}
              <div>
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3 block">Typography</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => updateSettings({ fontFamily: 'sans' })}
                    className={`p-3 rounded-lg border text-sm transition-all font-sans ${settings.fontFamily === 'sans' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    Modern (Sans)
                  </button>
                  <button
                    onClick={() => updateSettings({ fontFamily: 'serif' })}
                    className={`p-3 rounded-lg border text-sm transition-all font-serif ${settings.fontFamily === 'serif' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    Classic (Serif)
                  </button>
                </div>
              </div>

              {/* Font Size */}
              <div>
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider mb-3 block">Text Size</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => updateSettings({ fontSize: 'small' })}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-all ${settings.fontSize === 'small' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    <Type size={14} />
                  </button>
                  <button
                    onClick={() => updateSettings({ fontSize: 'medium' })}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-all ${settings.fontSize === 'medium' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    <Type size={18} />
                  </button>
                  <button
                    onClick={() => updateSettings({ fontSize: 'large' })}
                    className={`p-3 rounded-lg border flex items-center justify-center transition-all ${settings.fontSize === 'large' ? 'border-accent text-accent bg-accent/5' : 'border-border text-text hover:border-text-muted'}`}
                  >
                    <Type size={22} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-5 border-t border-border bg-surface-hover/50 text-center">
              <p className="text-xs text-text-muted">Settings are saved locally and applied to the Reader.</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
