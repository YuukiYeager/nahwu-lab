# Nahwu Lab (مختبر النحو)

Aplikasi pembelajaran **Ilmu Nahwu interaktif** berbasis seluruh cakupan bab **Audah al-Masalik ila Alfiyyah Ibn Malik (Jilid 1–4)**, **Al-Inshaf fi Masa'il al-Khilaf (Bashrah vs Kufah)**, dan **61 kitab klasik Maktabah Syamilah** (`shamela.ws`, Kategori 31: النحو والصرف).

## Cakupan Kurikulum & Fitur
- **36 Modul Bab Nahwu Interaktif (3 Tingkatan):**
  - **Level 1 — Mubtadi' (10 Bab):** Kalam & Pembagian Kata, Mu'rab-Mabni & Tanda I'rab, Mubtada' & Khabar, Fa'il & Na'ibul Fa'il, Nakirah & 7 Ma'rifah, Dhamir & 'Alam, Isyarah & Maushul, Fi'il Muta'addi & Lazim, 20 Huruf Jar, Al-Idhafah (Ma'nawiyyah vs Lafzhiyyah).
  - **Level 2 — Mutawassith (13 Bab):** Nawasikh (Kana & Inna), Af'al al-Muqarabah & Ma al-Hijaziyyah, La an-Nafiyah lil-Jins, Zhanna (Ilgha' & Ta'liq) + A'lama (3 Maf'ul), Maf'ul li-Ajlih/Fih/Ma'ah, Al-Istitsna', Hal & Tamyiz, Kaidah 'Adad (1–1000) & Kam, Majrurat & Tawabi' Dasar, Na'at Sababi & 4 Badal, I'rab Mudhari', An Mudhmarah (Lam Juhud/Hatta/Fa' Sababiyyah), & 12 Adawat Syarth + 7 Kondisi Fa' Jaza'.
  - **Level 3 — Mutaqaddim (13 Bab):** Isytighal & Tanazu', Mamnu' min ash-Sharf, 7+7 Jumlah Mughni al-Labib, Manhaj Sibawayh & Ushul Khilaf, 'Amal Mashdar/Isim Fa'il/Maf'ul, Uslub Ta'ajjub & Ni'ma/Bi'sa, Nida'/Istighatsah/Nudbah/Tarkhim, Ikhtishash/Tahdzir/Ighra', Shifah Musyabbahah & Isim Tafdhil, Asma' al-Af'al & Nun Taukid, Law/Amma/Lawla/Lawma, Hikayah/Ta'nits/Maqshur-Mamdud/Jamak Taksir, & Tashghir/Nasab/Waqf/Imalah.
- **Arena Khilaf Nahwu (Al-Inshaf: Bashrah vs Kufah):** 12 perdebatan klasik utama lengkap dengan tokoh, dalil, perbandingan redaksi Arab, tarjih ulama, dampak praktis saat meng-i'rab, audio contoh, dan kuis cepat.
- **5 Mode Belajar Interaktif per Bab:** Matan & Kaidah + Khilaf Note, **Tap-to-I'rab** (dengan Mode Kitab Gundul & Audio `ar-SA`), **Lab Harakat**, **Pohon I'rab Visual** + **Susun Kalimat**, dan **Kuis Mini-Boss**.
- **Pustaka 61 Kitab Nahwu Syamilah:** Termasuk *Audah al-Masalik*, *Al-Inshaf*, *At-Tabyin*, *Masa'il Khilafiyyah*, *Asrar al-'Arabiyyah*, *Al-Ajurrumiyyah*, *Mutammimah*, *Qatr an-Nada*, *Syudzur adz-Dzahab*, *Al-Mufashshal*, *Syarh Ibn Ya'isy*, *Alfiyyah Ibn Malik*, *Syarh Ibn 'Aqil*, *Syarh al-Asymuni*, *Hasyiyah ash-Shabban*, *Tashil al-Fawa'id*, *Mughni al-Labib*, *Ham' al-Hawami'*, *Al-Kitab Sibawayh*, *Al-Iqtirah*, *An-Nahw al-Wafi*, dll.

## Pengembangan Lokal & Deploy Cloudflare Workers
```bash
npm install
npm run dev
npm run build
```
Siap deploy langsung ke **Cloudflare Workers Static Assets** via `wrangler.jsonc` (`dist/`).
