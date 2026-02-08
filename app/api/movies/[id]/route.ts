import { tmdbFetch } from '@/app/lib/tmdb/client';
import { mapMovieDetails } from '@/app/lib/tmdb/mapper';
import { TMDBMovieDetails } from '@/app/types/tmdb';
import { NextResponse } from 'next/server';

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const parameters = await params;
    const movieId = await Number(parameters.id);

    if (Number.isNaN(movieId) || movieId <= 0) {
        return NextResponse.json(
            { message: 'Invalid movie ID' },
            { status: 404 }
        );
    }

    try {
        const configRes = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/config`
        );

        if (!configRes.ok) {
            throw new Error('Failed to load image configuration');
        }

        const config = await configRes.json();

        const data = await tmdbFetch<TMDBMovieDetails>(
            `/movie/${movieId}`,
            {
                params: {
                    append_to_response: 'videos,credits',
                },
                revalidate: 60,
            }
        );

        const normalized = mapMovieDetails(
            data,
            config.posterBaseUrl,
            config.backdropBaseUrl
        );

        return NextResponse.json(normalized);
    } catch (error) {
        if (
            error instanceof Error &&
            error.message.includes('rate limit')
        ) {
            return NextResponse.json(
                { message: 'Too many requests. Please try again later.' },
                { status: 429 }
            );
        }

        return NextResponse.json(
            { message: 'Failed to load movie details' },
            { status: 500 }
        );
    }
}
