import { useState } from "react";
import type { searchMovie } from "../../types/movie";
import { TbSearch } from "react-icons/tb";
import { movieApi } from "../../api/movie.api";
const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<searchMovie[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!search.trim()) return;

    try {
      setLoading(true);
      const res = await movieApi.searchMovies(search);
      if (res.success) {
        setMovies(res.data.movies);
      }
    } catch (error) {
      console.error(error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <div className="rounded-xl border bg-white p-6">
        <h1 className="mb-4 text-2xl font-bold">Search Movies</h1>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-black"
          />

          <button
            onClick={handleSearch}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-black px-5 py-2 text-white"
          >
            <TbSearch size={18} />
            Search
          </button>
        </div>
      </div>

      {/* Results */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Results</h2>

        {loading ? (
          <div className="text-center py-10">Loading...</div>
        ) : movies.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
            Search for a movie to get started.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="overflow-hidden rounded-xl border bg-white"
              >
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://placehold.co/400x600?text=No+Image"
                  }
                  alt={movie.Title}
                  className="h-80 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="line-clamp-1 font-semibold">{movie.Title}</h3>

                  <p className="mt-1 text-sm text-gray-500">{movie.Year}</p>

                  <p className="mt-2 text-xs text-gray-400">{movie.imdbID}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
