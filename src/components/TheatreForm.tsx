import { useState } from "react";
import type { Theatre } from "../types/Theatre";

interface TheatreFormProps {
  initialData?: Partial<Theatre>;
  onSubmit: (theatre: Omit<Theatre, "id">) => Promise<void>;
  submitText?: string;
}

interface FormErrors {
  name?: string;
  location?: string;
  screens?: string;
}

function TheatreForm({
  initialData,
  onSubmit,
  submitText = "Add Theatre",
}: TheatreFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name ?? "",
    location: initialData?.location ?? "",
    screens: initialData?.screens?.toString() ?? "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement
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
      newErrors.name = "Theatre name is required.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required.";
    }

    if (!formData.screens) {
      newErrors.screens = "Number of screens is required.";
    } else if (Number(formData.screens) <= 0) {
      newErrors.screens =
        "Number of screens must be greater than 0.";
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

      const theatre: Omit<Theatre, "id"> = {
        name: formData.name.trim(),
        location: formData.location.trim(),
        screens: Number(formData.screens),
      };

      await onSubmit(theatre);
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
          Theatre Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter theatre name"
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
          Location
        </label>

        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter theatre location"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />

        {errors.location && (
          <p className="mt-1 text-sm text-red-600">
            {errors.location}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Number of Screens
        </label>

        <input
          type="number"
          name="screens"
          value={formData.screens}
          onChange={handleChange}
          min="1"
          placeholder="Enter number of screens"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />

        {errors.screens && (
          <p className="mt-1 text-sm text-red-600">
            {errors.screens}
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

export default TheatreForm;