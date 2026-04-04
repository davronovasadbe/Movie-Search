const API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMG = "https://image.tmdb.org/t/p";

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

function normalizeMovies(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.map((m) => {
    const { sectionTitle: _s, ...rest } = m;
    return rest;
  });
}

async function loadMockMovies() {
  const base = import.meta.env.BASE_URL || "/";
  const url = base.endsWith("/")
    ? `${base}mock-movies.json`
    : `${base}/mock-movies.json`;
  const data = await fetchJson(url);
  return normalizeMovies(data.results);
}

export function posterUrl(posterPath, optionalPosterUrl) {
  return posterUrlCandidates(posterPath, optionalPosterUrl)[0];
}

/**
 * poster_url — ixtiyoriy: har qanday to‘liq URL birinchi bo‘lib ishlatiladi.
 * poster_path:
 *   - https://... — o‘zingizning rasm havolasi
 *   - posters/film.jpg — public/posters/film.jpg fayli
 *   - /abc123.jpg — TMDB uslubi (proksi + TMDB)
 */
export function posterUrlCandidates(posterPath) {
  const placeholder = "/no-poster.svg";

  if (!posterPath) return [placeholder];

  return [
    `https://image.tmdb.org/t/p/w500${posterPath}`,
    `https://image.tmdb.org/t/p/w342${posterPath}`,
    placeholder,
  ];
}
export async function fetchPopularMovies() {
  const key = getApiKey();
  if (!key) {
    return loadMockMovies();
  }
  const url = `${API_BASE}/movie/popular?language=en-US&page=1&api_key=${encodeURIComponent(key)}`;
  const data = await fetchJson(url);
  return normalizeMovies(data.results);
}

export async function searchMovies(query) {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const key = getApiKey();
  if (!key) {
    const all = await loadMockMovies();
    const q = trimmed.toLowerCase();
    return all.filter(
      (m) =>
        (m.title && m.title.toLowerCase().includes(q)) ||
        (m.overview && m.overview.toLowerCase().includes(q)),
    );
  }

  const url = `${API_BASE}/search/movie?query=${encodeURIComponent(trimmed)}&language=en-US&page=1&api_key=${encodeURIComponent(key)}`;
  const data = await fetchJson(url);
  return normalizeMovies(data.results);
}

export async function fetchMovieDetail(id) {
  const key = getApiKey();
  if (!key) {
    const all = await loadMockMovies();
    return all.find((m) => m.id === id) ?? null;
  }
  const url = `${API_BASE}/movie/${id}?language=en-US&api_key=${encodeURIComponent(key)}`;
  try {
    const raw = await fetchJson(url);
    return normalizeMovies([raw])[0] ?? null;
  } catch {
    return null;
  }
}
