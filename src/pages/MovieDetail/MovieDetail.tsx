import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MovieDetailData } from '@/types/tmdb';
import { getMovieById } from '@/services/tmdb';
import styles from './MovieDetail.module.css';

export function MovieDetail() {
  const [movie, setMovie] = useState<MovieDetailData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const handleVoltar = () => {
    navigate(-1);
  };

  useEffect(() => {
    const fetchMovie = async () => {
      if (id) {
        setLoading(true);
        setError(null);
        try {
          const data = await getMovieById(Number(id));
          setMovie(data);
        } catch {
          setError('Failed to fetch movie details');
        } finally {
          setLoading(false);
        }
      }
    };

    fetchMovie();
  }, [id]);

  return (
    <main className={styles.main}>
      <button className={styles.backButton} onClick={handleVoltar}>
        <span>←</span> Voltar
      </button>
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

      {!loading &&
        !error &&
        (movie ? (
          <div className={styles.container}>
            <div className={styles.backdrop}>
              <img
                src={`${import.meta.env.VITE_IMAGE_BASE_URL}${movie.poster_path}`}
                alt=""
                className={styles.backdropImage}
              />
              <div className={styles.backdropOverlay}></div>
            </div>

            <div className={styles.content}>
              <div className={styles.posterSection}>
                <img
                  src={`${import.meta.env.VITE_IMAGE_BASE_URL}${movie.poster_path}`}
                  alt={movie.title}
                  className={styles.detailPoster}
                />
              </div>

              <div className={styles.infoSection}>
                <div className={styles.header}>
                  <h1 className={styles.title}>{movie.title}</h1>
                  {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}
                </div>

                <div className={styles.meta}>
                  <div className={styles.rating}>
                    <span className={styles.star}>⭐</span>
                    <span className={styles.vote}>{movie.vote_average.toFixed(1)}</span>
                  </div>
                  <span className={styles.separator}>•</span>
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                  <span className={styles.separator}>•</span>
                  <span>{movie.status}</span>
                </div>

                <div className={styles.genres}>
                  {movie.genres.map((genre) => (
                    <span key={genre.id} className={styles.genreBadge}>
                      {genre.name}
                    </span>
                  ))}
                </div>

                <div className={styles.overviewSection}>
                  <h2>Sinopse</h2>
                  <p>{movie.overview || 'Sem sinopse disponível.'}</p>
                </div>

                <div className={styles.detailsGrid}>
                  <div className={styles.detailItem}>
                    <span className={styles.label}>Orçamento</span>
                    <span className={styles.value}>
                      {movie.budget > 0 ? `$${movie.budget.toLocaleString()}` : 'N/A'}
                    </span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.label}>Popularidade</span>
                    <span className={styles.value}>{movie.popularity.toFixed(0)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.statusContainer}>
            <p>Filme não encontrado</p>
          </div>
        ))}
    </main>
  );
}
