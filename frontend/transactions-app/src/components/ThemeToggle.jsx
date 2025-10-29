import React from 'react';
import './ThemeToggle.css';

const ThemeToggle = ({ isDark, onToggle }) => {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label="Toggle theme">
      {isDark ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;