import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <button 
      className={`btn ${isDark ? 'btn-light' : 'btn-dark'}`}
      onClick={toggleTheme}
      aria-label="Basculer le thème"
    >
      {isDark ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
    </button>
  );
}