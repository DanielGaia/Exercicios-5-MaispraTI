import React from 'react';

const Navbar = ({ theme, setTheme }) => {
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-primary to-red-600 text-white sticky top-0 z-50 shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide">🎬 Filmes</h1>
      <button onClick={toggleTheme} className="text-xl hover:scale-110 transition">
        {theme === 'light' ? '🌞' : '🌙'}
      </button>
      <div className="text-xl hover:scale-110 transition">🛒</div>
    </nav>
  );
};

export default Navbar;