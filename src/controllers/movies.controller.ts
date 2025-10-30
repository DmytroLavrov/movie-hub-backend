import { Request, Response } from 'express';
import { fetchMovieById, fetchPopularMovies } from '../services/movie.service';

export async function getPopularMovies(req: Request, res: Response) {
  const page = Number(req.query.page) || 1;
  try {
    const data = await fetchPopularMovies(page);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
}

export async function getMovieDetails(req: Request, res: Response) {
  const { id } = req.params;
  try {
    const data = await fetchMovieById(id);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
}
