# Nahwu Lab (مختبر النحو) — Edisi Ensiklopedia Syamilah

Aplikasi pembelajaran **Ilmu Nahwu interaktif dan ensiklopedis** yang merangkum seluruh cakupan bab **Audah al-Masalik ila Alfiyyah Ibn Malik (Jilid 1–4)**, **Al-Inshaf fi Masa'il al-Khilaf (Bashrah vs Kufah)**, **Mughni al-Labib**, **Al-Kitab Sibawayh**, I'rab Al-Qur'an terverifikasi, serta **84 kitab klasik Maktabah Syamilah** (`shamela.ws`, Kategori 31: النحو والصرف & إعراب القرآن).

## Cakupan Kurikulum & Fitur Utama
- **36 Modul Bab Nahwu Ensiklopedis (3 Tingkatan — 100% Dilengkapi Dossier Mendalam):**
  - **Level 1 — Mubtadi' (10 Bab):** Kalam & Pembagian Kata, Mu'rab-Mabni & Tanda I'rab, Mubtada' & Khabar, Fa'il & Na'ibul Fa'il, Nakirah & 7 Ma'rifah, Dhamir & 'Alam, Isyarah & Maushul, Fi'il Muta'addi & Lazim, 20 Huruf Jar, Al-Idhafah (Ma'nawiyyah vs Lafzhiyyah).
  - **Level 2 — Mutawassith (13 Bab):** Nawasikh (Kana & Inna), Af'al al-Muqarabah & Ma al-Hijaziyyah, La an-Nafiyah lil-Jins, Zhanna (Ilgha' & Ta'liq) + A'lama (3 Maf'ul), Maf'ul li-Ajlih/Fih/Ma'ah, Al-Istitsna', Hal & Tamyiz, Kaidah 'Adad (1–1000) & Kam, Majrurat & Tawabi' Dasar, Na'at Sababi & 4 Badal, I'rab Mudhari', An Mudhmarah (Lam Juhud/Hatta/Fa' Sababiyyah), & 12 Adawat Syarth + 7 Kondisi Fa' Jaza'.
  - **Level 3 — Mutaqaddim (13 Bab):** Isytighal & Tanazu', Mamnu' min ash-Sharf, 7+7 Jumlah Mughni al-Labib & Adab al-Mu'rib, Manhaj Sibawayh & Ushul Khilaf, 'Amal Mashdar/Isim Fa'il/Maf'ul, Uslub Ta'ajjub & Ni'ma/Bi'sa, Nida'/Istighatsah/Nudbah/Tarkhim, Ikhtishash/Tahdzir/Ighra', Shifah Musyabbahah & Isim Tafdhil, Asma' al-Af'al & Nun Taukid, Law/Amma/Lawla/Lawma, Hikayah/Ta'nits/Maqshur-Mamdud/Jamak Taksir, & Tashghir/Nasab/Waqf/Ha' as-Sakt.
  - **Setiap Bab Memuat:** Komparasi definisi lintas kitab, matriks kaidah & syarat lengkap, nash verbatim Syamilah + tautan halaman langsung, pengecualian & dialek kabilah Arab (*Lughat*), kesalahan umum pelajar, tips baca kitab gundul, **Tap-to-I'rab** (Mode Gundul & Audio `ar-SA`), **Lab Harakat**, **Pohon I'rab Visual**, **Susun Kalimat**, dan **Kuis Mini-Boss**.
- **Kamus Huruf & Partikel Multi-Makna (*Mughni al-Labib*):** 16 kelompok partikel krusial (`مَا، لَا، إِنْ/إِنَّ، أَنْ/أَنَّ، اللَّام، الْوَاو، الْفَاء، مِنْ، حَتَّى، إِذَا/إِذْ، لَمَّا، قَدْ، الْبَاء/عَلَى، أَيّ، أَوْ/أَمْ/بَلْ، مُذْ/مُنْذُ`) mencakup **64 fungsi I'rab** beserta trik cepat membedakannya.
- **Arena Khilaf Nahwu (*Al-Inshaf*: Bashrah vs Kufah):** **24 perdebatan klasik utama** dengan nash verbatim, tokoh, dalil, tarjih ulama, dampak praktis saat meng-i'rab, audio contoh, dan kuis pemahaman.
- **Kartu Hafalan Interaktif (Flashcard Drill):** 76 kartu hafalan otomatis dari seluruh matan 36 bab, 24 khilaf, dan 16 grup partikel dengan antrean *spaced-review*.
- **Pustaka 84 Kitab Nahwu & I'rab Qur'an Syamilah:** Katalog terverifikasi dengan filter level, jenis kitab, dan tautan baca langsung ke `shamela.ws`.
- **Responsif & Optimal Multi-Perangkat:** Code-splitting `React.lazy` & dynamic level imports, **Mode Gelap (Dark Mode)**, pengatur ukuran teks Arab (`A / A+ / A++`), pencarian global instan (`Ctrl+K`), dan **Mobile Bottom Navigation Bar**.

## Pengembangan Lokal & Deploy Cloudflare Workers
```bash
npm install
npm run dev
npm run build
```
Siap deploy langsung ke **Cloudflare Workers Static Assets** via `wrangler.jsonc` (`dist/`).
