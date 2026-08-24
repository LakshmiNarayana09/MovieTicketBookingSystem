

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import useBookings from "../../hooks/useBookings";

import { getMovies } from "../../apis/movieApi";
import { getTheatres } from "../../apis/theatreApi";

import type { Movie } from "../../types/Movie";
import type { Theatre } from "../../types/Theatre";
import type { Booking } from "../../types/Booking";

import ConfirmModal from "../../components/ConfirmModel";

function Bookings() {
  const navigate = useNavigate();

  const {
    bookings,
    loading,
    error,
    removeBooking,
  } = useBookings();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [theatres, setTheatres] = useState<Theatre[]>([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [deleteId, setDeleteId] =
    useState<string | null>(null);

  const [deleteBookingName, setDeleteBookingName] =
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
      movies.find(
        (movie) => movie.id === movieId
      )?.name ?? "Unknown Movie"
    );
  };

  const getTheatreName = (theatreId: string) => {
    return (
      theatres.find(
        (theatre) =>
          theatre.id === theatreId
      )?.name ?? "Unknown Theatre"
    );
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const movieName = getMovieName(
        booking.movieId
      ).toLowerCase();

      const theatreName = getTheatreName(
        booking.theatreId
      ).toLowerCase();

      const customerName =
        booking.customerName.toLowerCase();

      const searchValue =
        search.toLowerCase();

      const searchMatch =
        movieName.includes(searchValue) ||
        theatreName.includes(searchValue) ||
        customerName.includes(searchValue);

      const statusMatch =
        status === "All" ||
        booking.status === status;

      return searchMatch && statusMatch;
    });
  }, [
    bookings,
    movies,
    theatres,
    search,
    status,
  ]);

  const handleDelete = (booking: Booking) => {
    setDeleteId(booking.id);
    setDeleteBookingName(
      booking.customerName
    );
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      return;
    }

    try {
      setDeleting(true);

      await removeBooking(deleteId);

      setDeleteId(null);
      setDeleteBookingName("");
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteId(null);
    setDeleteBookingName("");
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading bookings...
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

        <div className="mb-6">

          <h1 className="text-3xl font-bold text-slate-900">
            Bookings
          </h1>

          <p className="mt-1 text-slate-500">
            Manage all movie bookings.
          </p>

        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div className="md:col-span-2">

              <label className="mb-1 block text-sm font-medium text-slate-700">
                Search
              </label>

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search customer, movie or theatre..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              />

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
                <option value="All">
                  All
                </option>

                <option value="Confirmed">
                  Confirmed
                </option>

                <option value="Cancelled">
                  Cancelled
                </option>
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
            Showing{" "}
            {filteredBookings.length} of{" "}
            {bookings.length} bookings
          </p>

        </div>

        {filteredBookings.length === 0 ? (

          <div className="rounded-xl bg-white p-10 text-center shadow-sm">

            <h2 className="text-lg font-semibold text-slate-800">
              No bookings found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              There are no bookings matching your search.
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

            <table className="min-w-[1100px] w-full">

              <thead className="border-b border-slate-200 bg-slate-50">

                <tr>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Booking ID
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Customer
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Movie
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Theatre
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Date
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Time
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Seats
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Tickets
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Amount
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Status
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-slate-700">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredBookings.map(
                  (booking) => (

                    <tr
                      key={booking.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >

                      <td className="px-5 py-4 font-medium text-slate-800">
                        #{booking.id}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {booking.customerName}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {getMovieName(
                          booking.movieId
                        )}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {getTheatreName(
                          booking.theatreId
                        )}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {booking.date}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {booking.showTime}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {booking.seats.join(", ")}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {booking.numberOfTickets}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-800">
                        ₹{booking.totalAmount}
                      </td>

                      <td className="px-5 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            booking.status ===
                            "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {booking.status}
                        </span>

                      </td>

                      <td className="px-5 py-4">

                        <div className="flex gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                `/bookings/${booking.id}`
                              )
                            }
                            className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                          >
                            View
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                `/bookings/${booking.id}/edit`
                              )
                            }
                            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(booking)
                            }
                            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>
        )}

        {deleteId && (
          <ConfirmModal
            title="Delete Booking"
            message={`Are you sure you want to delete the booking for "${deleteBookingName}"?`}
            confirmText={
              deleting
                ? "Deleting..."
                : "Delete Booking"
            }
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
          />
        )}

      </div>
    </div>
  );
}

export default Bookings;