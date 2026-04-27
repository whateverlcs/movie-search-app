import { Movie } from '@/types/tmdb';
import styles from './MovieCard.module.css';
import { Link } from 'react-router-dom';

interface MovieCardProps {
  movie: Movie;
  index: number;
}

export function MovieCard({ movie, index }: MovieCardProps) {
  return (
    <div key={movie.id} className={styles.movieCard} style={{ animationDelay: `${index * 0.05}s` }}>
      <Link to={`/movie/${movie.id}`} className={styles.cardLink}>
        <div className={styles.posterWrapper}>
          <img
            src={
              movie.poster_path
                ? `${import.meta.env.VITE_IMAGE_BASE_URL}${movie.poster_path}`
                : import.meta.env.VITE_PLACEHOLDER_IMAGE_URL
            }
            alt={movie.title}
            className={styles.poster}
          />
        </div>
        <div className={styles.content}>
          <h3 className={styles.movieName}>{movie.title}</h3>
          <p className={styles.description}>{movie.overview ?? 'Nenhuma descrição fornecida.'}</p>
        </div>
      </Link>
      <div className={styles.footer}>
        <div className={styles.language}>
          <span className={styles.dot}></span>
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'Data não disponível'}
        </div>
        <div className={styles.stars}>
          <span>⭐</span> {movie.vote_average?.toFixed(1) ?? 'N/A'}
        </div>
      </div>
    </div>
  );
}
