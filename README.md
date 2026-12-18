# Joestar Archive — JoJo's Bizarre Adventure Database & Watchlist

Aplikasi web bertema **JoJo's Bizarre Adventure** yang dibuat sebagai **Final Submission Kelas Frontend HammerCode (Programming Tadulako)**.

---

## Fitur Utama

- **Chronicles (Part 1–7):** Katalog anime JoJo lengkap dengan visual *Garis Keturunan Joestar (Part 1–6)*, pencarian *real-time* (*debounced*), dan filter kategori (`Semua`, `TV Series`, `OVA & Spin-Off`).
- **Detail Anime:** Menampilkan poster, skor MyAnimeList, peringkat, jumlah episode, studio, genre, sinopsis lengkap, link trailer, serta daftar karakter utama & pendukung.
- **Ensiklopedia Karakter:** Pencarian karakter langsung dari **Jikan API v4** dan **AniList GraphQL API** lengkap dengan foto profil karakter, nama Kanji, jumlah favorit, dan biografi.
- **Ensiklopedia Stand (Part 3–7):** Katalog 46 Stand ikonik (Sekutu & Musuh) dari *Stardust Crusaders* hingga *Steel Ball Run*, dilengkapi filter sisi & Part, *Stand Cry*, serta modal 6 parameter statistik (`A–E` / `∞`).
- **Autentikasi & Watchlist Terproteksi:** Sistem masuk/daftar akun dengan sesi tersimpan di `localStorage`, *Protected Route* untuk halaman `/watchlist`, serta pelacakan status dan progres episode per akun.

---

## Teknologi yang Digunakan

- **Bahasa:** TypeScript (`.ts`, `.tsx`)
- **Framework:** React.js + Vite
- **Routing:** React Router DOM v7
- **Styling & Ikon:** TailwindCSS v4 + Lucide Icons *(100% komponen UI custom tanpa component library)*
- **Fetching Data:** Axios (`Jikan API v4` + `AniList GraphQL API` dengan *in-memory cache* & data cadangan)
- **Deploy:** Siap untuk Vercel & Netlify (`vercel.json` dan `public/_redirects`)

---

## Struktur Folder

```text
src/
├── components/     # Komponen UI custom (Button, Badge, AnimeCard, Navbar, Footer, ProtectedRoute)
├── context/        # State global (AuthContext, WatchlistContext, ToastContext)
├── data/           # Data Stand (Part 3–7) & data cadangan anime/karakter
├── hooks/          # Custom hook (useDebounce)
├── pages/          # Halaman aplikasi (Home, Detail, Characters, Stands, Watchlist, Login, Register, 404)
├── services/       # Konfigurasi Axios, Jikan/AniList service, dan auth service
└── types/          # Definisi tipe TypeScript
```

---

## Cara Menjalankan Secara Lokal

1. Masuk ke folder proyek:
   ```bash
   cd jojo-archive
   ```
2. Pasang seluruh dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   *(Di Windows PowerShell, gunakan `npm.cmd run dev` apabila skrip `.ps1` diblokir oleh execution policy.)*

4. Buka `http://localhost:5173` di browser.

### Akun Demo Cepat
Untuk keperluan pengujian atau presentasi, halaman `/login` menyediakan tombol **Masuk Cepat (Akun Demo Jotaro)**:
- **Email:** `jotaro@speedwagon.org`
- **Password:** `starplatinum`
