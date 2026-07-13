import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  TbArrowLeft,
  TbMovie,
  TbCalendar,
  TbClock,
  TbStar,
  TbUsers,
  TbLanguage,
  TbWorld,
  TbAward,
  TbUser,
  TbPencil,
  TbDeviceTv,
} from "react-icons/tb";

import { movieApi } from "../../api/movie.api";
import type { FullMovie } from "../../types/movie";
import { Button } from "../../components/ui/Button";

const MoviePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<FullMovie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;

      try {
        setLoading(true);

        const res = await movieApi.getMovieDetails(id);

        if (res.success) {
          setMovie(res.data.movie);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-surface-muted/10">
        <div className="max-w-5xl mx-auto min-h-screen bg-white border-x border-surface-muted">
          <div className="h-screen flex flex-col items-center justify-center gap-4">
            <div className="h-10 w-10 rounded-full border-b-2 border-primary animate-spin" />
            <p className="text-sm text-foreground-muted">
              Loading movie details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="w-full min-h-screen bg-surface-muted/10">
        <div className="max-w-5xl mx-auto min-h-screen bg-white border-x border-surface-muted">
          <div className="h-screen flex flex-col items-center justify-center gap-4">
            <TbMovie size={48} className="text-foreground-muted" />

            <div className="text-center">
              <h2 className="font-bold text-xl">Movie Not Found</h2>
              <p className="text-foreground-muted">
                Unable to load movie details.
              </p>
            </div>

            <Button
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-lg border"
              variant="secondary"
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const infoItems = [
    {
      icon: <TbCalendar size={18} />,
      label: "Released",
      value: movie.Released,
    },
    {
      icon: <TbClock size={18} />,
      label: "Runtime",
      value: movie.Runtime,
    },
    {
      icon: <TbStar size={18} />,
      label: "IMDb Rating",
      value: `${movie.imdbRating}/10`,
    },
    {
      icon: <TbUsers size={18} />,
      label: "Votes",
      value: movie.imdbVotes,
    },
    {
      icon: <TbLanguage size={18} />,
      label: "Language",
      value: movie.Language,
    },
    {
      icon: <TbWorld size={18} />,
      label: "Country",
      value: movie.Country,
    },
    {
      icon: <TbAward size={18} />,
      label: "Awards",
      value: movie.Awards,
    },
    {
      icon: <TbDeviceTv size={18} />,
      label: "Rated",
      value: movie.Rated,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-surface-muted/10">
      <div className="max-w-5xl mx-auto min-h-screen bg-white border-x border-surface-muted">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white border-b border-surface-muted px-4 md:px-6 py-4">
          <Button
            variant="secondary"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity"
          >
            <TbArrowLeft size={20} />
            Back
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {/* Hero Section */}
          <div className="grid lg:grid-cols-[320px_1fr] gap-6">
            {/* Poster */}
            <div className="overflow-hidden rounded-2xl border border-surface-muted bg-surface-muted/20">
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://placehold.co/500x750?text=No+Poster"
                }
                alt={movie.Title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Main Details */}
            <div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">
                  {movie.Title}
                </h1>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-surface-muted text-sm">
                    {movie.Year}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-surface-muted text-sm">
                    {movie.Type}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-surface-muted text-sm">
                    {movie.Genre}
                  </span>
                </div>
              </div>

              {/* Rating Card */}
              <div className="mt-6 rounded-xl border border-surface-muted p-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white">
                    <TbStar size={24} />
                  </div>

                  <div>
                    <p className="text-sm text-foreground-muted">IMDb Rating</p>

                    <h3 className="text-2xl font-bold">
                      {movie.imdbRating}/10
                    </h3>
                  </div>
                </div>
              </div>

              {/* Plot */}
              <div className="mt-6">
                <h2 className="font-bold text-lg mb-3">Plot</h2>

                <p className="text-foreground-muted leading-7">{movie.Plot}</p>
              </div>

              {/* Cast */}
              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <TbUser size={20} className="shrink-0 mt-0.5 text-primary" />

                  <div>
                    <h3 className="font-semibold">Director</h3>
                    <p className="text-foreground-muted">{movie.Director}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <TbPencil
                    size={20}
                    className="shrink-0 mt-0.5 text-primary"
                  />

                  <div>
                    <h3 className="font-semibold">Writer</h3>
                    <p className="text-foreground-muted">{movie.Writer}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <TbUsers size={20} className="shrink-0 mt-0.5 text-primary" />

                  <div>
                    <h3 className="font-semibold">Actors</h3>
                    <p className="text-foreground-muted">{movie.Actors}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Movie Information */}
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Movie Information</h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-surface-muted p-4"
                >
                  <div className="flex items-center gap-2 text-primary mb-3">
                    {item.icon}
                  </div>

                  <p className="text-xs text-foreground-muted">{item.label}</p>

                  <p className="mt-1 font-medium">{item.value || "-"}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Details */}
          <div className="mt-8 rounded-xl border border-surface-muted overflow-hidden">
            <div className="border-b border-surface-muted px-4 py-3 font-semibold">
              Additional Details
            </div>

            <div className="divide-y divide-surface-muted">
              <DetailRow label="Genre" value={movie.Genre} />
              <DetailRow label="Metascore" value={movie.Metascore} />
              <DetailRow label="IMDb ID" value={movie.imdbID} />
              <DetailRow label="DVD Release" value={movie.DVD} />
              <DetailRow label="Runtime" value={movie.Runtime} />
              <DetailRow label="Language" value={movie.Language} />
              <DetailRow label="Country" value={movie.Country} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type DetailRowProps = {
  label: string;
  value: string;
};

const DetailRow = ({ label, value }: DetailRowProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-3 gap-1">
      <span className="text-sm text-foreground-muted">{label}</span>

      <span className="font-medium text-sm">{value || "-"}</span>
    </div>
  );
};

export default MoviePage;
