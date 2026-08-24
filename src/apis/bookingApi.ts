import axiosInstance from "./axiosInstance";
import type { Booking } from "../types/Booking";

export const getBookings = async (): Promise<Booking[]> => {
  const response = await axiosInstance.get<Booking[]>(
    "/bookings"
  );

  return response.data;
};

export const getBookingById = async (
  id: string
): Promise<Booking> => {
  const response = await axiosInstance.get<Booking>(
    `/bookings/${id}`
  );

  return response.data;
};

export const createBooking = async (
  booking: Omit<Booking, "id">
): Promise<Booking> => {
  const response = await axiosInstance.post<Booking>(
    "/bookings",
    booking
  );

  return response.data;
};

export const updateBooking = async (
  id: string,
  booking: Omit<Booking, "id">
): Promise<Booking> => {
  const response = await axiosInstance.put<Booking>(
    `/bookings/${id}`,
    booking
  );

  return response.data;
};

export const deleteBooking = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(`/bookings/${id}`);
};