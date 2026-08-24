import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import TheatreForm from "../../components/TheatreForm";
import {
  getTheatreById,
  updateTheatre,
} from "../../apis/theatreApi";

import type { Theatre } from "../../types/Theatre";

function EditTheatre() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [theatre, setTheatre] = useState<Theatre | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTheatre = async () => {
      if (!id) {
        setError("Theatre ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const data = await getTheatreById(id);
        setTheatre(data);
      } catch (error) {
        setError("Failed to load theatre.");
      } finally {
        setLoading(false);
      }
    };

    fetchTheatre();
  }, [id]);

  const handleSubmit = async (
    updatedTheatre: Omit<Theatre, "id">
  ) => {
    if (!id) {
      return;
    }

    try {
      await updateTheatre(id, updatedTheatre);

      navigate("/theatres");
    } catch (error) {
      setError("Failed to update theatre.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading theatre...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!theatre) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Theatre not found.
        </p>
      </div>
    );
  }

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
            Edit Theatre
          </h1>

          <p className="mt-1 text-slate-500">
            Update theatre information.
          </p>
        </div>

        <TheatreForm
          initialData={theatre}
          onSubmit={handleSubmit}
          submitText="Update Theatre"
        />

      </div>
    </div>
  );
}

export default EditTheatre;