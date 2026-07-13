import type { FullMovieResponse, SearchMoviesResponse } from "../types/movie";
import { handleApi, type ApiResponse } from "./apiHandler";
import { axiosClient } from "./axiosClient";

export const movieApi = {
  searchMovies: (query: string): Promise<ApiResponse<SearchMoviesResponse>> =>
    handleApi(axiosClient.get(`movie/search`, { params: { query } })),

  getMovieDetails: (id: string): Promise<ApiResponse<FullMovieResponse>> =>
    handleApi(axiosClient.get(`movie/${id}`)),
};
