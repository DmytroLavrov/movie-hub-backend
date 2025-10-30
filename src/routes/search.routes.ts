import express from 'express';
import { searchMovies } from '../controllers/search.controller';

const router = express.Router();

router.get('/', searchMovies);

export default router;
