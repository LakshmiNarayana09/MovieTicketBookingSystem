import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import MovieForm from "../../components/MovieForm";

import type { Movie } from "../../types/Movie";

import {
  getMovieById,
  updateMovie,
} from "../../apis/movieApi";

function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) {
        setError("Movie ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getMovieById(id);

        setMovie(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load movie.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const handleSubmit = async (
    updatedMovie: Omit<Movie, "id">
  ) => {
    if (!id) {
      return;
    }

    try {
      await updateMovie(id, updatedMovie);

      navigate(`/movies/${id}`);
    } catch (error) {
      console.error(error);
      setError("Failed to update movie.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-slate-600">
          Loading movie...
        </p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <p className="text-red-600">
          {error || "Movie not found."}
        </p>

        <button
          onClick={() => navigate("/movies")}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-3xl">

        <button
          onClick={() =>
            navigate(`/movies/${movie.id}`)
          }
          className="mb-6 text-sm font-medium text-blue-600"
        >
          ← Back to Movie
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Edit Movie
          </h1>

          <p className="mt-1 text-slate-500">
            Update movie information.
          </p>
        </div>

        <MovieForm
          initialData={movie}
          onSubmit={handleSubmit}
          submitText="Update Movie"
        />

      </div>
    </div>
  );
}

export default EditMovie;