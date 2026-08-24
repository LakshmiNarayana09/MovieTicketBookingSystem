import { useEffect, useState } from "react";

import {
  getBookings,
  deleteBooking,
} from "../apis/bookingApi";

import type { Booking } from "../types/Booking";

function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBookings();

      setBookings(data);
    } catch (error) {
      setError("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  const removeBooking = async (id: string) => {
    try {
      await deleteBooking(id);

      setBookings((prevBookings) =>
        prevBookings.filter(
          (booking) => booking.id !== id
        )
      );
    } catch (error) {
      setError("Failed to delete booking.");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return {
    bookings,
    loading,
    error,
    refetch: fetchBookings,
    removeBooking,
  };
}

export default useBookings;