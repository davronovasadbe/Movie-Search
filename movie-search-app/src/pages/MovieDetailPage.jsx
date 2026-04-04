import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchMovieDetail, posterUrlCandidates } from "../api/tmdb";
import { Spinner } from "../components/Spinner";

export function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [posterIdx, setPosterIdx] = useState(0);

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
          setPosterIdx(0);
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

  const candidates = useMemo(
    () =>
      movie ? posterUrlCandidates(movie.poster_path, movie.poster_url) : [],
    [movie],
  );
  const imgSrc = candidates[posterIdx] ?? candidates[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-[#eef6ff] to-[#dbeafe] text-slate-800">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 rounded-lg border-2 border-[#64748b] bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Orqaga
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
          <article className="overflow-hidden rounded-2xl border-2 border-[#7eb8da] bg-white shadow-lg shadow-slate-300/50 outline outline-1 outline-white">
            <div className="md:flex">
              <div className="md:w-2/5">
                <img
                  src={imgSrc}
                  alt={movie.title}
                  className="aspect-[2/3] w-full object-cover md:min-h-full"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => {
                    setPosterIdx((i) =>
                      i + 1 < candidates.length ? i + 1 : i,
                    );
                  }}
                />
              </div>
              <div className="p-5 md:w-3/5 md:p-8">
                <h1 className="text-2xl font-bold text-[#1e3a5f] md:text-3xl">
                  {movie.title}
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                  Sana: {movie.release_date || "—"}
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-700">
                  {movie.overview || "Tavsif yo‘q."}
                </p>
              </div>
            </div>
          </article>
        )}

        <p className="mt-8 text-center text-sm">
          <Link
            to="/"
            className="font-medium text-[#2563eb] underline hover:text-[#1d4ed8]"
          >
            Bosh sahifa
          </Link>
        </p>
      </div>
    </div>
  );
}
