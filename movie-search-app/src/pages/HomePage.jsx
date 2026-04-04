import { useCallback, useEffect, useState } from 'react'
import { fetchPopularMovies, searchMovies } from '../api/tmdb'
import { MovieCard } from '../components/MovieCard'
import { Spinner } from '../components/Spinner'

export function HomePage() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  const loadPopular = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchPopularMovies()
      setMovies(data)
    } catch {
      setError('Internetni tekshiring yoki keyinroq qayta urinib ko‘ring.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadPopular()
  }, [loadPopular])

  const runSearch = async () => {
    const q = query.trim()
    if (!q) {
      await loadPopular()
      return
    }

    setLoading(true)
    setError(null)
    try {
      const data = await searchMovies(q)
      if (data.length === 0) {
        setError('Film topilmadi.')
        setMovies([])
      } else {
        setMovies(data)
      }
    } catch {
      setError('Internetni tekshiring yoki keyinroq qayta urinib ko‘ring.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    void runSearch()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafc] via-[#eef6ff] to-[#dbeafe] text-slate-800">
      <header className="border-b-2 border-[#93c5fd] bg-white/90 px-4 py-8 shadow-sm">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[#1e3a5f] sm:text-3xl">
            Search your favorite movie
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sevimli filmingizni yozing, Enter yoki «Qidirish» tugmasini bosing
          </p>
          <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500">
            Posterlar: dasturni faqat <kbd className="rounded border border-slate-300 bg-slate-100 px-1">npm run dev</kbd> yoki{' '}
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1">npm run preview</kbd> bilan oching — tarmoq TMDB ni bloklasa ham Vite proksi yordam beradi.
          </p>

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
              placeholder="Masalan: Matrix"
              className="w-full rounded-lg border-2 border-[#93c5fd] bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-[#3b82f6] focus:outline-none"
            />
            <div className="flex flex-wrap justify-center gap-2 sm:shrink-0">
              <button
                type="submit"
                className="rounded-lg border-2 border-[#2563eb] bg-[#3b82f6] px-6 py-3 text-base font-medium text-white hover:bg-[#2563eb]"
              >
                Qidirish
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  void loadPopular()
                }}
                className="rounded-lg border-2 border-[#64748b] bg-white px-6 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                Barchasi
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
          <ul
            className="grid gap-6"
            style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(13.5rem, 1fr))',
            }}
          >
            {movies.map((movie) => (
              <li key={movie.id} className="min-w-0">
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
