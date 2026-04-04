# Movie Search App (6-hafta)

TMDB API bilan oddiy React ilova: mashhur filmlar, qidiruv, batafsil sahifa.

## Ishga tushirish

```bash
cd movie-search-app
npm install
npm run dev
```

Brauzer: `http://localhost:5173`

## TMDB kalit (ixtiyoriy)

`.env` fayl yarating (yoki `.env.example` dan nusxa):

```
VITE_TMDB_API_KEY=sizning_kalitingiz
```

Kalit bo‘lmasa, `public/mock-movies.json` dan ma’lumot o‘qiladi (posterlar TMDB CDN orqali).

## Texnologiyalar

- React (JSX) + Vite  
- Tailwind CSS  
- `fetch` (Axios yo‘q)  
- React Router v7 (v6 bilan mos API)

## Scriptlar

- `npm run dev` — development  
- `npm run build` — production build  
- `npm run preview` — buildni ko‘rish  
