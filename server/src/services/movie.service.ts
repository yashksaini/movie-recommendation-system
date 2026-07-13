import axios from "axios";

const BASE_URL = "http://www.omdbapi.com";

export const searchMovies = async (query: string) => {
  const ReqUrl = `${BASE_URL}/?apikey=${process.env.OMDB_API_KEY}&s=${query}`;
  console.log(ReqUrl);
  const response = await axios.get(ReqUrl);
  return response.data;
};

export const getMovieById = async (id: string) => {
  const response = await axios.get(
    `${BASE_URL}/?apikey=${process.env.OMDB_API_KEY}&i=${id}`,
  );
  return response.data;
};
