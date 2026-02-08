'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();

    if (query.trim().length < 2) {
      router.push('/');
      return;
    }

    router.push(`/?q=${encodeURIComponent(query.trim())}&page=1`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3
               text-sm shadow-sm
               focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button type="submit"
        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition">Search</button>
    </form>
  );
}
