import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";


export const metadata = {
  title: 'TMDB Movie Explorer',
  description: 'Search and explore movies using TMDB',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
