import { Movie } from '@/types/tmdb';
import { useState } from 'react';
import { getMovies } from '@/services/tmdb';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import styles from './MovieSearcher.module.css';
import { MovieList } from '@/components/MovieList/MovieList';

export function MovieSearcher() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setMovies([]);

    try {
      const results = await getMovies(query);
      if (results.length === 0) {
        setError('Nenhum filme encontrado');
      } else {
        setMovies(results);
      }
    } catch (err) {
      const error = err as { response?: { status: number } };
      if (error.response?.status === 401) {
        setError('Erro de autenticação');
      } else {
        setError('Erro ao carregar dados do filme');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.main}>
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <div className={styles.statusContainer}>
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Buscando informações...</p>
          </div>
        </div>
      )}

      {error && (
        <div className={styles.statusContainer}>
          <div className={styles.error}>{error}</div>
        </div>
      )}

      {!loading && !error && movies.length > 0 && <MovieList movies={movies} />}

      {!loading && !error && movies.length === 0 && (
        <div className={styles.statusContainer}>
          <p>Busque por um filme para ver suas informações.</p>
        </div>
      )}
    </main>
  );
}
