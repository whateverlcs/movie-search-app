export interface Movie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string;
  vote_average: number;
}

export interface MovieDetailData extends Movie {
  status: string;
  genres: { id: number; name: string }[];
  tagline: string;
  budget: number;
  popularity: number;
}
