const FAVORITES_KEY = "movieFavorites";

// Utilitários internos
const readStorage = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return Array.isArray(JSON.parse(raw)) ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeStorage = (data) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Erro ao salvar favoritos:", error);
  }
};

// API de favoritos
const favoritesStorage = {
  getFavorites() {
    return readStorage();
  },

  addFavorite(movie) {
    const current = readStorage();
    const ids = new Set(current.map((m) => m.id));

    if (ids.has(movie.id)) return current;

    const updated = [...current, movie];
    writeStorage(updated);
    return updated;
  },

  removeFavorite(movieId) {
    const current = readStorage();
    const updated = current.filter((m) => m.id !== movieId);
    writeStorage(updated);
    return updated;
  },

  isFavorite(movieId) {
    return readStorage().some((m) => m.id === movieId);
  },
};

export { favoritesStorage };
export default favoritesStorage;
