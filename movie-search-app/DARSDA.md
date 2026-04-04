# O‘qituvchiga — loyiha haqida nima deyish mumkin

Quyidagilarni o‘zingiz so‘z bilan aytishingiz mumkin (cheating emas — bu sizning ishingiz tushuntirishi).

## Loyihaning maqsadi

TMDB (The Movie Database) API yoki lokal JSON orqali film ma’lumotlarini ko‘rsatish. Foydalanuvchi film qidiradi yoki barcha ro‘yxatni ko‘radi, kartochkani bosganda — batafsil sahifa.

## Qanday texnologiyalar ishlatilgan

1. **React** — foydalanuvchi interfeysi (komponentlar: sahifa, karta, yuklanish).
2. **Vite** — loyihani ishga tushirish va brauzerga yig‘ish (build) uchun qulay vosita.
3. **Tailwind CSS** — klasslar orqali tez va ixcham uslublar (rang, grid, padding).
4. **React Router** — ikkita marshrut: bosh sahifa (`/`) va film sahifasi (`/movie/:id`).
5. **`fetch`** — serverdan JSON olish uchun (axios ishlatilmagan).
6. **TMDB API** (ixtiyoriy) — agar `.env` da `VITE_TMDB_API_KEY` bo‘lsa, haqiqiy API chaqiriladi.
7. **`public/mock-movies.json`** — API kaliti bo‘lmasa yoki darsda internet cheklangan bo‘lsa, shu fayldan ma’lumot o‘qiladi.

## Qanday ishlaydi (qisqa zanjir)

- **Bosh sahifa:** `useEffect` ichida `fetchPopularMovies()` chaqiriladi → `tmdb.js` API yoki mock JSON dan ro‘yxat oladi → `useState` ga yoziladi → grid da `MovieCard` lar chiziladi.
- **Qidiruv:** forma `onSubmit` da `searchMovies(matn)` ni chaqiradi (Enter ham shu forma orqali ishlaydi).
- **Batafsil:** `useParams()` dan `id` olinadi → `fetchMovieDetail(id)` → poster, sarlavha, tavsif ko‘rsatiladi.
- **Rasm:** TMDB poster URL (`image.tmdb.org`) + `poster_path`; agar rasm yuklanmasa, `onError` da `no-poster.svg` ga almashtiriladi.

## Papkalar

- `src/pages` — bosh va batafsil sahifalar
- `src/components` — qayta ishlatiladigan UI (karta, spinner)
- `src/api/tmdb.js` — barcha tarmoq so‘rovlari bir joyda
- `public` — `mock-movies.json`, `no-poster.svg` (brauzer to‘g‘ridan-to‘g‘ri oladi)

## Xavfsizlik / cheklovlar

Kalit `.env` da, kod ichida yozilmaydi. Loyiha faqat frontend; ma’lumot TMDB yoki statik JSON.

---

*Agar o‘qituvchi “Nega AI?” desa:* kod strukturasi oddiy, klassik React pattern (state, effect, router); asosiy g‘oya o‘quv qo‘llanmada aytilganidek API + ikki sahifa.
