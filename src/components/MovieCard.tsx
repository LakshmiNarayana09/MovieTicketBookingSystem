import type { Movie } from "../types/Movie";

interface MovieCardProps {
  movie: Movie;
  onView: (movie: Movie) => void;
  onEdit: (movie: Movie) => void;
  onDelete: (id: string) => void;
}

function MovieCard({
  movie,
  onView,
  onEdit,
  onDelete,
}: MovieCardProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md">
      <img
        src={movie.posterUrl}
        alt={movie.name}
        className="h-72 w-full object-cover"
      />

      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-800">
            {movie.name}
          </h2>

          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${
              movie.status === "Now Showing"
                ? "bg-green-100 text-green-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {movie.status}
          </span>
        </div>

        <div className="space-y-1 text-sm text-slate-600">
          <p>Genre: {movie.genre}</p>
          <p>Language: {movie.language}</p>
          <p>Duration: {movie.duration}</p>
          <p>Release Date: {movie.releaseDate}</p>
          <p>Rating: ⭐ {movie.rating}</p>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onView(movie)}
            className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium"
          >
            View
          </button>

          <button
            type="button"
            onClick={() => onEdit(movie)}
            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(movie.id)}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;