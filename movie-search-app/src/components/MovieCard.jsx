import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { posterUrlCandidates } from '../api/tmdb'

export function MovieCard({ movie }) {
  const candidates = useMemo(
    () => posterUrlCandidates(movie.poster_path, movie.poster_url),
    [movie.poster_path, movie.poster_url],
  )
  const rating = Number(movie.vote_average)
  const safeRating = Number.isFinite(rating) ? rating.toFixed(1) : '—'

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="block overflow-hidden rounded-xl border-2 border-[#7eb8da] bg-white shadow-md shadow-slate-300/60 outline outline-1 outline-white/80 transition hover:border-[#2b6cb0] hover:shadow-lg"
    >
      <div className="aspect-[2/3] bg-gradient-to-b from-slate-100 to-[#e8f4fc]">
        <img
          src={candidates[0]}
          alt={movie.title}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
          decoding="async"
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget
            const cur = Number(img.dataset.posterI || 0)
            const nxt = cur + 1
            if (nxt < candidates.length) {
              img.dataset.posterI = String(nxt)
              img.src = candidates[nxt]
            }
          }}
        />
      </div>
      <div className="border-t-2 border-[#bcd4e8] bg-gradient-to-b from-white to-[#f0f7fc] px-3 py-3">
        <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 sm:text-base">
          {movie.title}
        </h2>
        <p className="mt-1.5 text-sm font-medium text-[#2b6cb0]">★ {safeRating}</p>
      </div>
    </Link>
  )
}
