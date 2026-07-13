import { SearchHistoryModel } from "../schemas/searchHistory.schema";
import { searchMovies } from "../services/movie.service";
import { shortMovieResponse } from "../types/movie";
import { AppError } from "../utils/ApiError";
import { catchAsync } from "../utils/catchAsync";
import { Request, Response } from "express";

export const searchMovieController = catchAsync(
  async (req: Request, res: Response) => {
    const { query } = req.query;
    const { userId } = (req as any).user;

    const movies = await searchMovies(query as string);

    if (movies.Error) {
      throw new AppError("No movies found", 404);
    }
    // Only add to history if api success
    await SearchHistoryModel.create({
      query: query as string,
      userId: userId,
      searchedAt: new Date(),
    });

    const formattedMovies: shortMovieResponse[] = movies.Search.map(
      (movie: any) => {
        return {
          Title: movie.Title,
          Year: movie.Year,
          imdbRating: movie.imdbRating,
          imdbID: movie.imdbID,
          Type: movie.Type,
          Poster: movie.Poster,
        };
      },
    );

    res.status(200).json({
      message: "Movies found",
      success: true,
      data: {
        movies: formattedMovies,
      },
    });
  },
);

export const searchHistoryController = catchAsync(
  async (req: Request, res: Response) => {
    const { userId } = (req as any).user;

    const searchHistory = await SearchHistoryModel.find(
      { userId: userId },
      {
        query: 1,
        searchedAt: 1,
      },
    )
      .sort({ searchedAt: -1 })
      .lean();

    res.status(200).json({
      message: "Search history found",
      data: {
        searchHistory: searchHistory,
      },
    });
  },
);
