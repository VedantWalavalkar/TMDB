import { TMDB_BASE_URL, TMDB_DEFAULT_HEADERS } from './constants';

interface TMDBFetchOptions {
  params?: Record<string, string | number | boolean | undefined>;
  revalidate?: number;
}

export async function tmdbFetch<T>(
  endpoint: string,
  options: TMDBFetchOptions = {}
): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);

  if (options.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: TMDB_DEFAULT_HEADERS,
    next: options.revalidate
      ? { revalidate: options.revalidate }
      : undefined,
  });
  
  if (response.status === 429) {
    throw new Error('TMDB rate limit exceeded');
  }

  if (!response.ok) {
    throw new Error(`TMDB error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
