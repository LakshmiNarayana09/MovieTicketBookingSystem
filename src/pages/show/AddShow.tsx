import { useNavigate } from "react-router-dom";

import ShowForm from "../../components/ShowForm";
import { createShow } from "../../apis/showApi";

import type { Show } from "../../types/Show";

function AddShow() {
  const navigate = useNavigate();

  const handleSubmit = async (
    show: Omit<Show, "id">
  ) => {
    await createShow(show);

    navigate("/shows");
  };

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
            Add Show
          </h1>

          <p className="mt-1 text-slate-500">
            Create a new movie show.
          </p>
        </div>

        <ShowForm
          onSubmit={handleSubmit}
          submitText="Add Show"
        />

      </div>
    </div>
  );
}

export default AddShow;