import axios from 'axios';

const API_KEY = process.env.REACT_APP_API_KEY;
const BASE_URL = process.env.REACT_APP_BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'pt-BR'
  }
});

export const movieService = {
  searchMovies: async (query, page = 1) => {
    try {
      const response = await api.get('/search/movie', {
        params: { query, page }
      });
      return response.data;
    } catch (error) {
      throw new Error('Erro ao buscar filmes');
    }
  },

  getMovieDetails: async (id) => {
    try {
      const response = await api.get(`/movie/${id}`, {
        params: { append_to_response: 'credits' }
      });
      return response.data;
    } catch (error) {
      throw new Error('Erro ao buscar detalhes do filme');
    }
  },

  getPopularMovies: async (page = 1) => {
    try {
      const response = await api.get('/movie/popular', {
        params: { page }
      });
      return response.data;
    } catch (error) {
      throw new Error('Erro ao buscar filmes populares');
    }
  }
};

export default api;