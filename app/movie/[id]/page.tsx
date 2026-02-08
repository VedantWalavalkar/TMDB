import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface MoviePageProps {
  params: {
    id: string;
  };
}

interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  runtime: number;
  rating: number;
  genres: string[];
  poster_url: string | null;
  backdrop_url: string | null;
  cast: {
    id: number;
    name: string;
    character: string;
    profile_url: string | null;
  }[];
  trailers: string[];
}

async function fetchMovie(id: string): Promise<MovieDetails> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/movies/${id}`,
    { cache: 'no-store' }
  );

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Failed to fetch movie');
  }

  return res.json();
}

export async function generateMetadata(
  { params }: MoviePageProps
): Promise<Metadata> {
  const parameters = await params;
  const movie = await fetchMovie(parameters.id);

  return {
    title: movie.title,
    description: movie.overview,
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const parameters = await params;
  const movie = await fetchMovie(parameters.id);

  if (Number.isNaN(movie.id) || movie.id <= 0) {
    // Abort this request and mark it as a 404
    notFound();
  }

  return (
    <main>
      <h1>{movie.title}</h1>

      <p>
        ⭐ {movie.rating} | ⏱ {movie.runtime} min | 📅{' '}
        {movie.release_date}
      </p>

      <p>{movie.overview}</p>

      <h3>Genres</h3>
      <ul>
        {movie.genres.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>

      <h3>Top Cast</h3>
      <ul>
        {movie.cast.map((c) => (
          <li key={c.id}>
            {c.name} as {c.character}
          </li>
        ))}
      </ul>

      {movie.trailers.length > 0 && (
        <>
          <h3>Trailers</h3>
          <ul>
            {movie.trailers.map((key) => (
              <li key={key}>
                <a
                  href={`https://www.youtube.com/watch?v=${key}`}
                  target="_blank"
                >
                  Watch Trailer
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
