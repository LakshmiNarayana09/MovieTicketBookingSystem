import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import TheatreCard from "../../components/TheatreCard";
import ConfirmModal from "../../components/ConfirmModel";
import useTheatres from "../../hooks/useTheatre";

import type { Theatre } from "../../types/Theatre";

function Theatres() {
  const navigate = useNavigate();

  const {
    theatres,
    loading,
    error,
    removeTheatre,
  } = useTheatres();

  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteTheatreName, setDeleteTheatreName] =
    useState("");
  const [deleting, setDeleting] = useState(false);

  const filteredTheatres = useMemo(() => {
    return theatres.filter((theatre) =>
      `${theatre.name} ${theatre.location}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [theatres, search]);

  const handleEdit = (theatre: Theatre) => {
    navigate(`/theatres/${theatre.id}/edit`);
  };

  const handleDelete = (id: string) => {
    const theatre = theatres.find(
      (theatre) => theatre.id === id
    );

    if (!theatre) {
      return;
    }

    setDeleteId(id);
    setDeleteTheatreName(theatre.name);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      return;
    }

    try {
      setDeleting(true);

      await removeTheatre(deleteId);

      setDeleteId(null);
      setDeleteTheatreName("");
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteId(null);
    setDeleteTheatreName("");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">
          Loading theatres...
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

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Theatres
            </h1>

            <p className="mt-1 text-slate-500">
              Manage all theatres
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/theatres/add")}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            + Add Theatre
          </button>
        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Search Theatre
          </label>

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search by theatre name or location..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-4">
          <p className="text-sm text-slate-500">
            Showing {filteredTheatres.length} of{" "}
            {theatres.length} theatres
          </p>
        </div>

        {filteredTheatres.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800">
              No theatres found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Try changing your search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTheatres.map((theatre) => (
              <TheatreCard
                key={theatre.id}
                theatre={theatre}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {deleteId && (
          <ConfirmModal
            title="Delete Theatre"
            message={`Are you sure you want to delete "${deleteTheatreName}"? This action cannot be undone.`}
            confirmText={
              deleting ? "Deleting..." : "Delete Theatre"
            }
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
          />
        )}

      </div>
    </div>
  );
}

export default Theatres;