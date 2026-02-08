export interface MovieSummary {
  id: number;
  title: string;
  release_date: string;
  overview: string;
  poster_url: string | null;
  vote_average: number;
}