import { mapSearchResults } from '@/app/lib/tmdb/mapper';
import { TMDBSearchResponse } from '@/app/types/tmdb';

describe('mapSearchResults', () => {
  it('maps TMDB search response correctly', () => {
    const tmdbResponse = {
      page: 1,
      total_pages: 2,
      total_results: 20,
      results: [
        {
          id: 1,
          title: 'Test Movie',
          overview: 'Test overview',
          release_date: '2024-01-01',
          poster_path: '/poster.jpg',
          vote_average: 8.5,
        },
      ],
    };

    const imageBaseUrl = 'https://image.tmdb.org/t/p/w342';

    const result = mapSearchResults(tmdbResponse as TMDBSearchResponse, imageBaseUrl);

    expect(result.page).toBe(1);
    expect(result.results).toHaveLength(1);
    expect(result.results[0]).toEqual({
      id: 1,
      title: 'Test Movie',
      overview: 'Test overview',
      release_date: '2024-01-01',
      poster_url: 'https://image.tmdb.org/t/p/w342/poster.jpg',
      vote_average: 8.5,
    });
  });
});
