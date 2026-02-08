import { NextResponse } from 'next/server';
import { tmdbFetch } from '@/app/lib/tmdb/client';
import { validateSearchParams } from '@/app/lib/validators';
import { mapSearchResults } from '@/app/lib/tmdb/mapper';
import { TMDBMovieSearchResult } from '@/app/types/tmdb';

interface TMDBSearchResponse {
  page: number;
  total_pages: number;
  total_results: number;
  results: TMDBMovieSearchResult[];
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const { query, page } = validateSearchParams(
      searchParams.get('q'),
      searchParams.get('page')
    );

    const configRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/config`
    );

    if (!configRes.ok) {
      throw new Error('Failed to load image configuration');
    }

    const config = await configRes.json();

    const data = await tmdbFetch<TMDBSearchResponse>(
      '/search/movie',
      {
        params: {
          query,
          page,
          include_adult: false,
          language: 'en-US',
        },
        revalidate: 60,
      }
    );

    const normalized = mapSearchResults(
      data,
      config.posterBaseUrl
    );

    return NextResponse.json(normalized);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Search failed';

    // Validation error → 400
    if (message.includes('at least 2 characters') || message.includes('Page')) {
      return NextResponse.json(
        { message },
        { status: 400 }
      );
    }

    // Rate limit → 429
    if (message.includes('rate limit')) {
      return NextResponse.json(
        { message: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Everything else → 500
    return NextResponse.json(
      { message: 'Search failed' },
      { status: 500 }
    );
  }
}