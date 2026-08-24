export type MovieStatus = "Now Showing" | "Upcoming";

export interface Movie {
  id: string;
  name: string;
  posterUrl: string;
  genre: string;
  language: string;
  duration: string;
  releaseDate: string;
  rating: number;
  status: MovieStatus;
  description: string;
}