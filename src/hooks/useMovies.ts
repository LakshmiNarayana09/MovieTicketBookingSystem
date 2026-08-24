import { useEffect, useState } from "react";

import {
  getMovies,
  deleteMovie,
} from "../apis/movieApi";

import type { Movie } from "../types/Movie";

function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMovies();

      setMovies(data);
    } catch (error) {
      setError("Failed to load movies.");
    } finally {
      setLoading(false);
    }
  };

  const removeMovie = async (id: string) => {
    try {
      await deleteMovie(id);

      setMovies((prevMovies) =>
        prevMovies.filter((movie) => movie.id !== id)
      );
    } catch (error) {
      setError("Failed to delete movie.");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return {
    movies,
    loading,
    error,
    refetch: fetchMovies,
    removeMovie,
  };
}

export default useMovies;