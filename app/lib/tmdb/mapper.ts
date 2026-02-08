import { TMDBMovieDetails, TMDBSearchResponse } from '@/app/types/tmdb';
import { MovieSummary } from '@/app/types/movie';

export function mapSearchResults(
  data: TMDBSearchResponse,
  imageBaseUrl: string
): {
  page: number;
  total_pages: number;
  total_results: number;
  results: MovieSummary[];
} {
  return {
    page: data.page,
    total_pages: data.total_pages,
    total_results: data.total_results,
    results: data.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      release_date: movie.release_date,
      overview: movie.overview,
      poster_url: movie.poster_path
        ? `${imageBaseUrl}${movie.poster_path}`
        : null,
      vote_average: movie.vote_average,
    })),
  };
}

export function mapMovieDetails(
  data: TMDBMovieDetails,
  posterBaseUrl: string,
  backdropBaseUrl: string
) {
  return {
    id: data.id,
    title: data.title,
    overview: data.overview,
    release_date: data.release_date,
    runtime: data.runtime,
    rating: data.vote_average,
    genres: data.genres.map((g) => g.name),

    poster_url: data.poster_path
      ? `${posterBaseUrl}${data.poster_path}`
      : null,

    backdrop_url: data.backdrop_path
      ? `${backdropBaseUrl}${data.backdrop_path}`
      : null,

    cast: data.credits.cast
      .slice(0, 5)
      .map((member) => ({
        id: member.id,
        name: member.name,
        character: member.character,
        profile_url: member.profile_path
          ? `${posterBaseUrl}${member.profile_path}`
          : null,
      })),

    trailers: data.videos.results
      .filter(
        (v) => v.site === 'YouTube' && v.type === 'Trailer'
      )
      .map((v) => v.key),
  };
}
