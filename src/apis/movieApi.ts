import axiosInstance from "./axiosInstance";
import type { Movie } from "../types/Movie";

export const getMovies = async (): Promise<Movie[]> => {
  const response = await axiosInstance.get<Movie[]>("/movies");

  return response.data;
};

export const getMovieById = async (
  id: string
): Promise<Movie> => {
  const response = await axiosInstance.get<Movie>(
    `/movies/${id}`
  );

  return response.data;
};

export const createMovie = async (
  movie: Omit<Movie, "id">
): Promise<Movie> => {
  const response = await axiosInstance.post<Movie>(
    "/movies",
    movie
  );

  return response.data;
};

export const updateMovie = async (
  id: string,
  movie: Omit<Movie, "id">
): Promise<Movie> => {
  const response = await axiosInstance.put<Movie>(
    `/movies/${id}`,
    movie
  );

  return response.data;
};

export const deleteMovie = async (
  id: string
): Promise<void> => {
  await axiosInstance.delete(`/movies/${id}`);
};