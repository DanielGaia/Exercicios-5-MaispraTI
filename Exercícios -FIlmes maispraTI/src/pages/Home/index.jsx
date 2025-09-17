import React, { useState, useEffect } from 'react';
import SearchBar from '../../components/SearchBar';
import MovieCard from '../../components/Cards';
import Pagination from '../../components/Pagination';
import Loading from '../../components/Loading';
import { movieService } from '../../services/api';
import './Home.css';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPopularMovies();
  }, [currentPage]);

  const loadPopularMovies = async () => {
    if (searchTerm) return;
    
    setLoading(true);
    setError('');
    try {
      const data = await movieService.getPopularMovies(currentPage);
      setMovies(data.results);
      setTotalPages(data.total_pages);
    } catch (err) {
      setError('Erro ao carregar filmes populares. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
    setLoading(true);
    setError('');
    
    try {
      const data = await movieService.searchMovies(term, 1);
      setMovies(data.results);
      setTotalPages(data.total_pages);
    } catch (err) {
      setError('Erro ao buscar filmes. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = async (page) => {
    setCurrentPage(page);
    setLoading(true);
    setError('');
    
    try {
      const data = searchTerm 
        ? await movieService.searchMovies(searchTerm, page)
        : await movieService.getPopularMovies(page);
      setMovies(data.results);
      setTotalPages(data.total_pages);
      window.scrollTo(0, 0);
    } catch (err) {
      setError('Erro ao carregar página. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = () => {
    // Força re-render para atualizar estado dos favoritos
    setMovies([...movies]);
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Filmes Disponíveis</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <Loading />
      ) : (
        <>
          {movies.length === 0 ? (
            <div className="no-results">
              Nenhum filme encontrado.
            </div>
          ) : (
            <>
              <div className="movies-grid">
                {movies.map(movie => (
                  <MovieCard 
                    key={movie.id}
                    movie={movie}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                ))}
              </div>
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Home;