import express from 'express';
import {
  getPopularMovies,
  getMovieDetails,
} from '../controllers/movies.controller';

const router = express.Router();

router.get('/popular', getPopularMovies);
router.get('/:id', getMovieDetails);

export default router;
