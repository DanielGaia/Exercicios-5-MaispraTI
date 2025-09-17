import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from '../../components/Loading';
import { movieService } from '../../services/api';
import { favoritesStorage } from '../../local/localStorage';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadMovieDetails();
  }, [id]);

  useEffect(() => {
    if (movie) {
      setIsFavorite(favoritesStorage.isFavorite(movie.id));
    }
  }, [movie]);

  const loadMovieDetails = async () => {
    setLoading(true);
    setError('');
    
    try {
      const data = await movieService.getMovieDetails(id);
      setMovie(data);
    } catch (err) {
      setError('Erro ao carregar detalhes do filme.');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = () => {
    if (!movie) return;
    
    if (isFavorite) {
      favoritesStorage.removeFavorite(movie.id);
      setIsFavorite(false);
    } else {
      favoritesStorage.addFavorite({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average
      });
      setIsFavorite(true);
    }
  };

  if (loading) return <Loading />;
  
  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={() => navigate('/')}>Voltar</button>
      </div>
    );
  }

  if (!movie) return null;

  const imageUrl = movie.poster_path 
    ? `${process.env.REACT_APP_IMG_URL}${movie.poster_path}`
    : '/placeholder-movie.png';

  const backdropUrl = movie.backdrop_path
    ? `${process.env.REACT_APP_IMG_URL}${movie.backdrop_path}`
    : null;

  const director = movie.credits?.crew?.find(
    person => person.job === 'Director'
  );

  const mainCast = movie.credits?.cast?.slice(0, 5);

  return (
    <div className="movie-details">
      {backdropUrl && (
        <div 
          className="backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}
      
      <div className="details-content">
        <button onClick={() => navigate('/')} className="back-button">
          ← Voltar
        </button>
        
        <div className="details-main">
          <div className="poster-section">
            <img src={imageUrl} alt={movie.title} className="detail-poster" />
            <button 
              onClick={handleFavoriteToggle}
              className={`favorite-large ${isFavorite ? 'active' : ''}`}
            >
              {isFavorite ? '★ Remover dos Favoritos' : '☆ Adicionar aos Favoritos'}
            </button>
          </div>
          
          <div className="info-section">
            <h1>{movie.title}</h1>
            {movie.tagline && <p className="tagline">"{movie.tagline}"</p>}
            
            <div className="meta-info">
              <span className="year">
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
              </span>
              <span className="runtime">{movie.runtime} min</span>
              <span className="rating">★ {movie.vote_average?.toFixed(1)}/10</span>
            </div>
            
            <div className="genres">
              {movie.genres?.map(genre => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
            
            <div className="overview">
              <h2>Sinopse</h2>
              <p>{movie.overview || 'Sinopse não disponível.'}</p>
            </div>
            
            {director && (
              <div className="director">
                <h3>Diretor</h3>
                <p>{director.name}</p>
              </div>
            )}
            
            {mainCast && mainCast.length > 0 && (
              <div className="cast">
                <h3>Elenco Principal</h3>
                <div className="cast-list">
                  {mainCast.map(actor => (
                    <div key={actor.id} className="cast-member">
                      <span className="actor-name">{actor.name}</span>
                      <span className="character">como {actor.character}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;