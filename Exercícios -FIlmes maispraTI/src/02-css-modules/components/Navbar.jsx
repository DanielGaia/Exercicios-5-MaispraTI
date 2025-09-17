import React from 'react';
import styles from './Navbar.module.css';

const Navbar = ({ theme, setTheme }) => {
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>Filmes</h1>
      <button className={styles.themeToggle} onClick={toggleTheme}>
        {theme === 'light' ? '🌞' : '🌙'}
      </button>
      <div className={styles.cartBadge}>🛒</div>
    </nav>
  );
};

export default Navbar;