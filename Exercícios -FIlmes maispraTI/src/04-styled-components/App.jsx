import React, { useState, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Skeleton from './components/Skeleton';
import { products } from './data/products';
import { lightTheme, darkTheme } from './theme';

function App() {
  const [themeName, setThemeName] = useState(() => localStorage.getItem('theme') || 'light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem('theme', themeName);
  }, [themeName]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const theme = themeName === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={theme}>
      <Navbar themeName={themeName} setThemeName={setThemeName} />
      <main style={{
        display: 'grid',
        gap: '2rem',
        padding: '2rem',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        background: theme.background,
        color: theme.text,
        minHeight: '100vh'
      }}>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
          : products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
      </main>
    </ThemeProvider>
  );
}

export default App;