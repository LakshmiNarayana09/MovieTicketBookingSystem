
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import useShows from "../../hooks/useShows";
import { useEffect } from "react";

import { getMovies } from "../../apis/movieApi";
import { getTheatres } from "../../apis/theatreApi";

import ConfirmModal from "../../components/ConfirmModel";

import type { Movie } from "../../types/Movie";
import type { Theatre } from "../../types/Theatre";
import type { Show } from "../../types/Show";
import MovieCard from "../../components/MovieCard";

function Shows() {
  const navigate = useNavigate();

  const {
    shows,
    loading,
    error,
    removeShow,
  } = useShows();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [theatres, setTheatres] = useState<Theatre[]>([]);

  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [showTime, setShowTime] = useState("All");

  const [deleteId, setDeleteId] = useState<string | null>(
    null
  );

  const [deleteShowName, setDeleteShowName] =
    useState("");

  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesData, theatresData] =
          await Promise.all([
            getMovies(),
            getTheatres(),
          ]);

        setMovies(moviesData);
        setTheatres(theatresData);
      } catch (error) {
        console.error(
          "Failed to load movies and theatres",
          error
        );
      }
    };

    fetchData();
  }, []);

  const getMovieName = (movieId: string) => {
    return (
      movies.find((movie) => movie.id === movieId)
        ?.name ?? "Unknown Movie"
    );
  };

  const getTheatreName = (theatreId: string) => {
    return (
      theatres.find(
        (theatre) => theatre.id === theatreId
      )?.name ?? "Unknown Theatre"
    );
  };

  const showTimes = [
    "All",
    ...new Set(
      shows.map((show) => show.showTime)
    ),
  ];

  const filteredShows = useMemo(() => {
    return shows.filter((show) => {
      const movieName = getMovieName(
        show.movieId
      ).toLowerCase();

      const theatreName = getTheatreName(
        show.theatreId
      ).toLowerCase();

      const searchMatch =
        movieName.includes(search.toLowerCase()) ||
        theatreName.includes(search.toLowerCase());

      const dateMatch =
        !date || show.date === date;

      const timeMatch =
        showTime === "All" ||
        show.showTime === showTime;

      return (
        searchMatch &&
        dateMatch &&
        timeMatch
      );
    });
  }, [
    shows,
    movies,
    theatres,
    search,
    date,
    showTime,
  ]);

  const handleEdit = (show: Show) => {
    navigate(`/shows/${show.id}/edit`);
  };

  const handleDelete = (id: string) => {
    const show = shows.find(
      (show) => show.id === id
    );

    if (!show) {
      return;
    }

    setDeleteId(id);

    setDeleteShowName(
      `${getMovieName(show.movieId)} - ${getTheatreName(
        show.theatreId
      )}`
    );
  };

  const handleView = (movie: Movie) => {
    navigate(`/movies/${movie.id}`);
  };

  const handleEdit1 = (movie: Movie) => {
    navigate(`/movies/${movie.id}/edit`);
  };

  const handleDelete1 = (id: string) => {
    console.log("Delete movie:", id);
  };


  const handleConfirmDelete = async () => {
    if (!deleteId) {
      return;
    }

    try {
      setDeleting(true);

      await removeShow(deleteId);

      setDeleteId(null);
      setDeleteShowName("");
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteId(null);
    setDeleteShowName("");
  };

  const clearFilters = () => {
    setSearch("");
    setDate("");
    setShowTime("All");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading shows...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center justify-between h-[60px] mb-[20px]">
              <h1 className="text-3xl font-bold text-slate-900">
                Shows
              </h1>
              <button
                type="button"
                onClick={() => navigate("/shows/add")}
                className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
              >
                + Add Show
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {movies
                .filter((movie) => movie.status === "Now Showing")
                .map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onView={handleView}
                    onEdit={handleEdit1}
                    onDelete={handleDelete1}
                  />
                ))}
            </div>

            <p className="mt-1 text-slate-500 mt-[20px]">
              Manage movie shows
            </p>
          </div>

          

        </div>

        <div className="mb-8 rounded-xl bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Search
              </label>

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Movie or theatre..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(event.target.value)
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Show Time
              </label>

              <select
                value={showTime}
                onChange={(event) =>
                  setShowTime(event.target.value)
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              >
                {showTimes.map((time) => (
                  <option
                    key={time}
                    value={time}
                  >
                    {time}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="mt-4 flex justify-end">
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
            Showing {filteredShows.length} of{" "}
            {shows.length} shows
          </p>
        </div>

        {filteredShows.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">

            <h2 className="text-lg font-semibold text-slate-800">
              No shows found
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

          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">

            <table className="min-w-full">

              <thead className="border-b border-slate-200 bg-slate-50">

                <tr>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Movie
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Theatre
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Screen
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Date
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Time
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Price
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Seats
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredShows.map((show) => (

                  <tr
                    key={show.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >

                    <td className="px-5 py-4 font-medium text-slate-800">
                      {getMovieName(
                        show.movieId
                      )}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {getTheatreName(
                        show.theatreId
                      )}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {show.screen}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {show.date}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {show.showTime}
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-800">
                      ₹{show.ticketPrice}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {show.availableSeats}
                    </td>

                    <td className="px-5 py-4">

                      <div className="flex gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/shows/${show.id}/book`)
                          }
                          className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                        >
                          Book
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(show)
                          }
                          className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(show.id)
                          }
                          className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        {deleteId && (
          <ConfirmModal
            title="Delete Show"
            message={`Are you sure you want to delete "${deleteShowName}"? This action cannot be undone.`}
            confirmText={
              deleting
                ? "Deleting..."
                : "Delete Show"
            }
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
          />
        )}

      </div>
    </div>
  );
}

export default Shows;