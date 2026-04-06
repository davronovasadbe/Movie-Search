import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { posterUrlCandidates } from "../api/tmdb";

export function MovieCard({ movie }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const urls = posterUrlCandidates(movie.poster_path, movie.poster_url);
    setCandidates(urls);
    setImgIndex(0);
  }, [movie.poster_path, movie.poster_url]);

  const rating = Number(movie.vote_average);
  const safeRating =
    Number.isFinite(rating) && rating > 0 ? rating.toFixed(1) : "N/A";

  const currentSrc = candidates[imgIndex] || "/no-poster.svg";

  const handleError = () => {
    if (imgIndex + 1 < candidates.length) {
      setImgIndex(imgIndex + 1);
    }
  };

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="block overflow-hidden rounded-xl border-none bg-white"
    >
      <div className="aspect-[2/3] bg-gradient-to-b from-slate-100 to-[#e8f4fc]">
        <img
          src={currentSrc}
          alt={movie.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="border-t-2 border-[#bcd4e8] bg-gradient-to-b from-white to-[#f0f7fc] px-3 py-3">
        <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 sm:text-base">
          {movie.title}
        </h2>
        {safeRating !== "N/A" && (
          <p className="mt-1.5 text-sm font-medium text-[red]">
            ★ {safeRating}
          </p>
        )}
      </div>
    </Link>
  );
}
