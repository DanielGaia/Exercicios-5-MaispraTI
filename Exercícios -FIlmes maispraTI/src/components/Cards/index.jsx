import React from 'react';
import { Link } from 'react-router-dom';
import { favoritesStorage } from '../../local/localStorage';
import './Cards.css';

const MovieCard = ({ movie, onFavoriteToggle }) => {
  const imageUrl = movie.poster_path 
    ? `${process.env.REACT_APP_IMG_URL}${movie.poster_path}`
    : '/placeholder-movie.png';

  const isFavorite = favoritesStorage.isFavorite(movie.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (isFavorite) {
      favoritesStorage.removeFavorite(movie.id);
    } else {
      favoritesStorage.addFavorite(movie);
    }
    if (onFavoriteToggle) {
      onFavoriteToggle();
    }
  };

  return (
    <div className="movie-card">
      <img 
        src={imageUrl} 
        alt={movie.title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-year">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
        <div className="movie-actions">
          <Link to={`/movie/${movie.id}`} className="details-button">
            Ver Detalhes
          </Link>
          <button 
            onClick={handleFavoriteClick}
            className={`favorite-button ${isFavorite ? 'active' : ''}`}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;