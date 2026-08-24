import { useEffect, useState } from "react";

import {
  getTheatres,
  deleteTheatre,
} from "../apis/theatreApi";

import type { Theatre } from "../types/Theatre";

function useTheatres() {
  const [theatres, setTheatres] = useState<Theatre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTheatres = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTheatres();

      setTheatres(data);
    } catch (error) {
      setError("Failed to load theatres.");
    } finally {
      setLoading(false);
    }
  };

  const removeTheatre = async (id: string) => {
    try {
      await deleteTheatre(id);

      setTheatres((prevTheatres) =>
        prevTheatres.filter(
          (theatre) => theatre.id !== id
        )
      );
    } catch (error) {
      setError("Failed to delete theatre.");
    }
  };

  useEffect(() => {
    fetchTheatres();
  }, []);

  return {
    theatres,
    loading,
    error,
    refetch: fetchTheatres,
    removeTheatre,
  };
}

export default useTheatres;