export type DrillCategory =
  | 'mix'
  | 'asmaul-khamsah'
  | 'jamak-muannats'
  | 'mamnu'
  | 'afalul-khamsah'
  | 'mutal-majzum'
  | 'adad';

export interface SpeedDrillQuestion {
  id: string;
  category: Exclude<DrillCategory, 'mix'>;
  promptAr: string;
  hintId: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  diagnosisId: string;
}

export const DRILL_CATEGORY_LABELS: Record<DrillCategory, string> = {
  mix: 'Campuran',
  'asmaul-khamsah': 'Asma’ul Khamsah',
  'jamak-muannats': 'Jamak Mu’annats',
  mamnu: 'Mamnu’ ash-Sharf',
  'afalul-khamsah': 'Af’alul Khamsah',
  'mutal-majzum': 'Mu’tal Majzum',
  adad: '‘Adad & Ma’dud',
};

export const SPEED_DRILL_BANK: SpeedDrillQuestion[] = [
  // Asma'ul Khamsah (7)
  { id: 'ak-1', category: 'asmaul-khamsah', promptAr: 'جَاءَ _____ إِلَى الْمَسْجِدِ', hintId: 'Fa’il (Marfu’)', options: ['أَبُوكَ', 'أَبَاكَ', 'أَبِيكَ'], correctIndex: 0, diagnosisId: 'Asma’ul Khamsah rafa’ dengan Waw (أَبُوكَ).' },
  { id: 'ak-2', category: 'asmaul-khamsah', promptAr: 'أَحْبَبْتُ _____ لِصِدْقِهِ', hintId: 'Maf’ul Bih (Manshub)', options: ['أَخُوكَ', 'أَخَاكَ', 'أَخِيكَ'], correctIndex: 1, diagnosisId: 'Asma’ul Khamsah nashab dengan Alif (أَخَاكَ).' },
  { id: 'ak-3', category: 'asmaul-khamsah', promptAr: 'سَلَّمْتُ عَلَى _____', hintId: 'Setelah Huruf Jar', options: ['حَمُوكَ', 'حَمَاكَ', 'حَمِيكَ'], correctIndex: 2, diagnosisId: 'Asma’ul Khamsah jar dengan Ya (حَمِيكَ).' },
  { id: 'ak-4', category: 'asmaul-khamsah', promptAr: 'إِنَّ _____ ذُو عِلْمٍ', hintId: 'Isim Inna (Manshub)', options: ['أَبُوهُ', 'أَبَاهُ', 'أَبِيهِ'], correctIndex: 1, diagnosisId: 'Isim Inna manshub → pakai Alif (أَبَاهُ).' },
  { id: 'ak-5', category: 'asmaul-khamsah', promptAr: 'كَانَ _____ رَجُلًا صَالِحًا', hintId: 'Isim Kana (Marfu’)', options: ['أَخُوهُ', 'أَخَاهُ', 'أَخِيهِ'], correctIndex: 0, diagnosisId: 'Isim Kana marfu’ → pakai Waw (أَخُوهُ).' },
  { id: 'ak-6', category: 'asmaul-khamsah', promptAr: 'مَا لِـ_____ إلَّا الْحَقُّ', hintId: 'Majrur dengan Lam', options: ['فُوكَ', 'فَاكَ', 'فِيكَ'], correctIndex: 2, diagnosisId: 'فُو (mulut) ketika majrur berubah menjadi فِيكَ (dengan Ya).' },
  { id: 'ak-7', category: 'asmaul-khamsah', promptAr: 'نَظَرْتُ إِلَى _____ عِلْمٍ', hintId: 'Majrur dengan إِلَى', options: ['ذُو', 'ذَا', 'ذِي'], correctIndex: 2, diagnosisId: 'ذُو (pemilik) ketika majrur menjadi ذِي.' },

  // Jamak Mu'annats Salim (7)
  { id: 'jm-1', category: 'jamak-muannats', promptAr: 'رَأَيْتُ _____ فِي الْفَصْلِ', hintId: 'Maf’ul Bih (Manshub)', options: ['الطَّالِبَاتَ', 'الطَّالِبَاتِ', 'الطَّالِبَاتُ'], correctIndex: 1, diagnosisId: 'Jamak Mu’annats Salim nashab dengan KASRAH, bukan fathah!' },
  { id: 'jm-2', category: 'jamak-muannats', promptAr: 'إِنَّ _____ صَابِرَاتٌ', hintId: 'Isim Inna (Manshub)', options: ['الْمُسْلِمَاتُ', 'الْمُسْلِمَاتَ', 'الْمُسْلِمَاتِ'], correctIndex: 2, diagnosisId: 'Isim Inna manshub → tanda nashab Jamak Mu’annats adalah Kasrah.' },
  { id: 'jm-3', category: 'jamak-muannats', promptAr: 'خَلَقَ اللَّهُ _____', hintId: 'Maf’ul Bih (Manshub)', options: ['السَّمَاوَاتِ', 'السَّمَاوَاتَ', 'السَّمَاوَاتُ'], correctIndex: 0, diagnosisId: 'Kasrah niyabah menggantikan fathah pada Jamak Mu’annats Salim.' },
  { id: 'jm-4', category: 'jamak-muannats', promptAr: 'حَضَرَتْ _____', hintId: 'Fa’il (Marfu’)', options: ['الْمُعَلِّمَاتُ', 'الْمُعَلِّمَاتِ', 'الْمُعَلِّمَاتَ'], correctIndex: 0, diagnosisId: 'Rafa’ Jamak Mu’annats Salim memakai Dhammah.' },
  { id: 'jm-5', category: 'jamak-muannats', promptAr: 'أَكْرَمَ الْمُدِيرُ _____', hintId: 'Maf’ul Bih (Manshub)', options: ['النَّاجِحَاتُ', 'النَّاجِحَاتَ', 'النَّاجِحَاتِ'], correctIndex: 2, diagnosisId: 'Hati-hati jebakan fathah! Wajib النَّاجِحَاتِ.' },
  { id: 'jm-6', category: 'jamak-muannats', promptAr: 'مَرَرْتُ بِـ_____', hintId: 'Majrur dengan Ba’', options: ['الْفَتَيَاتِ', 'الْفَتَيَاتَ', 'الْفَتَيَاتُ'], correctIndex: 0, diagnosisId: 'Tanda jar Jamak Mu’annats Salim adalah Kasrah.' },
  { id: 'jm-7', category: 'jamak-muannats', promptAr: 'لَا تَسْمَعْ _____ السُّوءِ', hintId: 'Maf’ul Bih (Manshub)', options: ['كَلِمَاتَ', 'كَلِمَاتِ', 'كَلِمَاتُ'], correctIndex: 1, diagnosisId: 'Maf’ul bih jamak mu’annats salim → kasrah.' },

  // Mamnu' min ash-Sharf (7)
  { id: 'mm-1', category: 'mamnu', promptAr: 'صَلَّيْتُ فِي _____ كَثِيرَةٍ', hintId: 'Majrur (tanpa ال/idhafah)', options: ['مَسَاجِدَ', 'مَسَاجِدٍ', 'مَسَاجِدِ'], correctIndex: 0, diagnosisId: 'Shighat Muntahal Jumu’ majrur dengan Fathah tanpa tanwin!' },
  { id: 'mm-2', category: 'mamnu', promptAr: 'سَلَّمْتُ عَلَى _____', hintId: 'Nama non-Arab (‘alam ‘ajami)', options: ['إِبْرَاهِيمٍ', 'إِبْرَاهِيمَ', 'إِبْرَاهِيمِ'], correctIndex: 1, diagnosisId: 'إِبْرَاهِيم mamnu’ min ash-sharf → majrur dengan Fathah.' },
  { id: 'mm-3', category: 'mamnu', promptAr: 'ذَهَبْتُ إِلَى _____', hintId: 'Majrur (tanpa ال)', options: ['مَدَارِسَ', 'مَدَارِسٍ', 'مَدَارِسِ'], correctIndex: 0, diagnosisId: 'Pola مَفَاعِل majrur dengan Fathah tanpa tanwin.' },
  { id: 'mm-4', category: 'mamnu', promptAr: 'صَلَّيْتُ فِي _____ الْقَرْيَةِ', hintId: 'Mudhaf (bersambung idhafah!)', options: ['مَسَاجِدَ', 'مَسَاجِدِ', 'مَسَاجِدٍ'], correctIndex: 1, diagnosisId: 'Jebakan! Jika Mamnu’ diberi ال atau diidhafahkan, jar-nya kembali Kasrah (مَسَاجِدِ).' },
  { id: 'mm-5', category: 'mamnu', promptAr: 'أَعْطَيْتُ الْكِتَابَ لِـ_____', hintId: 'Nama wazan fi’il (أَفْعَل)', options: ['أَحْمَدَ', 'أَحْمَدٍ', 'أَحْمَدِ'], correctIndex: 0, diagnosisId: 'أَحْمَد mamnu’ min ash-sharf (‘alam + waznul fi’il) → Fathah.' },
  { id: 'mm-6', category: 'mamnu', promptAr: 'تَعَلَّمْتُ مِنْ _____ كِبَارٍ', hintId: 'Alif ta’nits mamdudah', options: ['عُلَمَاءٍ', 'عُلَمَاءِ', 'عُلَمَاءَ'], correctIndex: 2, diagnosisId: 'عُلَمَاء berakhiran alif ta’nits mamdudah → majrur dengan Fathah.' },
  { id: 'mm-7', category: 'mamnu', promptAr: 'هٰذَا أَفْضَلُ مِنْ _____', hintId: 'Sifat wazan أَفْعَل', options: ['أَكْبَرَ', 'أَكْبَرٍ', 'أَكْبَرِ'], correctIndex: 0, diagnosisId: 'Wazan أَفْعَل majrur dengan Fathah tanpa tanwin.' },

  // Af'alul Khamsah (7)
  { id: 'af-1', category: 'afalul-khamsah', promptAr: 'الطُّلَّابُ لَنْ _____ الْيَوْمَ', hintId: 'Setelah ‘āmil nashab لَنْ', options: ['يَذْهَبُونَ', 'يَذْهَبُوا', 'يَذْهَبُ'], correctIndex: 1, diagnosisId: 'Af’alul Khamsah nashab dengan membuang Nun (hadzfun nun).' },
  { id: 'af-2', category: 'afalul-khamsah', promptAr: 'أَنْتُمْ _____ الدَّرْسَ', hintId: 'Marfu’ (tanpa nashib/jazim)', options: ['تَفْهَمُونَ', 'تَفْهَمُوا', 'تَفْهَمُ'], correctIndex: 0, diagnosisId: 'Ketika rafa’, Af’alul Khamsah mempertahankan Nun (tsubutun nun).' },
  { id: 'af-3', category: 'afalul-khamsah', promptAr: 'لَمْ _____ صَلَاتَكُمَا', hintId: 'Setelah لَمْ (Mutsanna)', options: ['تَتْرُكَانِ', 'تَتْرُكَا', 'تَتْرُكْ'], correctIndex: 1, diagnosisId: 'Majzum dengan membuang Nun → تَتْرُكَا.' },
  { id: 'af-4', category: 'afalul-khamsah', promptAr: 'يَا فَاطِمَةُ، لَا _____ الْعِلْمَ', hintId: 'Laa Nahiyah (Ya Mukhathabah)', options: ['تَنْسَيْنَ', 'تَنْسَيِ', 'تَنْسِي'], correctIndex: 2, diagnosisId: 'Majzum pada Ya Mukhathabah → buang Nun menjadi تَنْسِي.' },
  { id: 'af-5', category: 'afalul-khamsah', promptAr: 'أُرِيدُ أَنْ _____ مَعًا', hintId: 'Setelah أَنْ (Mutsanna)', options: ['تَنْجَحَانِ', 'تَنْجَحَا', 'تَنْجَحُ'], correctIndex: 1, diagnosisId: 'Nashab oleh أَنْ membuang Nun.' },
  { id: 'af-6', category: 'afalul-khamsah', promptAr: 'الطَّالِبَاتُ لَنْ _____', hintId: 'Jebakan Nun Niswah!', options: ['يَذْهَبْنَ', 'يَذْهَبُوا', 'يَذْهَبَا'], correctIndex: 0, diagnosisId: 'Jebakan! Nun Niswah (يَذْهَبْنَ) bukan Af’alul Khamsah; ia MABNI sukun.' },
  { id: 'af-7', category: 'afalul-khamsah', promptAr: 'كَيْ _____ النَّجَاحَ', hintId: 'Setelah كَيْ (Jamak)', options: ['تَنَالُونَ', 'تَنَالُوا', 'تَنَالُ'], correctIndex: 1, diagnosisId: 'كَيْ menashabkan Af’alul Khamsah dengan membuang Nun.' },

  // Fi'il Mu'tal Majzum (7)
  { id: 'mt-1', category: 'mutal-majzum', promptAr: 'لَمْ _____ الْوَلَدُ إِلَى الشَّرِّ', hintId: 'Asal: يَدْعُو', options: ['يَدْعُو', 'يَدْعُ', 'يَدْعَا'], correctIndex: 1, diagnosisId: 'Jazm fi’il mu’tal akhir membuang huruf Waw → يَدْعُ.' },
  { id: 'mt-2', category: 'mutal-majzum', promptAr: 'لَا _____ إِلَّا اللَّهَ', hintId: 'Asal: تَخْشَى', options: ['تَخْشَى', 'تَخْشُ', 'تَخْشَ'], correctIndex: 2, diagnosisId: 'Jazm mu’tal alif membuang Alif & mempertahankan fathah → تَخْشَ.' },
  { id: 'mt-3', category: 'mutal-majzum', promptAr: 'لَمْ _____ الْكُرَةَ بَعِيدًا', hintId: 'Asal: يَرْمِي', options: ['يَرْمِي', 'يَرْمِ', 'يَرْمَ'], correctIndex: 1, diagnosisId: 'Jazm mu’tal ya membuang Ya & mempertahankan kasrah → يَرْمِ.' },
  { id: 'mt-4', category: 'mutal-majzum', promptAr: 'وَلَا _____ فِي الْأَرْضِ مَرَحًا', hintId: 'Asal: تَمْشِي', options: ['تَمْشِ', 'تَمْشِي', 'تَمْشَ'], correctIndex: 0, diagnosisId: 'Laa Nahiyah menjazmkan تَمْشِي → buang Ya (QS. Luqman: 18).' },
  { id: 'mt-5', category: 'mutal-majzum', promptAr: 'لَمْ _____ الصَّدِيقُ بَعْدُ', hintId: 'Asal: يَأْتِي', options: ['يَأْتِ', 'يَأْتِي', 'يَأْتُ'], correctIndex: 0, diagnosisId: 'Jazm dengan hadzfu harfil ‘illah (Ya).' },
  { id: 'mt-6', category: 'mutal-majzum', promptAr: 'لَا _____ بِالسُّوءِ', hintId: 'Asal: تَقْضِي', options: ['تَقْضِي', 'تَقْضُ', 'تَقْضِ'], correctIndex: 2, diagnosisId: 'Buang Ya di akhir saat majzum → تَقْضِ.' },
  { id: 'mt-7', category: 'mutal-majzum', promptAr: 'لَمْ _____ أَحَدًا يَكْذِبُ', hintId: 'Asal: يَرَى', options: ['يَرَى', 'يَرَ', 'يَرِ'], correctIndex: 1, diagnosisId: 'Buang alif lazimah saat majzum → يَرَ.' },

  // 'Adad & Ma'dud (7)
  { id: 'ad-1', category: 'adad', promptAr: 'اشْتَرَيْتُ _____ كُتُبٍ', hintId: 'كِتَاب mudzakkar (3–10 berlawanan!)', options: ['ثَلَاثَ', 'ثَلَاثَةَ', 'ثَلَاثَةٌ'], correctIndex: 1, diagnosisId: 'Bilangan 3–10 berlawanan jenis dengan mufrad ma’dud (كِتَاب mudzakkar → ثَلَاثَةَ mu’annats).' },
  { id: 'ad-2', category: 'adad', promptAr: 'فِي الْفَصْلِ خَمْسَةُ _____', hintId: 'Ma’dud 3–10', options: ['طَالِبٍ', 'طَالِبًا', 'طُلَّابٍ'], correctIndex: 2, diagnosisId: 'Ma’dud 3–10 wajib JAMAK MAJRUR (طُلَّابٍ).' },
  { id: 'ad-3', category: 'adad', promptAr: 'رَأَيْتُ أَحَدَ عَشَرَ _____', hintId: 'Ma’dud 11–99', options: ['كَوْكَبًا', 'كَوَاكِبَ', 'كَوْكَبٍ'], correctIndex: 0, diagnosisId: 'Ma’dud 11–99 wajib MUFRAD MANSHUB (كَوْكَبًا).' },
  { id: 'ad-4', category: 'adad', promptAr: 'جَاءَتْ _____ طَالِبَاتٍ', hintId: 'طَالِبَة mu’annats (3–10 berlawanan!)', options: ['أَرْبَعُ', 'أَرْبَعَةُ', 'أَرْبَعَ'], correctIndex: 0, diagnosisId: 'طَالِبَة mu’annats → bilangannya mudzakkar tanpa ta marbuta (أَرْبَعُ).' },
  { id: 'ad-5', category: 'adad', promptAr: 'عِنْدِي عِشْرُونَ _____', hintId: 'Ma’dud 20 (11–99)', options: ['دِرْهَمًا', 'دِرْهَمٍ', 'دَرَاهِمَ'], correctIndex: 0, diagnosisId: 'Setelah 20 (rentang 11–99), ma’dud wajib mufrad manshub.' },
  { id: 'ad-6', category: 'adad', promptAr: 'قَرَأْتُ مِائَةَ _____', hintId: 'Ma’dud 100 & 1000', options: ['صَفْحَةٍ', 'صَفْحَةً', 'صَفَحَاتٍ'], correctIndex: 0, diagnosisId: 'Ma’dud 100 & 1000 wajib MUFRAD MAJRUR (صَفْحَةٍ).' },
  { id: 'ad-7', category: 'adad', promptAr: 'اِثْنَا عَشَرَ _____', hintId: 'Ma’dud 12', options: ['شَهْرًا', 'شُهُورٍ', 'شَهْرٍ'], correctIndex: 0, diagnosisId: 'Ma’dud 12 selalu mufrad manshub (QS. At-Taubah: 36).' },
];
