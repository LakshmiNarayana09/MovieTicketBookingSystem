import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import SeatLayout from "../../components/SeatLayout";

import { getShowById, updateShow } from "../../apis/showApi";
import { getMovieById } from "../../apis/movieApi";
import { getTheatreById } from "../../apis/theatreApi";
import { createBooking } from "../../apis/bookingApi";

import type { Show } from "../../types/Show";
import type { Movie } from "../../types/Movie";
import type { Theatre } from "../../types/Theatre";

function BookTicket() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [show, setShow] = useState<Show | null>(null);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [theatre, setTheatre] =
    useState<Theatre | null>(null);

  const [selectedSeats, setSelectedSeats] =
    useState<string[]>([]);

  const [customerName, setCustomerName] =
    useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [submitting, setSubmitting] =
    useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        setError("Show ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const showData = await getShowById(id);

        const [movieData, theatreData] =
          await Promise.all([
            getMovieById(showData.movieId),
            getTheatreById(showData.theatreId),
          ]);

        setShow(showData);
        setMovie(movieData);
        setTheatre(theatreData);
      } catch (error) {
        setError("Failed to load show details.");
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

  const totalAmount = useMemo(() => {
    if (!show) {
      return 0;
    }

    return selectedSeats.length * show.ticketPrice;
  }, [selectedSeats, show]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
    ) => {
    event.preventDefault();

    if (!show || !movie || !theatre) {
        return;
    }

    if (selectedSeats.length === 0) {
        setError("Please select at least one seat.");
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

        const booking = {
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),

        showId: show.id,
        movieId: movie.id,
        theatreId: theatre.id,

        date: show.date,
        showTime: show.showTime,

        seats: selectedSeats,
        numberOfTickets: selectedSeats.length,
        totalAmount,

        status: "Confirmed" as const,
        };

        await createBooking(booking);

        const updatedBookedSeats = [
        ...(show.bookedSeats ?? []),
        ...selectedSeats,
        ];

        const updatedAvailableSeats =
        show.availableSeats -
        selectedSeats.length;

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

        navigate("/bookings");

    } catch (error) {
        setError("Failed to complete booking.");
    } finally {
        setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading booking details...
        </p>
      </div>
    );
  }

  if (error && !show) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!show || !movie || !theatre) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Show details not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/shows")}
            className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← Back to Shows
          </button>

          <h1 className="text-3xl font-bold text-slate-900">
            Book Tickets
          </h1>

          <p className="mt-1 text-slate-500">
            Select your seats and complete your booking.
          </p>
        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <div className="flex flex-col gap-4 sm:flex-row">

            <img
              src={movie.posterUrl}
              alt={movie.name}
              className="h-40 w-28 rounded-lg object-cover"
            />

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {movie.name}
              </h2>

              <p className="mt-2 text-slate-600">
                {theatre.name}
              </p>

              <p className="mt-1 text-slate-600">
                Screen: {show.screen}
              </p>

              <p className="mt-1 text-slate-600">
                Date: {show.date}
              </p>

              <p className="mt-1 text-slate-600">
                Time: {show.showTime}
              </p>

              <p className="mt-1 font-medium text-slate-800">
                Ticket Price: ₹{show.ticketPrice}
              </p>
            </div>

          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            <div className="lg:col-span-2">

              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Select Seats
                </h2>

                <p className="text-sm text-slate-500">
                  Select the seats you want to book.
                </p>
              </div>

              <SeatLayout
                bookedSeats={show.bookedSeats ?? []}
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
              />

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
                      setCustomerName(event.target.value)
                    }
                    required
                    placeholder="Enter your name"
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
                      setEmail(event.target.value)
                    }
                    required
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Phone
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) =>
                      setPhone(event.target.value)
                    }
                    required
                    placeholder="Enter phone number"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="border-t border-slate-200 pt-5">

                  <h3 className="mb-4 font-bold text-slate-900">
                    Booking Summary
                  </h3>

                  <div className="space-y-3 text-sm">

                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        Seats
                      </span>

                      <span className="font-medium text-slate-800">
                        {selectedSeats.length > 0
                          ? selectedSeats.join(", ")
                          : "No seats selected"}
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
                        Price
                      </span>

                      <span className="font-medium text-slate-800">
                        ₹{show.ticketPrice}
                      </span>
                    </div>

                  </div>

                  <div className="mt-5 border-t border-slate-200 pt-4">

                    <div className="flex items-center justify-between">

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
                      ? "Confirming..."
                      : "Confirm Booking"}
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

export default BookTicket;