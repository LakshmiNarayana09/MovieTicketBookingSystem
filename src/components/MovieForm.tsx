import { useState } from "react";
import type { Movie, MovieStatus } from "../types/Movie";

interface MovieFormProps {
  initialData?: Partial<Movie>;
  onSubmit: (movie: Omit<Movie, "id">) => Promise<void>;
  submitText?: string;
}

interface FormErrors {
  name?: string;
  posterUrl?: string;
  genre?: string;
  language?: string;
  duration?: string;
  releaseDate?: string;
  rating?: string;
  status?: string;
  description?: string;
}

function MovieForm({
  initialData,
  onSubmit,
  submitText = "Add Movie",
}: MovieFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name ?? "",
    posterUrl: initialData?.posterUrl ?? "",
    genre: initialData?.genre ?? "",
    language: initialData?.language ?? "",
    duration: initialData?.duration ?? "",
    releaseDate: initialData?.releaseDate ?? "",
    rating: initialData?.rating?.toString() ?? "",
    status: initialData?.status ?? "Upcoming",
    description: initialData?.description ?? "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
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

    if (!formData.name.trim()) {
      newErrors.name = "Movie name is required.";
    }

    if (!formData.posterUrl.trim()) {
      newErrors.posterUrl = "Poster URL is required.";
    }

    if (!formData.genre) {
      newErrors.genre = "Genre is required.";
    }

    if (!formData.language) {
      newErrors.language = "Language is required.";
    }

    if (!formData.duration.trim()) {
      newErrors.duration = "Duration is required.";
    }

    if (!formData.releaseDate) {
      newErrors.releaseDate = "Release date is required.";
    }

    if (!formData.rating) {
      newErrors.rating = "Rating is required.";
    } else if (
      Number(formData.rating) < 0 ||
      Number(formData.rating) > 10
    ) {
      newErrors.rating = "Rating must be between 0 and 10.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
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

      const movie: Omit<Movie, "id"> = {
        name: formData.name.trim(),
        posterUrl: formData.posterUrl.trim(),
        genre: formData.genre,
        language: formData.language,
        duration: formData.duration.trim(),
        releaseDate: formData.releaseDate,
        rating: Number(formData.rating),
        status: formData.status as MovieStatus,
        description: formData.description.trim(),
      };

      await onSubmit(movie);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Movie Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter movie name"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Poster URL
        </label>

        <input
          type="url"
          name="posterUrl"
          value={formData.posterUrl}
          onChange={handleChange}
          placeholder="https://example.com/poster.jpg"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />

        {errors.posterUrl && (
          <p className="mt-1 text-sm text-red-600">
            {errors.posterUrl}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Genre
          </label>

          <select
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="">Select genre</option>
            <option value="Action">Action</option>
            <option value="Comedy">Comedy</option>
            <option value="Drama">Drama</option>
            <option value="Horror">Horror</option>
            <option value="Romance">Romance</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Thriller">Thriller</option>
          </select>

          {errors.genre && (
            <p className="mt-1 text-sm text-red-600">
              {errors.genre}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Language
          </label>

          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="">Select language</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Kannada">Kannada</option>
            <option value="Tamil">Tamil</option>
            <option value="Telugu">Telugu</option>
            <option value="Malayalam">Malayalam</option>
          </select>

          {errors.language && (
            <p className="mt-1 text-sm text-red-600">
              {errors.language}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Duration
          </label>

          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            placeholder="Example: 2h 30m"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.duration && (
            <p className="mt-1 text-sm text-red-600">
              {errors.duration}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Release Date
          </label>

          <input
            type="date"
            name="releaseDate"
            value={formData.releaseDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.releaseDate && (
            <p className="mt-1 text-sm text-red-600">
              {errors.releaseDate}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Rating
          </label>

          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="0"
            max="10"
            step="0.1"
            placeholder="0 - 10"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          {errors.rating && (
            <p className="mt-1 text-sm text-red-600">
              {errors.rating}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="Now Showing">
              Now Showing
            </option>

            <option value="Upcoming">
              Upcoming
            </option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={5}
          placeholder="Enter movie description"
          className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />

        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description}
          </p>
        )}
      </div>
      
      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Saving..." : submitText}
      </button>
    </form>
  );
}

export default MovieForm;