import { useCallback, useEffect, useState } from "react";
import { fetchPopularMovies, searchMovies } from "../api/tmdb";
import { MovieCard } from "../components/MovieCard";
import { Spinner } from "../components/Spinner";

export function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  const loadPopular = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPopularMovies();
      console.log("Loaded movies:", data.length);
      setMovies(data);
      if (data.length === 0) {
        setError("Hech qanday film topilmadi.");
      }
    } catch (err) {
      console.error("Load error:", err);
      setError("Internetni tekshiring yoki keyinroq qayta urinib ko‘ring.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPopular();
  }, [loadPopular]);

  const runSearch = async () => {
    const q = query.trim();
    if (!q) {
      await loadPopular();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await searchMovies(q);
      console.log("Search results:", data.length);
      if (data.length === 0) {
        setError("Film topilmadi.");
        setMovies([]);
      } else {
        setMovies(data);
      }
    } catch (err) {
      console.error("Search error:", err);
      setError("Internetni tekshiring yoki keyinroq qayta urinib ko‘ring.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    void runSearch();
  };

  return (
    <div className="min-h-screen bg-[black] text-slate-800">
      <header className="bg-[Black] px-4 py-8">
        <div className="mx-auto max-w-6xl text-center">
          <form
            onSubmit={onSubmit}
            className="mx-auto mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <label htmlFor="search" className="sr-only">
              Qidiruv
            </label>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: Spider-Man"
              className="w-full rounded-lg border-2 bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <div className="flex flex-wrap justify-center gap-2 sm:shrink-0">
              <button
                type="submit"
                className="rounded-lg border-2 border-[#3b82f6] bg-[#3b82f6] px-6 py-3 text-base font-medium text-white"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  void loadPopular();
                }}
                className="rounded-lg border-2 border-[#3b82f6] bg-[#3b82f6] px-6 py-3 text-base font-medium text-slate-700 text-white"
              >
                All
              </button>
            </div>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {loading && <Spinner />}

        {!loading && error && (
          <p
            className="rounded-lg border-2 border-red-300 bg-red-50 px-4 py-3 text-center text-sm text-red-800"
            role="alert"
          >
            {error}
          </p>
        )}

        {!loading && !error && movies.length > 0 && (
          <>
            {query && (
              <p className="mb-4 text-sm text-slate-500">
                Jami: {movies.length} ta film topildi
              </p>
            )}
            <ul
              className="grid gap-6"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(13.5rem, 1fr))",
              }}
            >
              {movies.map((movie) => (
                <li key={movie.id} className="min-w-0">
                  <MovieCard movie={movie} />
                </li>
              ))}
            </ul>
          </>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className="text-center text-slate-500">
            Hech qanday film topilmadi.
          </p>
        )}
      </main>
    </div>
  );
}
