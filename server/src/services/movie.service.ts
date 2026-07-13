import axios from "axios";
import { CacheKeys } from "../utils/cache-keys";
import { RedisService } from "./redis.service";
import { logger } from "../utils/logger";

const BASE_URL = "http://www.omdbapi.com";

export const searchMovies = async (query: string) => {
  // Check if data is cached
  const cacheKey = CacheKeys.movieSearch(query);
  const cachedData = await RedisService.get(cacheKey);

  if (cachedData) {
    logger.info("CACHE HIT");
    return cachedData;
  }
  logger.info("CACHE MISS");
  const response = await axios.get(
    `${BASE_URL}/?apikey=${process.env.OMDB_API_KEY}&s=${query}`,
  );

  // Cache data
  await RedisService.set(cacheKey, response.data, 3600);

  return response.data;
};

export const getMovieById = async (id: string) => {
  // Check if data is cached
  const cacheKey = CacheKeys.movieDetails(id);
  const cachedData = await RedisService.get(cacheKey);

  if (cachedData) {
    logger.info("CACHE HIT");
    return cachedData;
  }
  logger.info("CACHE MISS");
  const response = await axios.get(
    `${BASE_URL}/?apikey=${process.env.OMDB_API_KEY}&i=${id}`,
  );
  // Cache data
  await RedisService.set(cacheKey, response.data, 3600); // Only cache for 1 hour
  return response.data;
};
