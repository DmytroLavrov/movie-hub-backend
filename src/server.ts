import express from 'express';
import cors from 'cors';
import { config } from './config/env';
import moviesRoutes from './routes/movies.routes';
import searchRoutes from './routes/search.routes';

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/movies', moviesRoutes);
app.use('/api/search', searchRoutes);

app.listen(config.port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`Server is running on port ${config.port}`);
});
