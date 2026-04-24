import React from 'react';
import { Moon, Sun, ShoppingBag } from 'lucide-react';

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="header">
      <h1>
        <ShoppingBag color="var(--accent-color)" size={32} />
        Online Store
      </h1>
      <button 
        className="theme-toggle" 
        onClick={toggleDarkMode}
        aria-label="Toggle Dark Mode"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
};

export default Header;
