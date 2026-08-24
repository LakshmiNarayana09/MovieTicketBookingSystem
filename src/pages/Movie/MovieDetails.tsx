import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type { Movie } from "../../types/Movie";
import { getMovieById } from "../../apis/movieApi";

function MovieDetails() {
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
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate("/movies")}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Movies
        </button>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3">

            <div className="md:col-span-1">
              <img
                src={movie.posterUrl}
                alt={movie.name}
                className="h-full min-h-[450px] w-full object-cover"
              />
            </div>

            <div className="p-6 md:col-span-2 md:p-8">

              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <h1 className="text-3xl font-bold text-slate-900">
                  {movie.name}
                </h1>

                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    movie.status === "Now Showing"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {movie.status}
                </span>
              </div>

              <div className="mb-6 flex items-center gap-2">
                <span className="text-xl">
                  ⭐
                </span>

                <span className="text-lg font-semibold">
                  {movie.rating}
                </span>

                <span className="text-slate-500">
                  / 10
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 border-y border-slate-200 py-6 sm:grid-cols-2">

                <div>
                  <p className="text-sm text-slate-500">
                    Genre
                  </p>

                  <p className="font-medium text-slate-800">
                    {movie.genre}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Language
                  </p>

                  <p className="font-medium text-slate-800">
                    {movie.language}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Duration
                  </p>

                  <p className="font-medium text-slate-800">
                    {movie.duration}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Release Date
                  </p>

                  <p className="font-medium text-slate-800">
                    {movie.releaseDate}
                  </p>
                </div>

              </div>

              <div className="mt-6">
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  Description
                </h2>

                <p className="leading-7 text-slate-600">
                  {movie.description}
                </p>
              </div>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() =>
                    navigate(`/movies/${movie.id}/edit`)
                  }
                  className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
                >
                  Edit Movie
                </button>

                <button
                  onClick={() => navigate("/movies")}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
                >
                  Back
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default MovieDetails;