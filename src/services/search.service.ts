import { config } from '../config/env';
import { MovieResponse } from 'models/movie.model';

export async function searchMoviesService(
  query: string,
  page: number = 1
): Promise<MovieResponse> {
  const response = await fetch(
    `${config.baseUrl}/search/movie?api_key=${
      config.apiKey
    }&query=${encodeURIComponent(query)}&page=${page}`
  );
  const data: MovieResponse = await response.json();
  return data;
}
