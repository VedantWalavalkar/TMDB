import { Suspense } from 'react';
import SearchInput from './components/SearchInput';
import Pagination from './components/Pagination';


interface SearchPageProps {
  searchParams: {
    q?: string;
    page?: string;
  };
}

interface SearchResponse {
  page: number;
  total_pages: number;
  total_results: number;
  results: {
    id: number;
    title: string;
    release_date: string;
    overview: string;
    poster_url: string | null;
    vote_average: number;
  }[];
}



export default async function Home({ searchParams }: SearchPageProps) {
  const params = await searchParams;

  const query = params.q?.trim() ?? '';
  const page = Number(params.page ?? 1);

  let data: SearchResponse | null = null;
  let error: string | null = null;

  if (query.length >= 2) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/movies/search?q=${encodeURIComponent(
          query
        )}&page=${page}`,
        { cache: 'no-store' }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Failed to fetch movies');
      }

      data = await res.json();
    } catch (err) {
      error =
        err instanceof Error
          ? err.message
          : 'Failed to fetch movies';
    }
  }


  return (
    <main>
      <h1>TMDB Movie Explorer</h1>
      <SearchInput />

      <p>Search query: {query || '—'}</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!error && query.length >= 2 && data?.results.length === 0 && (
        <p>No movies found.</p>
      )}

      {!error && data && data.results.length > 0 && (
        <ul>
          {data.results.map((movie) => (
            <li key={movie.id}>
              <strong>{movie.title}</strong> ({movie.release_date})
            </li>
          ))}
        </ul>
      )}

      {data && data.total_pages > 1 && (
        <Pagination
          page={data.page}
          totalPages={data.total_pages}
        />
      )}

      {query.length < 2 && <p>Type at least 2 characters to search.</p>}
    </main>
  );
}
