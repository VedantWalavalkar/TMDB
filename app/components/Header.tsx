import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight"
        >
          🎬 TMDB Explorer
        </Link>
        <span className="text-sm text-gray-500">
          Powered by TMDB
        </span>
      </div>
    </header>
  );
}
