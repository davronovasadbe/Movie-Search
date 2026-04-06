const API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMG = "https://image.tmdb.org/t/p/w500";

function getApiKey() {
  const k = import.meta.env.VITE_TMDB_API_KEY?.trim();
  return k || undefined;
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

function normalizeMovies(data) {
  const list = Array.isArray(data) ? data : data?.results || [];

  return list.map((movie) => ({
    id: movie.id,
    title: movie.title,
    overview: movie.overview || "Tavsif mavjud emas",
    poster_path: movie.poster_path || null,
    poster_url: movie.poster_url || null,
    vote_average: movie.vote_average || 0,
    release_date: movie.release_date || null,
  }));
}

async function loadMockMovies() {
  const base = import.meta.env.BASE_URL || "/";
  const url = `${base.endsWith("/") ? base : base + "/"}mock-movies.json`;

  try {
    const data = await fetchJson(url);
    return normalizeMovies(data);
  } catch (error) {
    console.error("Mock load error:", error);
    return [];
  }
}

export function posterUrlCandidates(posterPath, posterUrl) {
  const placeholder = "/no-poster.svg";
  const candidates = [];

  if (posterUrl) candidates.push(posterUrl);

  if (posterPath) {
    const path = posterPath.startsWith("/") ? posterPath : `/${posterPath}`;
    candidates.push(`${TMDB_IMG}${path}`);
  }

  if (candidates.length === 0) {
    candidates.push(placeholder);
  }

  return candidates;
}

export function posterUrl(posterPath, posterUrl) {
  return posterUrlCandidates(posterPath, posterUrl)[0];
}

export async function fetchPopularMovies() {
  const key = getApiKey();

  if (!key) {
    return loadMockMovies();
  }

  try {
    const url = `${API_BASE}/movie/popular?language=en-US&page=1&api_key=${key}`;
    const data = await fetchJson(url);
    return normalizeMovies(data);
  } catch {
    return loadMockMovies();
  }
}

export async function searchMovies(query) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const key = getApiKey();

  if (!key) {
    const all = await loadMockMovies();
    const q = trimmed.toLowerCase();

    return all.filter(
      (m) =>
        m.title?.toLowerCase().includes(q) ||
        m.overview?.toLowerCase().includes(q)
    );
  }

  try {
    const url = `${API_BASE}/search/movie?query=${encodeURIComponent(
      trimmed
    )}&api_key=${key}`;
    const data = await fetchJson(url);
    return normalizeMovies(data);
  } catch {
    return [];
  }
}

export async function fetchMovieDetail(id) {
  const key = getApiKey();

  if (!key) {
    const all = await loadMockMovies();
    return all.find((m) => m.id === id) ?? null;
  }

  try {
    const url = `${API_BASE}/movie/${id}?api_key=${key}`;
    const raw = await fetchJson(url);
    return normalizeMovies([raw])[0] ?? null;
  } catch {
    const all = await loadMockMovies();
    return all.find((m) => m.id === id) ?? null;
  }
}
