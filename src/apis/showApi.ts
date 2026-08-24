import axiosInstance from "./axiosInstance";
import type { Show } from "../types/Show";

export const getShows = async (): Promise<Show[]> => {
  const response = await axiosInstance.get<Show[]>("/shows");

  return response.data;
};

export const getShowById = async (
  id: string
): Promise<Show> => {
  const response = await axiosInstance.get<Show>(
    `/shows/${id}`
  );

  return response.data;
};

export const createShow = async (
  show: Omit<Show, "id">
): Promise<Show> => {
  const response = await axiosInstance.post<Show>(
    "/shows",
    show
  );

  return response.data;
};

export const updateShow = async (
  id: string,
  show: Omit<Show, "id">
): Promise<Show> => {
  const response = await axiosInstance.put<Show>(
    `/shows/${id}`,
    show
  );

  return response.data;
};

export const deleteShow = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(`/shows/${id}`);
};