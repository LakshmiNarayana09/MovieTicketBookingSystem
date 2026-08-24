import axiosInstance from "./axiosInstance";
import type { Theatre } from "../types/Theatre";

export const getTheatres = async (): Promise<Theatre[]> => {
  const response = await axiosInstance.get<Theatre[]>(
    "/theatres"
  );

  return response.data;
};

export const getTheatreById = async (
  id: string
): Promise<Theatre> => {
  const response = await axiosInstance.get<Theatre>(
    `/theatres/${id}`
  );

  return response.data;
};

export const createTheatre = async (
  theatre: Omit<Theatre, "id">
): Promise<Theatre> => {
  const response = await axiosInstance.post<Theatre>(
    "/theatres",
    theatre
  );

  return response.data;
};

export const updateTheatre = async (
  id: string,
  theatre: Omit<Theatre, "id">
): Promise<Theatre> => {
  const response = await axiosInstance.put<Theatre>(
    `/theatres/${id}`,
    theatre
  );

  return response.data;
};

export const deleteTheatre = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(`/theatres/${id}`);
};