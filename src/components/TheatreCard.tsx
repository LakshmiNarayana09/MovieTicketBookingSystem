import type { Theatre } from "../types/Theatre";

interface TheatreCardProps {
  theatre: Theatre;
  onEdit: (theatre: Theatre) => void;
  onDelete: (id: string) => void;
}

function TheatreCard({
  theatre,
  onEdit,
  onDelete,
}: TheatreCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">

      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-800">
          {theatre.name}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {theatre.location}
        </p>
      </div>

      <div className="mb-5">
        <p className="text-sm text-slate-500">
          Screens
        </p>

        <p className="text-lg font-semibold text-slate-800">
          {theatre.screens}
        </p>
      </div>

      <div className="flex gap-2">

        <button
          type="button"
          onClick={() => onEdit(theatre)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(theatre.id)}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TheatreCard;