# Nahwu Lab (مختبر النحو) — Edisi Studio & Ensiklopedia Syamilah

Aplikasi pembelajaran **Ilmu Nahwu, Sharaf, & Kitab Gundul interaktif** (*offline-ready PWA*) yang merangkum seluruh cakupan bab **Audah al-Masalik ila Alfiyyah Ibn Malik (Jilid 1–4)**, **Al-Inshaf fi Masa'il al-Khilaf (Bashrah vs Kufah)**, **Mughni al-Labib**, **Al-Kitab Sibawayh**, I'rab Al-Qur'an, dan **84 kitab klasik Maktabah Syamilah** (`shamela.ws`).

## Fitur Lengkap
- **Kurikulum 36 Bab Ensiklopedis (3 Level):** Definisi lintas kitab, matriks kaidah, nash verbatim Syamilah, pengecualian/dialek Arab, kesalahan umum, tips kitab gundul, **Cetak Ringkasan PDF**, **Catatan Belajar Pribadi**, **Tap-to-I'rab**, **Lab Harakat**, **Pohon I'rab RTL**, **Susun Kalimat**, dan **Kuis Mini-Boss**.
- **8 Studio Lab Interaktif:**
  1. **Tap-to-I'rab & Juz ‘Amma:** Panah lengkung SVG relasi **`‘Āmil → Ma‘mūl`**, Mode Gundul, navigasi keyboard, dan **Audio Murottal Qari Asli (EveryAyah)** untuk ayat Al-Qur'an (fallback TTS otomatis).
  2. **Studio Sorogan Kitab Gundul:** 4 teks klasik (*Safinatun Najah*, *Arba'in Nawawi #1*, *Matan Taqrib*, *Ta'limul Muta'allim*) dengan toggle **Makna Gandul / Pegon** (*utawi / iku / sopo / ing*) & latihan tebak harakat langsung di paragraf.
  3. **Lab Sharaf & Mesin Tashrif:** Tabel **Tashrif Istilahi** & **14 Dhamir Lughawi** (Shahih, Mudha'af, Mitsal, Ajwaf, Naqish, Mazid II–X, + akar kustom `ف-ع-ل`) & kuis acak.
  4. **Pengupas Morfologi (*Morphological Peeler*):** Mengupas kata panjang Al-Qur'an/Kitab (*فَسَيَكْفِيكَهُمُ*, *أَنُلْزِمُكُمُوهَا*, dll.) lapis demi lapis dengan slider.
  5. **Mini-Game Detektif Kesalahan I'rab:** 12 kasus jebakan harakat lintas level.
  6. **Kalkulator & Simulator ‘Adad (1–9999):** Menghasilkan lafazh Arab berharakat lengkap sesuai kasus Rafa'/Nashab/Jar + langkah kaidah.
  7. **Komparator Qira'at Mutawatir:** Perbandingan langsung dampak Qira'at Sab'ah terhadap I'rab & makna.
  8. **Bedah I'rab Bebas & Latihan Baca Suara:** Parser kaidah lokal (offline) siap terhubung ke endpoint opsional Cloudflare Workers AI (`worker/index.ts`), plus latihan pengucapan via mikrofon (`ar-SA`).
- **Pusat Referensi:** **24 Khilaf Al-Inshaf**, **Kamus Huruf Mughni al-Labib (16 grup / 64 fungsi)**, **Pohon 36 Bait Emas Alfiyyah**, dan **Pustaka 84 Kitab Syamilah**.
- **Flashcard FSRS v6 (`ts-fsrs`):** Jadwal ulang otomatis (*Lupa / Sulit / Baik / Mudah*) tersimpan di `localStorage`.
- **Profil, Gamifikasi & Utilitas:** **Gelar Santri**, **Daily Streak**, **Heatmap 90 Hari**, **Tes Penempatan (10 soal)**, **Ujian Akhir Level + Sertifikat Syahadah PNG**, **Backup/Restore JSON**, **Mode Gelap**, pilihan **Font Arab (`Amiri` / `Scheherazade New` / `IBM Plex Sans Arabic`)**, ukuran huruf (`A / A+ / A++`), kecepatan audio (`0.7× / 0.85× / 1.0×`), **Pencarian Global (`Ctrl+K`)**, dan **PWA Offline (`vite-plugin-pwa`)**.

## Pengembangan Lokal & Deploy Cloudflare Workers
```bash
npm install
npm run dev
npm run typecheck
npm run build
```
Siap deploy langsung ke **Cloudflare Workers Static Assets** via `wrangler.jsonc` (`dist/`).
