import { SearchHistoryModel } from "../schemas/searchHistory.schema";
import { getMovieById, searchMovies } from "../services/movie.service";
import { fullMovieResponse, shortMovieResponse } from "../types/movie";
import { AppError } from "../utils/ApiError";
import { catchAsync } from "../utils/catchAsync";
import { Request, Response } from "express";
import { searchQuerySchema } from "../validations/movie.validation";

export const searchMovieController = catchAsync(
  async (req: Request, res: Response) => {
    const { query } = searchQuerySchema.parse(req.query);
    const { userId } = (req as any).user;

    const movies = await searchMovies(query);

    if (movies.Error) {
      throw new AppError("No movies found", 404);
    }

    await SearchHistoryModel.findOneAndUpdate(
      {
        userId,
        query: query as string,
      },
      {
        $set: {
          searchedAt: new Date(),
        },
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );

    const formattedMovies: shortMovieResponse[] = movies.Search.map(
      (movie: any) => ({
        Title: movie.Title,
        Year: movie.Year,
        imdbID: movie.imdbID,
        Type: movie.Type,
        Poster: movie.Poster,
      }),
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

export const movieDetailController = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const movie = await getMovieById(id as string);

    if (movie.Error) {
      throw new AppError("No movie found", 404);
    }

    const formattedMovie: fullMovieResponse = {
      Title: movie?.Title,
      Year: movie?.Year,
      Rated: movie?.Rated,
      Released: movie?.Released,
      Runtime: movie?.Runtime,
      Genre: movie?.Genre,
      Director: movie?.Director,
      Writer: movie?.Writer,
      Actors: movie?.Actors,
      Plot: movie?.Plot,
      Language: movie?.Language,
      Country: movie?.Country,
      Awards: movie?.Awards,
      Poster: movie?.Poster,
      Metascore: movie?.Metascore,
      imdbRating: movie?.imdbRating,
      imdbVotes: movie?.imdbVotes,
      imdbID: movie?.imdbID,
      Type: movie?.Type,
      DVD: movie?.DVD,
    };

    res.status(200).json({
      message: "Movie found",
      success: true,
      data: {
        movie: formattedMovie,
      },
    });
  },
);
