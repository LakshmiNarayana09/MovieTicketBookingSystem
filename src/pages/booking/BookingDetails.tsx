import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getBookingById, updateBooking } from "../../apis/bookingApi";
import { getMovieById } from "../../apis/movieApi";
import { getTheatreById } from "../../apis/theatreApi";
import { getShowById, updateShow } from "../../apis/showApi";

import type { Booking } from "../../types/Booking";
import type { Movie } from "../../types/Movie";
import type { Theatre } from "../../types/Theatre";
import type { Show } from "../../types/Show";

function BookingDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [theatre, setTheatre] = useState<Theatre | null>(null);
  const [show, setShow] = useState<Show | null>(null);

  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookingDetails = async () => {
      if (!id) {
        setError("Booking ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const bookingData = await getBookingById(id);

        const [
          movieData,
          theatreData,
          showData,
        ] = await Promise.all([
          getMovieById(bookingData.movieId),
          getTheatreById(bookingData.theatreId),
          getShowById(bookingData.showId),
        ]);

        setBooking(bookingData);
        setMovie(movieData);
        setTheatre(theatreData);
        setShow(showData);
      } catch (error) {
        setError("Failed to load booking details.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [id]);

  const handleCancelBooking = async () => {
    if (!booking || !show) {
      return;
    }

    if (booking.status === "Cancelled") {
      return;
    }

    try {
      setCancelling(true);
      setError("");

      const updatedBookedSeats = (
        show.bookedSeats ?? []
      ).filter(
        (seat) => !booking.seats.includes(seat)
      );

      const updatedAvailableSeats =
        show.availableSeats +
        booking.numberOfTickets;

      await updateShow(show.id, {
        movieId: show.movieId,
        theatreId: show.theatreId,
        screen: show.screen,
        date: show.date,
        showTime: show.showTime,
        ticketPrice: show.ticketPrice,
        availableSeats: updatedAvailableSeats,
        bookedSeats: updatedBookedSeats,
      });

      const updatedBooking = {
        customerName: booking.customerName,
        email: booking.email,
        phone: booking.phone,

        showId: booking.showId,
        movieId: booking.movieId,
        theatreId: booking.theatreId,

        date: booking.date,
        showTime: booking.showTime,

        seats: booking.seats,
        numberOfTickets: booking.numberOfTickets,
        totalAmount: booking.totalAmount,

        status: "Cancelled" as const,
      };

      const result = await updateBooking(
        booking.id,
        updatedBooking
      );

      setBooking(result);
      setShow({
        ...show,
        availableSeats: updatedAvailableSeats,
        bookedSeats: updatedBookedSeats,
      });

    } catch (error) {
      setError("Failed to cancel booking.");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading booking...
        </p>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!booking || !movie || !theatre || !show) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Booking not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-4xl">

        <button
          type="button"
          onClick={() => navigate("/bookings")}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Bookings
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Booking Details
          </h1>

          <p className="mt-1 text-slate-500">
            Booking #{booking.id}
          </p>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">

          <div className="flex flex-col gap-5 border-b border-slate-200 p-6 sm:flex-row">

            <img
              src={movie.posterUrl}
              alt={movie.name}
              className="h-48 w-32 rounded-lg object-cover"
            />

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {movie.name}
              </h2>

              <p className="mt-2 text-slate-600">
                {movie.genre} • {movie.language}
              </p>

              <p className="mt-2 text-slate-600">
                {theatre.name}
              </p>

              <p className="mt-1 text-slate-600">
                Screen: {show.screen}
              </p>

              <p className="mt-1 text-slate-600">
                {booking.date} • {booking.showTime}
              </p>

              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                  booking.status === "Confirmed"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {booking.status}
              </span>
            </div>

          </div>

          <div className="grid grid-cols-1 gap-6 border-b border-slate-200 p-6 sm:grid-cols-3">

            <div>
              <p className="text-sm text-slate-500">
                Customer Name
              </p>

              <p className="mt-1 font-medium text-slate-800">
                {booking.customerName}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Email
              </p>

              <p className="mt-1 font-medium text-slate-800">
                {booking.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Phone
              </p>

              <p className="mt-1 font-medium text-slate-800">
                {booking.phone}
              </p>
            </div>

          </div>

          <div className="p-6">

            <h3 className="mb-5 text-xl font-bold text-slate-900">
              Booking Information
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <p className="text-sm text-slate-500">
                  Seats
                </p>

                <p className="mt-1 font-medium text-slate-800">
                  {booking.seats.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Number of Tickets
                </p>

                <p className="mt-1 font-medium text-slate-800">
                  {booking.numberOfTickets}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Ticket Price
                </p>

                <p className="mt-1 font-medium text-slate-800">
                  ₹{show.ticketPrice}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Total Amount
                </p>

                <p className="mt-1 text-xl font-bold text-blue-600">
                  ₹{booking.totalAmount}
                </p>
              </div>

            </div>

            {error && (
              <p className="mt-5 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">

              {booking.status === "Confirmed" && (
                <button
                  type="button"
                  onClick={handleCancelBooking}
                  disabled={cancelling}
                  className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {cancelling
                    ? "Cancelling..."
                    : "Cancel Booking"}
                </button>
              )}

              <button
                type="button"
                onClick={() => navigate("/bookings")}
                className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
              >
                Back to Bookings
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default BookingDetails;