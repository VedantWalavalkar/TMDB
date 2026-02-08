export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export const TMDB_DEFAULT_HEADERS = {
  Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}`,
  'Content-Type': 'application/json',
};