import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import MovieCard from "../../components/MovieCard";
import ConfirmModal from "../../components/ConfirmModel";
import useMovies from "../../hooks/useMovies";

import type { Movie } from "../../types/Movie";

function Movies() {
  const navigate = useNavigate();

  const {
    movies,
    loading,
    error,
    removeMovie,
  } = useMovies();

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [language, setLanguage] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteMovieName, setDeleteMovieName] = useState("");
  const [deleting, setDeleting] = useState(false);

  const genres = [
    "All",
    ...new Set(movies.map((movie) => movie.genre)),
  ];

  const languages = [
    "All",
    ...new Set(movies.map((movie) => movie.language)),
  ];

  const filteredMovies = useMemo(() => {
    const result = movies
      .filter((movie) =>
        movie.name
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .filter((movie) =>
        genre === "All"
          ? true
          : movie.genre === genre
      )
      .filter((movie) =>
        language === "All"
          ? true
          : movie.language === language
      )
      .filter((movie) =>
        status === "All"
          ? true
          : movie.status === status
      );

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "releaseDate") {
      result.sort(
        (a, b) =>
          new Date(b.releaseDate).getTime() -
          new Date(a.releaseDate).getTime()
      );
    }

    return result;
  }, [
    movies,
    search,
    genre,
    language,
    status,
    sortBy,
  ]);

  const handleView = (movie: Movie) => {
    navigate(`/movies/${movie.id}`);
  };

  const handleEdit = (movie: Movie) => {
    navigate(`/movies/${movie.id}/edit`);
  };

  
  const handleDelete = (id: string) => {
    const movie = movies.find(
        (movie) => movie.id === id
    );

    if (!movie) {
        return;
    }

    setDeleteId(id);
    setDeleteMovieName(movie.name);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      return;
    }

    try {
      setDeleting(true);

      await removeMovie(deleteId);

      setDeleteId(null);
      setDeleteMovieName("");
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteId(null);
    setDeleteMovieName("");
  };

  const clearFilters = () => {
    setSearch("");
    setGenre("All");
    setLanguage("All");
    setStatus("All");
    setSortBy("default");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading movies...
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
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Movies
            </h1>

            <p className="mt-1 text-slate-500">
              Manage all movies
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/movies/add")}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            + Add Movie
          </button>
        </div>

        <div className="mb-8 rounded-xl bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">

            <div className="lg:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Search Movie
              </label>

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search by movie name..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Genre
              </label>

              <select
                value={genre}
                onChange={(event) =>
                  setGenre(event.target.value)
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                {genres.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Language
              </label>

              <select
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value)
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                {languages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Status
              </label>

              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value)
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="All">All</option>

                <option value="Now Showing">
                  Now Showing
                </option>

                <option value="Upcoming">
                  Upcoming
                </option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-slate-700">
                Sort By
              </label>

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="default">
                  Default
                </option>

                <option value="rating">
                  Rating
                </option>

                <option value="releaseDate">
                  Release Date
                </option>
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-slate-500">
            Showing {filteredMovies.length} of{" "}
            {movies.length} movies
          </p>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800">
              No movies found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMovies.map((movie) => (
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

        {deleteId && (
          <ConfirmModal
            title="Delete Movie"
            message={`Are you sure you want to delete "${deleteMovieName}"? This action cannot be undone.`}
            confirmText={
              deleting ? "Deleting..." : "Delete Movie"
            }
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
          />
        )}

      </div>
    </div>
  );
}

export default Movies;