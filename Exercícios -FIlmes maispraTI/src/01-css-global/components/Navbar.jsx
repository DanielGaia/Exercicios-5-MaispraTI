import React from 'react';
import '../index.css';

const Navbar = ({ theme, setTheme }) => {
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <nav className="navbar">
      <h1 className="logo">Filmes</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '🌞' : '🌙'}
      </button>
      <div className="cart-badge">🛒</div>
    </nav>
  );
};

export default Navbar;