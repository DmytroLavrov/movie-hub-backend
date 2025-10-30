import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  apiKey: process.env.TMDB_API_KEY,
  baseUrl: process.env.BASE_URL || 'https://api.themoviedb.org/3',
};

if (!config.apiKey) {
  console.error('TMDB_API_KEY is not set in .env');
  process.exit(1);
}
