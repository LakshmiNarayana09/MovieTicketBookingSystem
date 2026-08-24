
import { useNavigate } from "react-router-dom";

import MovieCard from "../../components/MovieCard";
import useMovies from "../../hooks/useMovies";
import useBookings from "../../hooks/useBookings";

import type { Movie } from "../../types/Movie";

function Dashboard() {
  const navigate = useNavigate();

  const {
    movies,
    loading: moviesLoading,
    error: moviesError,
  } = useMovies();

  const {
    bookings,
    loading: bookingsLoading,
    error: bookingsError,
  } = useBookings();

  const loading = moviesLoading || bookingsLoading;
  const error = moviesError || bookingsError;

  const nowShowingCount = movies.filter(
    (movie) => movie.status === "Now Showing"
  ).length;

  const upcomingCount = movies.filter(
    (movie) => movie.status === "Upcoming"
  ).length;

  const handleView = (movie: Movie) => {
    navigate(`/movies/${movie.id}`);
  };

  const handleEdit = (movie: Movie) => {
    navigate(`/movies/${movie.id}/edit`);
  };

  const handleDelete = (id: string) => {
    console.log("Delete movie:", id);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Movie Dashboard
          </h1>

          <p className="mt-1 text-slate-500">
            Manage movies, shows and bookings
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Movies
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {movies.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Now Showing
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {nowShowingCount}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Upcoming Movies
            </p>

            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {upcomingCount}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Bookings
            </p>

            <h2 className="mt-2 text-3xl font-bold text-purple-600">
              {bookings.length}
            </h2>
          </div>

        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Movies
            </h2>

            <p className="text-sm text-slate-500">
              Manage your movies
            </p>
          </div>

          <button
            onClick={() => navigate("/movies/add")}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            + Add Movie
          </button>

        </div>

        {movies.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">

            <h3 className="text-lg font-semibold text-slate-800">
              No movies found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Start by adding your first movie.
            </p>

            <button
              onClick={() => navigate("/movies/add")}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Add Movie
            </button>

          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;