# Movie Search App

```bash
npm install
npm run dev
```

`.env`: `VITE_TMDB_API_KEY=` — bo‘lmasa `public/mock-movies.json` ishlatiladi.

React faqat **JavaScript (JSX)** — TypeScript yo‘q.

**Posterlar chiqmasa:** `dist/index.html` ni to‘g‘ridan-to‘g‘ri ochmang. `npm run dev` yoki `npm run preview` ishlating — `vite.config.js` dagi **proksi** (`/tmdb-img` → `image.tmdb.org`) ishlaydi. Netlify ga chiqarsangiz `public/_redirects` qo‘shilgan.

**JSON ni o‘zingiz o‘zgartirish** — ishlaydi:

1. **`poster_url`** (ixtiyoriy maydon): to‘liq havola, masalan `"poster_url": "https://sayt.uz/poster.jpg"`.
2. **`poster_path`** o‘rniga to‘liq URL yozish: `"poster_path": "https://..."`.
3. **Mahalliy rasm:** `public/posters/film1.jpg` faylini qo‘yib, JSON da `"poster_path": "posters/film1.jpg"` yoki `"posters/film1.jpg"`.

TMDB qoldirmoqchi bo‘lsangiz, eski formatda qoldiring: `"poster_path": "/or06FN3Dka5tukK1e9slYpSbSki.jpg"`.
