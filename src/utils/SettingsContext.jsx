import React, { createContext, useState, useContext, useEffect } from 'react';

const defaultSettings = {
  fontSize: 'medium', // small, medium, large
  fontFamily: 'sans', // sans, serif
  theme: 'dark',      // dark, charcoal, sepia
};

const SettingsContext = createContext({
  settings: defaultSettings,
  updateSettings: () => {},
});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('avotu_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('avotu_settings', JSON.stringify(settings));
    
    // Apply theme globally if needed, though we will mainly apply it to the Reader.
    // However, if we want the whole app to change theme, we'd do it here. 
    // We'll keep the app base theme dark, but Reader can have a specific theme container.
  }, [settings]);

  const updateSettings = (updates) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
