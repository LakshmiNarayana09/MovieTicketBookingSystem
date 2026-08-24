import { useNavigate } from "react-router-dom";

import MovieForm from "../../components/MovieForm";
import { createMovie } from "../../apis/movieApi";

import type { Movie } from "../../types/Movie";

function AddMovie() {
  const navigate = useNavigate();

  const handleSubmit = async (
    movie: Omit<Movie, "id">
  ) => {
    try {
      await createMovie(movie);

      navigate("/movies");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-3xl">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Add Movie
          </h1>

          <p className="mt-1 text-slate-500">
            Add a new movie to the system.
          </p>
        </div>

        <MovieForm
          onSubmit={handleSubmit}
          submitText="Add Movie"
        />

      </div>
    </div>
  );
}

export default AddMovie;