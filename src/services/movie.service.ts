import { config } from '../config/env';
import { MovieResponse } from 'models/movie.model';

export async function fetchPopularMovies(
  page: number = 1
): Promise<MovieResponse> {
  const response = await fetch(
    `${config.baseUrl}/movie/popular?api_key=${config.apiKey}&page=${page}`
  );
  const data: MovieResponse = await response.json();
  return data;
}

export async function fetchMovieById(id: string) {
  const response = await fetch(
    `${config.baseUrl}/movie/${id}?api_key=${config.apiKey}`
  );
  const data = await response.json();
  return data;
}
