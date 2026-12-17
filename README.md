# Nahwu Lab (مختبر النحو)

Aplikasi pembelajaran **Ilmu Nahwu interaktif** 3 tingkatan (*Mubtadi'*, *Mutawassith*, *Mutaqaddim*) yang bersumber dari kitab-kitab klasik **Maktabah Syamilah** (`shamela.ws`, kategori 31: النحو والصرف) dan analisis I'rab Al-Qur'an terverifikasi.

## Fitur Interaktif
- **Kurikulum 3 Level (12 Modul Lengkap):**
  - **Level 1 — Mubtadi' (Pemula):** *Al-Ajurrumiyyah*, *Mutammimah al-Ajurrumiyyah*, *Hasyiyah al-Ajurrumiyyah*, *Al-Hudud*, *Al-Muqaddimah al-Jazuliyyah*.
  - **Level 2 — Mutawassith (Menengah):** *Qatr an-Nada*, *Syudzur adz-Dzahab*, *Al-Kafiyah*, *At-Takhmir*, *Syarh al-Muqaddimah al-Muhassibah*.
  - **Level 3 — Mutaqaddim (Lanjut):** *Alfiyyah Ibn Malik*, *Syarh Ibn 'Aqil*, *Audah al-Masalik*, *Syarh al-Asymuni*, *Hasyiyah ash-Shabban*, *Mughni al-Labib*, *Qawa'id al-I'rab*, *Al-Kitab (Sibawayh)*, *Masa'il Khilafiyyah*.
- **Tap-to-I'rab:** Klik kata Arab mana saja untuk melihat jabatan Nahwu, tanda I'rab, hubungan `'Amil`, redaksi I'rab klasik, dan pelafalan audio (`ar-SA`), lengkap dengan **Mode Kitab Gundul** (toggle harakat).
- **Lab Harakat:** Simulasi menebak dan memasang harakat akhir pada kata gundul dengan umpan balik kaidah & tautan sumber Syamilah.
- **Pohon I'rab Visual (*Syajarah Nahwiyyah*):** Diagram struktur kalimat klik-interaktif.
- **Susun Kalimat (*Tarkib Builder*) & Kuis Mini-Boss:** Gamifikasi XP dan progres tersimpan otomatis di `localStorage`.
- **Pustaka Kitab Syamilah:** Katalog 37 kitab Nahwu terverifikasi dari Maktabah Syamilah lengkap dengan pencarian, filter level/kategori, dan tautan langsung ke `shamela.ws`.

## Pengembangan Lokal
```bash
npm install
npm run dev
```

## Deploy ke Cloudflare Workers (Workers Static Assets)
Repository ini sudah dilengkapi `wrangler.jsonc` untuk **Cloudflare Workers Static Assets** (`dist/`):
1. Buka Cloudflare Dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. Pilih `YuukiYeager/nahwu-lab`.
3. Build command: `npm run build`, Deploy directory / Assets: `dist` (otomatis terbaca dari `wrangler.jsonc`).
