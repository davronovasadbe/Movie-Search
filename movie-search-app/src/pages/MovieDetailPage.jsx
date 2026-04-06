import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchMovieDetail, posterUrlCandidates } from "../api/tmdb";
import { Spinner } from "../components/Spinner";

export function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const numId = Number(id);
    if (!id || Number.isNaN(numId)) {
      setError("Film topilmadi.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMovieDetail(numId);
        if (cancelled) return;
        if (!data) {
          setError("Film topilmadi.");
          setMovie(null);
        } else {
          setMovie(data);
          const urls = posterUrlCandidates(data.poster_path, data.poster_url);
          setCandidates(urls);
          setImgIndex(0);
        }
      } catch {
        if (!cancelled) {
          setError("Internetni tekshiring yoki keyinroq qayta urinib ko‘ring.");
          setMovie(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const currentSrc = candidates[imgIndex] || "/no-poster.svg";

  const handleImageError = () => {
    if (imgIndex + 1 < candidates.length) {
      setImgIndex(imgIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[white] text-slate-800">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 rounded-lg border-2 border-[black] bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-[black] hover:text-[white]"
        >
          Go Back
        </button>

        {loading && <Spinner />}

        {!loading && error && (
          <p
            className="rounded-lg border-2 border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            {error}
          </p>
        )}

        {!loading && !error && movie && (
          <article className="overflow-hidden rounded-2xl border-2 border-[black] bg-white shadow-lg shadow-slate-300/50 outline outline-1 outline-white">
            <div className="md:flex">
              <div className="md:w-2/5">
                <img
                  src={currentSrc}
                  alt={movie.title}
                  className="aspect-[2/3] w-full object-cover md:min-h-full"
                  decoding="async"
                  onError={handleImageError}
                />
              </div>
              <div className="p-5 md:w-3/5 md:p-8">
                <h1 className="text-2xl font-bold text-[black] md:text-3xl">
                  {movie.title}
                </h1>
                <p className="mt-2 text-sm text-[black]">
                  Sana: {movie.release_date || "—"}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  {movie.vote_average && (
                    <span className="inline-flex items-center rounded-full bg-[blue] px-2.5 py-0.5 text-sm font-medium text-white">
                      ★ {Number(movie.vote_average).toFixed(1)}
                    </span>
                  )}
                </div>
                <p className="mt-5 text-base leading-relaxed text-slate-700">
                  {movie.overview || "Tavsif yo‘q."}
                </p>
              </div>
            </div>
          </article>
        )}

        <h1 className="mt-8 text-center">
          <Link
            to="/"
            className="font-bold text-[#2563eb] underline-none hover:text-[#1d4ed8]"
          >
            Bosh sahifa →
          </Link>
        </h1>
      </div>
    </div>
  );
}
