import { useNavigate } from "react-router-dom";

import TheatreForm from "../../components/TheatreForm";
import { createTheatre } from "../../apis/theatreApi";

import type { Theatre } from "../../types/Theatre";

function AddTheatre() {
  const navigate = useNavigate();

  const handleSubmit = async (
    theatre: Omit<Theatre, "id">
  ) => {
    try {
      await createTheatre(theatre);

      navigate("/theatres");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-2xl">

        <button
          type="button"
          onClick={() => navigate("/theatres")}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Theatres
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Add Theatre
          </h1>

          <p className="mt-1 text-slate-500">
            Add a new theatre to the system.
          </p>
        </div>

        <TheatreForm
          onSubmit={handleSubmit}
          submitText="Add Theatre"
        />

      </div>
    </div>
  );
}

export default AddTheatre;