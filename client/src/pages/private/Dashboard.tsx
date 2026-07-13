import { useEffect, useState } from "react";
import {
  TbSearch,
  TbMovie,
  TbMoodEmpty,
  TbCalendar,
  TbLogout2,
} from "react-icons/tb";

import { movieApi } from "../../api/movie.api";
import type { SearchMovie } from "../../types/movie";
import { Button } from "../../components/ui/Button";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Modal } from "../../components/ui/Modal";
import { toast } from "sonner";

const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("search") || "";
  const [search, setSearch] = useState(query);
  const [movies, setMovies] = useState<SearchMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchParams.get("search")) {
      localStorage.removeItem("movie-search");
    }
    const data = localStorage.getItem("movie-search");

    if (!data) return;

    const parsed = JSON.parse(data);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMovies(parsed.movies);
  }, [searchParams]);

  const handleSearch = async () => {
    if (!search.trim()) return;

    try {
      setLoading(true);

      const res = await movieApi.searchMovies(search);

      if (res.success) {
        setMovies(res.data.movies || []);
      }
      setSearchParams({ search });
      localStorage.setItem(
        "movie-search",
        JSON.stringify({
          movies: res.data.movies || [],
        }),
      );
    } catch (error) {
      console.error(error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem("token");

    toast.success("Logged out successfully");

    setTimeout(() => {
      navigate("/login");
    }, 500);
  };

  return (
    <div className="w-full min-h-screen bg-surface-muted/10">
      <div className="max-w-5xl mx-auto min-h-screen bg-white border-x border-surface-muted">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-surface-muted px-4 md:px-6 py-4 flex items-center gap-4">
          <div className="flex items-center justify-center w-12 md:w-14 aspect-square rounded-full bg-primary text-white text-2xl">
            <TbMovie />
          </div>

          <div>
            <h1 className="text-xl md:text-3xl font-bold">Movie Search App</h1>
          </div>
        </div>
        <div className="px-4 md:px-6 py-4 border-b border-surface-muted flex items-center justify-between gap-3">
          <p className="text-sm text-foreground-muted">
            Search and explore movies from OMDB.
          </p>

          <Button
            variant="secondary"
            onClick={() => setLogoutModalOpen(true)}
            className="flex items-center gap-2"
          >
            <TbLogout2 size={18} />
            Logout
          </Button>
        </div>

        {/* Search Section */}
        <div className="px-4 md:px-6 py-5 border-b border-surface-muted bg-white">
          <div className="rounded-xl border border-surface-muted p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="flex-1 rounded-lg border border-surface-muted px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />

              <Button
                onClick={handleSearch}
                disabled={loading}
                className="flex items-center justify-center gap-2 "
              >
                <TbSearch size={18} />
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Top Bar */}
        <div className="px-4 md:px-6 py-4 border-b border-surface-muted flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Movies</h2>

            <p className="text-sm text-foreground-muted">
              {movies.length} result{movies.length !== 1 ? "s" : ""} found
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {loading ? (
            <div className="h-80 flex flex-col items-center justify-center gap-3">
              <div className="h-8 w-8 rounded-full border-b border-primary animate-spin" />

              <p className="text-sm text-foreground-muted">
                Searching movies...
              </p>
            </div>
          ) : movies.length === 0 ? (
            <div className="h-80 flex flex-col items-center justify-center gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-surface-muted">
                <TbMoodEmpty size={28} />
              </div>

              <div className="text-center">
                <h3 className="font-semibold">No Movies Found</h3>

                <p className="text-sm text-foreground-muted mt-1">
                  Search for a movie to get started.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="overflow-hidden rounded-xl border border-surface-muted bg-white "
                >
                  <div className="aspect-2/3 overflow-hidden bg-surface-muted">
                    <img
                      src={
                        movie.Poster !== "N/A"
                          ? movie.Poster
                          : "https://placehold.co/400x600?text=No+Image"
                      }
                      alt={movie.Title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4">
                    <h3
                      className="font-semibold text-lg line-clamp-2"
                      title={movie.Title}
                    >
                      {movie.Title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-surface-muted">
                        <TbCalendar size={14} />
                        {movie.Year}
                      </div>

                      {/* <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-surface-muted">
                        <TbHash size={14} />
                        {movie.imdbID}
                      </div> */}
                    </div>

                    <Button
                      variant="secondary"
                      className="mt-4 w-full"
                      onClick={() => {
                        navigate(`/app/movie/${movie.imdbID}`);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Logout Modal */}
      <Modal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        title="Logout"
        size="sm"
      >
        <div className="space-y-5">
          <p className="text-foreground-muted">
            Are you sure you want to logout?
          </p>

          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => setLogoutModalOpen(false)}
            >
              Cancel
            </Button>

            <Button variant="danger" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
