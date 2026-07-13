export const CacheKeys = {
  movieSearch: (query: string) => `movie-search:${query.toLowerCase()}`,

  movieDetails: (imdbId: string) => `movie-details:${imdbId}`,
};
