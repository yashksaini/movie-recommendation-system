import type { searchMoviesResponse } from "../types/movie";
import { handleApi, type ApiResponse } from "./apiHandler";
import { axiosClient } from "./axiosClient";

export const movieApi = {
  searchMovies: (query: string): Promise<ApiResponse<searchMoviesResponse>> =>
    handleApi(axiosClient.get(`movie/search`, { params: { query } })),
};
