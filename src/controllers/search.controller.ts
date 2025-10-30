import { Request, Response } from 'express';
import { searchMoviesService } from '../services/search.service';

export async function searchMovies(req: Request, res: Response) {
  const query = req.query.query as string;
  const page = Number(req.query.page) || 1;

  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  try {
    const data = await searchMoviesService(query, page);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Search failed' });
  }
}
