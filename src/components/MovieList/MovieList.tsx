import { Movie } from '@/types/tmdb';
import styles from './MovieList.module.css';
import { MovieCard } from '../MovieCard/MovieCard';

interface MovieListProps {
  movies: Movie[];
}

export function MovieList({ movies }: MovieListProps) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        <span>🎬</span> Filmes
      </h2>
      <div className={styles.grid}>
        {movies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </div>
  );
}
