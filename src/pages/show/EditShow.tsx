import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ShowForm from "../../components/ShowForm";

import {
  getShowById,
  updateShow,
} from "../../apis/showApi";

import type { Show } from "../../types/Show";

function EditShow() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [show, setShow] = useState<Show | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchShow = async () => {
      if (!id) {
        setError("Show ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const data = await getShowById(id);

        setShow(data);
      } catch (error) {
        setError("Failed to load show.");
      } finally {
        setLoading(false);
      }
    };

    fetchShow();
  }, [id]);

  const handleSubmit = async (
    updatedShow: Omit<Show, "id">
  ) => {
    if (!id) {
      return;
    }

    await updateShow(id, updatedShow);

    navigate("/shows");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading show...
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

  if (!show) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Show not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-2xl">

        <button
          type="button"
          onClick={() => navigate("/shows")}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Shows
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Edit Show
          </h1>

          <p className="mt-1 text-slate-500">
            Update show information.
          </p>
        </div>

        <ShowForm
          initialData={show}
          onSubmit={handleSubmit}
          submitText="Update Show"
        />

      </div>
    </div>
  );
}

export default EditShow;