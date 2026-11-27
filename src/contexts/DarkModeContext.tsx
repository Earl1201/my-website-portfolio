import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';

interface DarkModeContextType {
  theme: ThemeChoice;
  setTheme: (t: ThemeChoice) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

const readSaved = (): ThemeChoice => {
  try {
    const t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark' || t === 'system') return t;
  } catch {
    /* ignore */
  }
  return 'system';
};

let themeFadeTimer: number | undefined; // removes the temporary .theme-fade class

const systemDark = () => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;

export const DarkModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeChoice>(readSaved);
  const [osDark, setOsDark] = useState(systemDark);

  // follow the OS when "system" is selected
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setOsDark(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDarkMode = theme === 'dark' || (theme === 'system' && osDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const setTheme = (t: ThemeChoice) => {
    const apply = () => {
      setThemeState(t);
      try {
        localStorage.setItem('theme', t);
      } catch {
        /* ignore */
      }
    };
    // Smooth colour fade across the site (CSS in index.css: html.theme-fade).
    // Used instead of a view-transition crossfade so the flipping profile card doesn't ghost.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      const root = document.documentElement;
      root.classList.add('theme-fade');
      window.clearTimeout(themeFadeTimer);
      themeFadeTimer = window.setTimeout(() => root.classList.remove('theme-fade'), 800);
    }
    apply();
  };

  const toggleDarkMode = () => setTheme(isDarkMode ? 'light' : 'dark');

  return (
    <DarkModeContext.Provider value={{ theme, setTheme, isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
};
