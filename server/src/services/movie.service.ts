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
  const ReqUrl = `${BASE_URL}/?apikey=${process.env.OMDB_API_KEY}&s=${query}`;
  const response = await axios.get(ReqUrl);

  // Cache data
  await RedisService.set(cacheKey, response.data, 3600);

  return response.data;
};

export const getMovieById = async (id: string) => {
  const response = await axios.get(
    `${BASE_URL}/?apikey=${process.env.OMDB_API_KEY}&i=${id}`,
  );
  return response.data;
};
