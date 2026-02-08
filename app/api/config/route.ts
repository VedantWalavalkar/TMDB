import { NextResponse } from 'next/server';
import { tmdbFetch } from '@/app/lib/tmdb/client';

interface TMDBConfigResponse {
  images: {
    secure_base_url: string;
    poster_sizes: string[];
    backdrop_sizes: string[];
  };
}

export async function GET() {
  try {
    const data = await tmdbFetch<TMDBConfigResponse>(
      '/configuration',
      {
        revalidate: 60 * 60 * 24, // 24 hours
      }
    );

    const baseUrl = data.images.secure_base_url;
    const posterSize = data.images.poster_sizes.includes('w342')
      ? 'w342'
      : data.images.poster_sizes[0];

    const backdropSize = data.images.backdrop_sizes.includes('w780')
      ? 'w780'
      : data.images.backdrop_sizes[0];

    return NextResponse.json({
      posterBaseUrl: `${baseUrl}${posterSize}`,
      backdropBaseUrl: `${baseUrl}${backdropSize}`,
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to load configuration' },
      { status: 500 }
    );
  }
}
