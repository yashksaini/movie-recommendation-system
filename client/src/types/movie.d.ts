export type searchMovie = {
  Title: string;
  Year: string;
  imdbRating: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export type searchMoviesResponse = {
  movies: searchMovie[];
};
