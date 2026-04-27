import { Movie, MovieDetailData } from '@/types/tmdb';
import { api } from './api';

export async function getMovies(query: string): Promise<Movie[]> {
  const response = await api.get(`/search/movie`, { params: { query } });
  return response.data.results;
}

export async function getMovieById(id: number): Promise<MovieDetailData> {
  const response = await api.get(`/movie/${id}`);
  return response.data;
}
