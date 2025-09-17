import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../../components/Cards';
import { favoritesStorage } from '../../local/localStorage';
import './Favorites.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const storedFavorites = favoritesStorage.getFavorites();
    setFavorites(storedFavorites);
  };

  const handleFavoriteToggle = () => {
    loadFavorites(); // Recarrega a lista após alteração
  };

  return (
    <div className="favorites-container">
      <header className="favorites-header">
        <h1>Favoritos</h1>
        <Link to="/" className="back-home">
          ← Voltar para Home
        </Link>
      </header>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <p>Adicione um filme ao seus favoritos</p>
          <Link to="/" className="browse-link">
            Ver Filmes
          </Link>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map(movie => (
            <MovieCard 
              key={movie.id}
              movie={movie}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;