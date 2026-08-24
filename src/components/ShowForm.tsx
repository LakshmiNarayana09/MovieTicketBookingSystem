import { useEffect, useState } from "react";

import type { Movie } from "../types/Movie";
import type { Theatre } from "../types/Theatre";
import type { Show } from "../types/Show";

import { getMovies } from "../apis/movieApi";
import { getTheatres } from "../apis/theatreApi";

interface ShowFormProps {
  initialData?: Partial<Show>;
  onSubmit: (show: Omit<Show, "id">) => Promise<void>;
  submitText?: string;
}

interface FormErrors {
  movieId?: string;
  theatreId?: string;
  screen?: string;
  date?: string;
  showTime?: string;
  ticketPrice?: string;
  availableSeats?: string;
}

function ShowForm({
  initialData,
  onSubmit,
  submitText = "Add Show",
}: ShowFormProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [theatres, setTheatres] = useState<Theatre[]>([]);

  const [loadingData, setLoadingData] = useState(true);

  const [formData, setFormData] = useState({
    movieId: initialData?.movieId ?? "",
    theatreId: initialData?.theatreId ?? "",
    screen: initialData?.screen ?? "",
    date: initialData?.date ?? "",
    showTime: initialData?.showTime ?? "",
    ticketPrice:
      initialData?.ticketPrice?.toString() ?? "",
    availableSeats:
      initialData?.availableSeats?.toString() ?? "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchFormData = async () => {
      try {
        setLoadingData(true);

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
      } finally {
        setLoadingData(false);
      }
    };

    fetchFormData();
  }, []);

  
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.movieId) {
      newErrors.movieId = "Please select a movie.";
    }

    if (!formData.theatreId) {
      newErrors.theatreId =
        "Please select a theatre.";
    }

    if (!formData.screen.trim()) {
      newErrors.screen = "Screen is required.";
    }

    if (!formData.date) {
      newErrors.date = "Date is required.";
    }

    if (!formData.showTime) {
      newErrors.showTime =
        "Show time is required.";
    }

    if (!formData.ticketPrice) {
      newErrors.ticketPrice =
        "Ticket price is required.";
    } else if (Number(formData.ticketPrice) <= 0) {
      newErrors.ticketPrice =
        "Ticket price must be greater than 0.";
    }

    if (!formData.availableSeats) {
      newErrors.availableSeats =
        "Available seats are required.";
    } else if (Number(formData.availableSeats) <= 0) {
      newErrors.availableSeats =
        "Available seats must be greater than 0.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setSubmitting(true);

      const show: Omit<Show, "id"> = {
        movieId: formData.movieId,
        theatreId: formData.theatreId,
        screen: formData.screen.trim(),
        date: formData.date,
        showTime: formData.showTime,
        ticketPrice: Number(formData.ticketPrice),
        availableSeats: Number(formData.availableSeats),
        bookedSeats: initialData?.bookedSeats ?? [],
      };

      await onSubmit(show);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingData) {
    return (
      <div className="rounded-xl bg-white p-6 text-center shadow-sm">
        <p className="text-slate-600">
          Loading movies and theatres...
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Movie
        </label>

        <select
          name="movieId"
          value={formData.movieId}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        >
          <option value="">
            Select Movie
          </option>

          {movies.map((movie) => (
            <option
              key={movie.id}
              value={movie.id}
            >
              {movie.name}
            </option>
          ))}
        </select>

        {errors.movieId && (
          <p className="mt-1 text-sm text-red-600">
            {errors.movieId}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Theatre
        </label>

        <select
          name="theatreId"
          value={formData.theatreId}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        >
          <option value="">
            Select Theatre
          </option>

          {theatres.map((theatre) => (
            <option
              key={theatre.id}
              value={theatre.id}
            >
              {theatre.name} - {theatre.location}
            </option>
          ))}
        </select>

        {errors.theatreId && (
          <p className="mt-1 text-sm text-red-600">
            {errors.theatreId}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Screen
        </label>

        <input
          type="text"
          name="screen"
          value={formData.screen}
          onChange={handleChange}
          placeholder="Example: Screen 1"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />

        {errors.screen && (
          <p className="mt-1 text-sm text-red-600">
            {errors.screen}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.date && (
            <p className="mt-1 text-sm text-red-600">
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Show Time
          </label>

          <input
            type="time"
            name="showTime"
            value={formData.showTime}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.showTime && (
            <p className="mt-1 text-sm text-red-600">
              {errors.showTime}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Ticket Price
          </label>

          <input
            type="number"
            name="ticketPrice"
            value={formData.ticketPrice}
            onChange={handleChange}
            min="1"
            placeholder="Enter ticket price"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.ticketPrice && (
            <p className="mt-1 text-sm text-red-600">
              {errors.ticketPrice}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Available Seats
          </label>

          <input
            type="number"
            name="availableSeats"
            value={formData.availableSeats}
            onChange={handleChange}
            min="1"
            placeholder="Enter available seats"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.availableSeats && (
            <p className="mt-1 text-sm text-red-600">
              {errors.availableSeats}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting
          ? "Saving..."
          : submitText}
      </button>
    </form>
  );
}

export default ShowForm;