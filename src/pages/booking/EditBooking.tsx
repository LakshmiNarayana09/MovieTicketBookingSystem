import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import SeatLayout from "../../components/SeatLayout";

import {
  getBookingById,
  updateBooking,
} from "../../apis/bookingApi";

import {
  getShowById,
  updateShow,
} from "../../apis/showApi";

import { getMovieById } from "../../apis/movieApi";
import { getTheatreById } from "../../apis/theatreApi";

import type { Booking } from "../../types/Booking";
import type { Show } from "../../types/Show";
import type { Movie } from "../../types/Movie";
import type { Theatre } from "../../types/Theatre";

function EditBooking() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [booking, setBooking] =
    useState<Booking | null>(null);

  const [show, setShow] =
    useState<Show | null>(null);

  const [movie, setMovie] =
    useState<Movie | null>(null);

  const [theatre, setTheatre] =
    useState<Theatre | null>(null);

  const [customerName, setCustomerName] =
    useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [selectedSeats, setSelectedSeats] =
    useState<string[]>([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        setError("Booking ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const bookingData =
          await getBookingById(id);

        const [
          showData,
          movieData,
          theatreData,
        ] = await Promise.all([
          getShowById(bookingData.showId),
          getMovieById(bookingData.movieId),
          getTheatreById(bookingData.theatreId),
        ]);

        setBooking(bookingData);
        setShow(showData);
        setMovie(movieData);
        setTheatre(theatreData);

        setCustomerName(
          bookingData.customerName
        );

        setEmail(bookingData.email);

        setPhone(bookingData.phone);

        setSelectedSeats(
          bookingData.seats
        );
      } catch (error) {
        setError(
          "Failed to load booking details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleSeatSelect = (seat: string) => {
    setSelectedSeats((previousSeats) => {
      if (previousSeats.includes(seat)) {
        return previousSeats.filter(
          (item) => item !== seat
        );
      }

      return [...previousSeats, seat];
    });
  };

  const totalAmount =
    selectedSeats.length *
    (show?.ticketPrice ?? 0);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!booking || !show) {
      return;
    }

    if (booking.status === "Cancelled") {
      setError(
        "Cancelled bookings cannot be edited."
      );
      return;
    }

    if (selectedSeats.length === 0) {
      setError(
        "Please select at least one seat."
      );
      return;
    }

    if (!customerName.trim()) {
      setError("Please enter customer name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter email.");
      return;
    }

    if (!phone.trim()) {
      setError("Please enter phone number.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const oldSeats = booking.seats;

      const bookedSeatsWithoutOld = (
        show.bookedSeats ?? []
      ).filter(
        (seat) => !oldSeats.includes(seat)
      );

      const unavailableSeats =
        selectedSeats.filter((seat) =>
          bookedSeatsWithoutOld.includes(seat)
        );

      if (unavailableSeats.length > 0) {
        setError(
          `These seats are already booked: ${unavailableSeats.join(
            ", "
          )}`
        );

        setSubmitting(false);
        return;
      }

      const updatedBookedSeats = [
        ...bookedSeatsWithoutOld,
        ...selectedSeats,
      ];

      const updatedAvailableSeats =
        show.availableSeats +
        oldSeats.length -
        selectedSeats.length;

      await updateShow(show.id, {
        movieId: show.movieId,
        theatreId: show.theatreId,
        screen: show.screen,
        date: show.date,
        showTime: show.showTime,
        ticketPrice: show.ticketPrice,
        availableSeats:
          updatedAvailableSeats,
        bookedSeats:
          updatedBookedSeats,
      });

      const updatedBooking = {
        customerName:
          customerName.trim(),

        email: email.trim(),

        phone: phone.trim(),

        showId: booking.showId,
        movieId: booking.movieId,
        theatreId: booking.theatreId,

        date: booking.date,
        showTime: booking.showTime,

        seats: selectedSeats,

        numberOfTickets:
          selectedSeats.length,

        totalAmount,

        status: booking.status,
      };

      await updateBooking(
        booking.id,
        updatedBooking
      );

      navigate(
        `/bookings/${booking.id}`
      );
    } catch (error) {
      setError(
        "Failed to update booking."
      );
    } finally {
      setSubmitting(false);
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
        <p className="text-red-600">
          {error}
        </p>
      </div>
    );
  }

  if (!booking || !show || !movie || !theatre) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Booking not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <div className="mx-auto max-w-7xl">

        <button
          type="button"
          onClick={() =>
            navigate(
              `/bookings/${booking.id}`
            )
          }
          className="mb-5 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Booking
        </button>

        <div className="mb-6">

          <h1 className="text-3xl font-bold text-slate-900">
            Edit Booking
          </h1>

          <p className="mt-1 text-slate-500">
            Update customer information and seats.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            <div className="lg:col-span-2">

              <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

                <div className="flex gap-4">

                  <img
                    src={movie.posterUrl}
                    alt={movie.name}
                    className="h-36 w-24 rounded-lg object-cover"
                  />

                  <div>

                    <h2 className="text-xl font-bold text-slate-900">
                      {movie.name}
                    </h2>

                    <p className="mt-2 text-slate-600">
                      {theatre.name}
                    </p>

                    <p className="mt-1 text-slate-600">
                      Screen: {show.screen}
                    </p>

                    <p className="mt-1 text-slate-600">
                      {show.date} • {show.showTime}
                    </p>

                    <p className="mt-1 font-medium text-slate-800">
                      ₹{show.ticketPrice} / ticket
                    </p>

                  </div>

                </div>

              </div>

              <div className="rounded-xl bg-white p-5 shadow-sm">

                <h2 className="mb-1 text-xl font-bold text-slate-900">
                  Select Seats
                </h2>

                <p className="mb-5 text-sm text-slate-500">
                  Your current seats are already selected.
                </p>

                <SeatLayout
                  bookedSeats={(
                    show.bookedSeats ?? []
                  ).filter(
                    (seat) =>
                      !booking.seats.includes(
                        seat
                      )
                  )}
                  selectedSeats={selectedSeats}
                  onSeatSelect={
                    handleSeatSelect
                  }
                />

              </div>

            </div>

            <div>

              <div className="rounded-xl bg-white p-5 shadow-sm">

                <h2 className="mb-5 text-xl font-bold text-slate-900">
                  Customer Details
                </h2>

                <div className="mb-4">

                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Customer Name
                  </label>

                  <input
                    type="text"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  />

                </div>

                <div className="mb-4">

                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  />

                </div>

                <div className="mb-5">

                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Phone
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  />

                </div>

                <div className="border-t border-slate-200 pt-5">

                  <h3 className="mb-4 font-bold text-slate-900">
                    Updated Summary
                  </h3>

                  <div className="space-y-3 text-sm">

                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">
                        Seats
                      </span>

                      <span className="text-right font-medium text-slate-800">
                        {selectedSeats.join(", ")}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        Tickets
                      </span>

                      <span className="font-medium text-slate-800">
                        {selectedSeats.length}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        Ticket Price
                      </span>

                      <span className="font-medium text-slate-800">
                        ₹{show.ticketPrice}
                      </span>
                    </div>

                  </div>

                  <div className="mt-5 border-t border-slate-200 pt-4">

                    <div className="flex justify-between">

                      <span className="text-lg font-bold text-slate-900">
                        Total
                      </span>

                      <span className="text-xl font-bold text-blue-600">
                        ₹{totalAmount}
                      </span>

                    </div>

                  </div>

                  {error && (
                    <p className="mt-4 text-sm text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={
                      submitting ||
                      selectedSeats.length === 0
                    }
                    className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {submitting
                      ? "Updating..."
                      : "Update Booking"}
                  </button>

                </div>

              </div>

            </div>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditBooking;