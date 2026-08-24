import { useEffect, useState } from "react";

import {
  getShows,
  deleteShow,
} from "../apis/showApi";

import type { Show } from "../types/Show";

function useShows() {
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchShows = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getShows();

      setShows(data);
    } catch (error) {
      setError("Failed to load shows.");
    } finally {
      setLoading(false);
    }
  };

  const removeShow = async (id: string) => {
    try {
      await deleteShow(id);

      setShows((prevShows) =>
        prevShows.filter(
          (show) => show.id !== id
        )
      );
    } catch (error) {
      setError("Failed to delete show.");
    }
  };

  useEffect(() => {
    fetchShows();
  }, []);

  return {
    shows,
    loading,
    error,
    refetch: fetchShows,
    removeShow,
  };
}

export default useShows;