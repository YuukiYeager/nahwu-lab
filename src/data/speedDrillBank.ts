export type DrillCategory =
  | 'mix'
  | 'asmaul-khamsah'
  | 'jamak-muannats'
  | 'mamnu'
  | 'afalul-khamsah'
  | 'mutal-majzum'
  | 'adad'
  | 'idhafah'
  | 'naat'
  | 'badal'
  | 'taukid'
  | 'athaf'
  | 'maful-maahu'
  | 'hal-tamyiz'
  | 'nawasikh'
  | 'istitsna'
  | 'nida';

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
  idhafah: 'Idhafah',
  naat: 'Na’at / Shifah',
  badal: 'Badal',
  taukid: 'Taukid',
  athaf: '‘Athaf',
  'maful-maahu': 'Maf’ul Ma’ahu',
  'hal-tamyiz': 'Hal & Tamyiz',
  nawasikh: 'Nawasikh',
  istitsna: 'Istitsna',
  nida: 'Nida’ / Munada',
};

export const SPEED_DRILL_BANK: SpeedDrillQuestion[] = [
  // Asma'ul Khamsah (7)
  { id: 'ak-1', category: 'asmaul-khamsah', promptAr: 'جَاءَ _____ إِلَى الْمَسْجِدِ', hintId: 'Fa’il (Marfu’)', options: ['أَبُوكَ', 'أَبَاكَ', 'أَبِيكَ'], correctIndex: 0, diagnosisId: 'Asma’ul Khamsah rafa’ dengan Waw (أَبُوكَ).' },
  { id: 'ak-2', category: 'asmaul-khamsah', promptAr: 'أَحْبَبْتُ _____ لِصِدْقِهِ', hintId: 'Maf’ul Bih (Manshub)', options: ['أَخُوكَ', 'أَخَاكَ', 'أَخِيكَ'], correctIndex: 1, diagnosisId: 'Asma’ul Khamsah nashab dengan Alif (أَخَاكَ).' },
  { id: 'ak-3', category: 'asmaul-khamsah', promptAr: 'سَلَّمْتُ عَلَى _____', hintId: 'Setelah Huruf Jar', options: ['حَمُوكَ', 'حَمَاكَ', 'حَمِيكَ'], correctIndex: 2, diagnosisId: 'Asma’ul Khamsah jar dengan Ya (حَمِيكَ).' },
  { id: 'ak-4', category: 'asmaul-khamsah', promptAr: 'إِنَّ _____ ذُو عِلْمٍ', hintId: 'Isim Inna (Manshub)', options: ['أَبُوهُ', 'أَبَاهُ', 'أَبِيهِ'], correctIndex: 1, diagnosisId: 'Isim Inna manshub → pakai Alif (أَبَاهُ).' },
  { id: 'ak-5', category: 'asmaul-khamsah', promptAr: 'كَانَ _____ رَجُلًا صَالِحًا', hintId: 'Isim Kana (Marfu’)', options: ['أَخُوهُ', 'أَخَاهُ', 'أَخِيهِ'], correctIndex: 0, diagnosisId: 'Isim Kana marfu’ → pakai Waw (أَخُوهُ).' },
  { id: 'ak-6', category: 'asmaul-khamsah', promptAr: 'مَا لِـ_____ إلَّا الْحَقُّ', hintId: 'Majrur dengan Lam', options: ['فُوكَ', 'فَاكَ', 'فِيكَ'], correctIndex: 2, diagnosisId: 'فُو ketika majrur berubah menjadi فِيكَ (dengan Ya).' },
  { id: 'ak-7', category: 'asmaul-khamsah', promptAr: 'نَظَرْتُ إِلَى _____ عِلْمٍ', hintId: 'Majrur dengan إِلَى', options: ['ذُو', 'ذَا', 'ذِي'], correctIndex: 2, diagnosisId: 'ذُو ketika majrur menjadi ذِي.' },

  // Jamak Mu'annats Salim (7)
  { id: 'jm-1', category: 'jamak-muannats', promptAr: 'رَأَيْتُ _____ فِي الْفَصْلِ', hintId: 'Maf’ul Bih (Manshub)', options: ['الطَّالِبَاتَ', 'الطَّالِبَاتِ', 'الطَّالِبَاتُ'], correctIndex: 1, diagnosisId: 'Jamak Mu’annats Salim nashab dengan KASRAH.' },
  { id: 'jm-2', category: 'jamak-muannats', promptAr: 'إِنَّ _____ صَابِرَاتٌ', hintId: 'Isim Inna (Manshub)', options: ['الْمُسْلِمَاتُ', 'الْمُسْلِمَاتَ', 'الْمُسْلِمَاتِ'], correctIndex: 2, diagnosisId: 'Isim Inna manshub → tanda nashab Jamak Mu’annats adalah Kasrah.' },
  { id: 'jm-3', category: 'jamak-muannats', promptAr: 'خَلَقَ اللَّهُ _____', hintId: 'Maf’ul Bih (Manshub)', options: ['السَّمَاوَاتِ', 'السَّمَاوَاتَ', 'السَّمَاوَاتُ'], correctIndex: 0, diagnosisId: 'Kasrah niyabah menggantikan fathah pada Jamak Mu’annats Salim.' },
  { id: 'jm-4', category: 'jamak-muannats', promptAr: 'حَضَرَتْ _____', hintId: 'Fa’il (Marfu’)', options: ['الْمُعَلِّمَاتُ', 'الْمُعَلِّمَاتِ', 'الْمُعَلِّمَاتَ'], correctIndex: 0, diagnosisId: 'Rafa’ Jamak Mu’annats Salim memakai Dhammah.' },
  { id: 'jm-5', category: 'jamak-muannats', promptAr: 'أَكْرَمَ الْمُدِيرُ _____', hintId: 'Maf’ul Bih (Manshub)', options: ['النَّاجِحَاتُ', 'النَّاجِحَاتَ', 'النَّاجِحَاتِ'], correctIndex: 2, diagnosisId: 'Wajib النَّاجِحَاتِ (kasrah niyabah).' },
  { id: 'jm-6', category: 'jamak-muannats', promptAr: 'مَرَرْتُ بِـ_____', hintId: 'Majrur dengan Ba’', options: ['الْفَتَيَاتِ', 'الْفَتَيَاتَ', 'الْفَتَيَاتُ'], correctIndex: 0, diagnosisId: 'Tanda jar Jamak Mu’annats Salim adalah Kasrah.' },
  { id: 'jm-7', category: 'jamak-muannats', promptAr: 'لَا تَسْمَعْ _____ السُّوءِ', hintId: 'Maf’ul Bih (Manshub)', options: ['كَلِمَاتَ', 'كَلِمَاتِ', 'كَلِمَاتُ'], correctIndex: 1, diagnosisId: 'Maf’ul bih jamak mu’annats salim → kasrah.' },

  // Mamnu' min ash-Sharf (7)
  { id: 'mm-1', category: 'mamnu', promptAr: 'صَلَّيْتُ فِي _____ كَثِيرَةٍ', hintId: 'Majrur (tanpa ال/idhafah)', options: ['مَسَاجِدَ', 'مَسَاجِدٍ', 'مَسَاجِدِ'], correctIndex: 0, diagnosisId: 'Shighat Muntahal Jumu’ majrur dengan Fathah tanpa tanwin.' },
  { id: 'mm-2', category: 'mamnu', promptAr: 'سَلَّمْتُ عَلَى _____', hintId: 'Nama non-Arab (‘alam ‘ajami)', options: ['إِبْرَاهِيمٍ', 'إِبْرَاهِيمَ', 'إِبْرَاهِيمِ'], correctIndex: 1, diagnosisId: 'إِبْرَاهِيم mamnu’ min ash-sharf → majrur dengan Fathah.' },
  { id: 'mm-3', category: 'mamnu', promptAr: 'ذَهَبْتُ إِلَى _____', hintId: 'Majrur (tanpa ال)', options: ['مَدَارِسَ', 'مَدَارِسٍ', 'مَدَارِسِ'], correctIndex: 0, diagnosisId: 'Pola مَفَاعِل majrur dengan Fathah tanpa tanwin.' },
  { id: 'mm-4', category: 'mamnu', promptAr: 'صَلَّيْتُ فِي _____ الْقَرْيَةِ', hintId: 'Mudhaf (bersambung idhafah!)', options: ['مَسَاجِدَ', 'مَسَاجِدِ', 'مَسَاجِدٍ'], correctIndex: 1, diagnosisId: 'Jika Mamnu’ diidhafahkan atau ber-ال, jar-nya kembali Kasrah (مَسَاجِدِ).' },
  { id: 'mm-5', category: 'mamnu', promptAr: 'أَعْطَيْتُ الْكِتَابَ لِـ_____', hintId: 'Nama wazan fi’il (أَفْعَل)', options: ['أَحْمَدَ', 'أَحْمَدٍ', 'أَحْمَدِ'], correctIndex: 0, diagnosisId: 'أَحْمَد mamnu’ min ash-sharf → majrur dengan Fathah.' },
  { id: 'mm-6', category: 'mamnu', promptAr: 'تَعَلَّمْتُ مِنْ _____ كِبَارٍ', hintId: 'Alif ta’nits mamdudah', options: ['عُلَمَاءٍ', 'عُلَمَاءِ', 'عُلَمَاءَ'], correctIndex: 2, diagnosisId: 'عُلَمَاء berakhiran alif ta’nits mamdudah → Fathah.' },
  { id: 'mm-7', category: 'mamnu', promptAr: 'هٰذَا أَفْضَلُ مِنْ _____', hintId: 'Sifat wazan أَفْعَل', options: ['أَكْبَرَ', 'أَكْبَرٍ', 'أَكْبَرِ'], correctIndex: 0, diagnosisId: 'Wazan أَفْعَل majrur dengan Fathah tanpa tanwin.' },

  // Af'alul Khamsah (7)
  { id: 'af-1', category: 'afalul-khamsah', promptAr: 'الطُّلَّابُ لَنْ _____ الْيَوْمَ', hintId: 'Setelah لَنْ', options: ['يَذْهَبُونَ', 'يَذْهَبُوا', 'يَذْهَبُ'], correctIndex: 1, diagnosisId: 'Af’alul Khamsah nashab dengan membuang Nun.' },
  { id: 'af-2', category: 'afalul-khamsah', promptAr: 'أَنْتُمْ _____ الدَّرْسَ', hintId: 'Marfu’', options: ['تَفْهَمُونَ', 'تَفْهَمُوا', 'تَفْهَمُ'], correctIndex: 0, diagnosisId: 'Ketika rafa’, Af’alul Khamsah mempertahankan Nun.' },
  { id: 'af-3', category: 'afalul-khamsah', promptAr: 'لَمْ _____ صَلَاتَكُمَا', hintId: 'Setelah لَمْ (Mutsanna)', options: ['تَتْرُكَانِ', 'تَتْرُكَا', 'تَتْرُكْ'], correctIndex: 1, diagnosisId: 'Majzum dengan membuang Nun → تَتْرُكَا.' },
  { id: 'af-4', category: 'afalul-khamsah', promptAr: 'يَا فَاطِمَةُ، لَا _____ الْعِلْمَ', hintId: 'Laa Nahiyah', options: ['تَنْسَيْنَ', 'تَنْسَيِ', 'تَنْسِي'], correctIndex: 2, diagnosisId: 'Majzum pada Ya Mukhathabah → تَنْسِي.' },
  { id: 'af-5', category: 'afalul-khamsah', promptAr: 'أُرِيدُ أَنْ _____ مَعًا', hintId: 'Setelah أَنْ', options: ['تَنْجَحَانِ', 'تَنْجَحَا', 'تَنْجَحُ'], correctIndex: 1, diagnosisId: 'Nashab oleh أَنْ membuang Nun.' },
  { id: 'af-6', category: 'afalul-khamsah', promptAr: 'الطَّالِبَاتُ لَنْ _____', hintId: 'Nun Niswah (Mabni)', options: ['يَذْهَبْنَ', 'يَذْهَبُوا', 'يَذْهَبَا'], correctIndex: 0, diagnosisId: 'Nun Niswah (يَذْهَبْنَ) bukan Af’alul Khamsah; ia MABNI sukun.' },
  { id: 'af-7', category: 'afalul-khamsah', promptAr: 'كَيْ _____ النَّجَاحَ', hintId: 'Setelah كَيْ', options: ['تَنَالُونَ', 'تَنَالُوا', 'تَنَالُ'], correctIndex: 1, diagnosisId: 'كَيْ menashabkan Af’alul Khamsah dengan membuang Nun.' },

  // Fi'il Mu'tal Majzum (7)
  { id: 'mt-1', category: 'mutal-majzum', promptAr: 'لَمْ _____ الْوَلَدُ إِلَى الشَّرِّ', hintId: 'Asal: يَدْعُو', options: ['يَدْعُو', 'يَدْعُ', 'يَدْعَا'], correctIndex: 1, diagnosisId: 'Jazm mu’tal waw membuang Waw → يَدْعُ.' },
  { id: 'mt-2', category: 'mutal-majzum', promptAr: 'لَا _____ إِلَّا اللَّهَ', hintId: 'Asal: تَخْشَى', options: ['تَخْشَى', 'تَخْشُ', 'تَخْشَ'], correctIndex: 2, diagnosisId: 'Jazm mu’tal alif membuang Alif → تَخْشَ.' },
  { id: 'mt-3', category: 'mutal-majzum', promptAr: 'لَمْ _____ الْكُرَةَ بَعِيدًا', hintId: 'Asal: يَرْمِي', options: ['يَرْمِي', 'يَرْمِ', 'يَرْمَ'], correctIndex: 1, diagnosisId: 'Jazm mu’tal ya membuang Ya → يَرْمِ.' },
  { id: 'mt-4', category: 'mutal-majzum', promptAr: 'وَلَا _____ فِي الْأَرْضِ مَرَحًا', hintId: 'Asal: تَمْشِي', options: ['تَمْشِ', 'تَمْشِي', 'تَمْشَ'], correctIndex: 0, diagnosisId: 'Laa Nahiyah membuang Ya (QS. Luqman: 18).' },
  { id: 'mt-5', category: 'mutal-majzum', promptAr: 'لَمْ _____ الصَّدِيقُ بَعْدُ', hintId: 'Asal: يَأْتِي', options: ['يَأْتِ', 'يَأْتِي', 'يَأْتُ'], correctIndex: 0, diagnosisId: 'Hadzfu harfil ‘illah (Ya).' },
  { id: 'mt-6', category: 'mutal-majzum', promptAr: 'لَا _____ بِالسُّوءِ', hintId: 'Asal: تَقْضِي', options: ['تَقْضِي', 'تَقْضُ', 'تَقْضِ'], correctIndex: 2, diagnosisId: 'Buang Ya saat majzum → تَقْضِ.' },
  { id: 'mt-7', category: 'mutal-majzum', promptAr: 'لَمْ _____ أَحَدًا يَكْذِبُ', hintId: 'Asal: يَرَى', options: ['يَرَى', 'يَرَ', 'يَرِ'], correctIndex: 1, diagnosisId: 'Buang alif lazimah → يَرَ.' },

  // 'Adad & Ma'dud (7)
  { id: 'ad-1', category: 'adad', promptAr: 'اشْتَرَيْتُ _____ كُتُبٍ', hintId: '3–10 berlawanan jenis', options: ['ثَلَاثَ', 'ثَلَاثَةَ', 'ثَلَاثَةٌ'], correctIndex: 1, diagnosisId: 'كِتَاب mudzakkar → bilangan 3–10 mu’annats (ثَلَاثَةَ).' },
  { id: 'ad-2', category: 'adad', promptAr: 'فِي الْفَصْلِ خَمْسَةُ _____', hintId: 'Ma’dud 3–10', options: ['طَالِبٍ', 'طَالِبًا', 'طُلَّابٍ'], correctIndex: 2, diagnosisId: 'Ma’dud 3–10 wajib JAMAK MAJRUR (طُلَّابٍ).' },
  { id: 'ad-3', category: 'adad', promptAr: 'رَأَيْتُ أَحَدَ عَشَرَ _____', hintId: 'Ma’dud 11–99', options: ['كَوْكَبًا', 'كَوَاكِبَ', 'كَوْكَبٍ'], correctIndex: 0, diagnosisId: 'Ma’dud 11–99 wajib MUFRAD MANSHUB (كَوْكَبًا).' },
  { id: 'ad-4', category: 'adad', promptAr: 'جَاءَتْ _____ طَالِبَاتٍ', hintId: 'طَالِبَة mu’annats', options: ['أَرْبَعُ', 'أَرْبَعَةُ', 'أَرْبَعَ'], correctIndex: 0, diagnosisId: 'طَالِبَة mu’annats → bilangannya mudzakkar (أَرْبَعُ).' },
  { id: 'ad-5', category: 'adad', promptAr: 'عِنْدِي عِشْرُونَ _____', hintId: 'Ma’dud 20', options: ['دِرْهَمًا', 'دِرْهَمٍ', 'دَرَاهِمَ'], correctIndex: 0, diagnosisId: 'Setelah 20 wajib mufrad manshub.' },
  { id: 'ad-6', category: 'adad', promptAr: 'قَرَأْتُ مِائَةَ _____', hintId: 'Ma’dud 100', options: ['صَفْحَةٍ', 'صَفْحَةً', 'صَفَحَاتٍ'], correctIndex: 0, diagnosisId: 'Ma’dud 100 & 1000 wajib MUFRAD MAJRUR.' },
  { id: 'ad-7', category: 'adad', promptAr: 'اِثْنَا عَشَرَ _____', hintId: 'Ma’dud 12', options: ['شَهْرًا', 'شُهُورٍ', 'شَهْرٍ'], correctIndex: 0, diagnosisId: 'Ma’dud 12 selalu mufrad manshub (QS. At-Taubah: 36).' },

  // Idhafah (6)
  { id: 'id-1', category: 'idhafah', promptAr: 'قَرَأْتُ كِتَابَ _____', hintId: 'Mudhaf Ilaih', options: ['النَّحْوُ', 'النَّحْوَ', 'النَّحْوِ'], correctIndex: 2, diagnosisId: 'Mudhaf ilaih wajib Majrur (النَّحْوِ).' },
  { id: 'id-2', category: 'idhafah', promptAr: 'حَضَرَ _____ الْمَدْرَسَةِ', hintId: 'Buang Nun pada Mudhaf Jamak', options: ['مُعَلِّمُونَ', 'مُعَلِّمُو', 'مُعَلِّمِي'], correctIndex: 1, diagnosisId: 'Nun jamak mudzakkar salim wajib dibuang saat menjadi mudhaf (مُعَلِّمُو).' },
  { id: 'id-3', category: 'idhafah', promptAr: 'هٰذَا _____ الْعِلْمِ', hintId: 'Mudhaf tanpa tanwin', options: ['طَالِبٌ', 'طَالِبُ', 'طَالِبَ'], correctIndex: 1, diagnosisId: 'Mudhaf tidak boleh bertanwin: طَالِبُ الْعِلْمِ.' },
  { id: 'id-4', category: 'idhafah', promptAr: 'رَأَيْتُ _____ زَيْدٍ', hintId: 'Mutsanna sebagai Mudhaf (Nashab)', options: ['كِتَابَيْنِ', 'كِتَابَا', 'كِتَابَيْ'], correctIndex: 2, diagnosisId: 'Mutsanna manshub memakai Ya, dan nun dibuang saat idhafah: كِتَابَيْ.' },
  { id: 'id-5', category: 'idhafah', promptAr: 'مِفْتَاحُ _____ فِي يَدِي', hintId: 'Mudhaf Ilaih', options: ['الْبَابِ', 'الْبَابُ', 'الْبَابَ'], correctIndex: 0, diagnosisId: 'الْبَابِ majrur sebagai mudhaf ilaih.' },
  { id: 'id-6', category: 'idhafah', promptAr: 'بَابُ _____ مَفْتُوحٌ', hintId: 'Mudhaf Ilaih Mamnu’ ber-ال', options: ['الْمَسَاجِدَ', 'الْمَسَاجِدِ', 'الْمَسَاجِدُ'], correctIndex: 1, diagnosisId: 'Mamnu’ min ash-sharf bila ber-ال kembali majrur dengan Kasrah.' },

  // Na'at / Shifah (6)
  { id: 'nt-1', category: 'naat', promptAr: 'جَاءَ الطَّالِبُ _____', hintId: 'Na’at ikut rafa’ & ma’rifah', options: ['الْمُجْتَهِدُ', 'مُجْتَهِدٌ', 'الْمُجْتَهِدَ'], correctIndex: 0, diagnosisId: 'Na’at wajib sama dengan man’ut dalam I’rab & ta’rif/tankir.' },
  { id: 'nt-2', category: 'naat', promptAr: 'رَأَيْتُ سَيَّارَةً _____', hintId: 'Na’at ikut nashab & nakirah', options: ['جَدِيدَةٌ', 'جَدِيدَةً', 'الْجَدِيدَةَ'], correctIndex: 1, diagnosisId: 'Man’ut nakirah manshub → na’at wajib جَدِيدَةً.' },
  { id: 'nt-3', category: 'naat', promptAr: 'مَرَرْتُ بِالرَّجُلِ _____', hintId: 'Na’at ikut jar', options: ['الْعَالِمِ', 'الْعَالِمُ', 'الْعَالِمَ'], correctIndex: 0, diagnosisId: 'Man’ut majrur (بِالرَّجُلِ) → na’at majrur (الْعَالِمِ).' },
  { id: 'nt-4', category: 'naat', promptAr: 'هٰذِهِ أَقْلَامٌ _____', hintId: 'Jamak ghair ‘aqil → na’at mufrad mu’annats', options: ['جَدِيدُونَ', 'جَدِيدَةٌ', 'جَدِيدٌ'], correctIndex: 1, diagnosisId: 'Jamak benda tak berakal dihukumi mufrad mu’annats.' },
  { id: 'nt-5', category: 'naat', promptAr: 'فِي الْغُرْفَةِ مَصَابِيحُ _____', hintId: 'Na’at ikut rafa’', options: ['كَثِيرَةٌ', 'كَثِيرَةً', 'كَثِيرَةٍ'], correctIndex: 0, diagnosisId: 'مَصَابِيحُ marfu’ sebagai mubtada’ mu’akhkhar → كَثِيرَةٌ.' },
  { id: 'nt-6', category: 'naat', promptAr: 'الطُّلَّابُ _____ نَاجِحُونَ', hintId: 'Na’at jamak mudzakkar rafa’', options: ['الصَّادِقُونَ', 'الصَّادِقِينَ', 'الصَّادِقُ'], correctIndex: 0, diagnosisId: 'Mengikuti الطُّلَّابُ (marfu’ ma’rifah jamak).' },

  // Badal (6)
  { id: 'bd-1', category: 'badal', promptAr: 'حَضَرَ الْأُسْتَاذُ _____', hintId: 'Badal Muthabiq (ikut rafa’)', options: ['خَالِدٌ', 'خَالِدًا', 'خَالِدٍ'], correctIndex: 0, diagnosisId: 'Badal mengikuti I’rab mubdal minhu (الْأُسْتَاذُ marfu’ → خَالِدٌ).' },
  { id: 'bd-2', category: 'badal', promptAr: 'قَرَأْتُ الْكِتَابَ _____', hintId: 'Badal Ba’dh min Kull (ikut nashab)', options: ['نِصْفُهُ', 'نِصْفَهُ', 'نِصْفِهِ'], correctIndex: 1, diagnosisId: 'Mubdal minhu الْكِتَابَ manshub → badalnya نِصْفَهُ.' },
  { id: 'bd-3', category: 'badal', promptAr: 'أَعْجَبَنِي زَيْدٌ _____', hintId: 'Badal Isytimal (ikut fa’il rafa’)', options: ['عِلْمُهُ', 'عِلْمَهُ', 'عِلْمِهِ'], correctIndex: 0, diagnosisId: 'زَيْدٌ adalah fa’il (marfu’) → badal isytimalnya عِلْمُهُ.' },
  { id: 'bd-4', category: 'badal', promptAr: 'سَلَّمْتُ عَلَى الْخَلِيفَةِ _____', hintId: 'Badal dari majrur (Mamnu’!)', options: ['عُمَرُ', 'عُمَرِ', 'عُمَرَ'], correctIndex: 2, diagnosisId: 'عُمَر mamnu’ min ash-sharf sehingga tanda jarnya Fathah (عُمَرَ).' },
  { id: 'bd-5', category: 'badal', promptAr: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ، _____ الَّذِينَ', hintId: 'Badal Muthabiq (QS. Al-Fatihah)', options: ['صِرَاطَ', 'صِرَاطُ', 'صِرَاطِ'], correctIndex: 0, diagnosisId: 'Mengikuti الصِّرَاطَ (manshub) → صِرَاطَ.' },
  { id: 'bd-6', category: 'badal', promptAr: 'نَفَعَنِي الْمُعَلِّمُ _____', hintId: 'Badal Isytimal (rafa’)', options: ['نُصْحُهُ', 'نُصْحَهُ', 'نُصْحِهِ'], correctIndex: 0, diagnosisId: 'الْمُعَلِّمُ fa’il marfu’ → نُصْحُهُ marfu’.' },

  // Taukid (6)
  { id: 'tk-1', category: 'taukid', promptAr: 'جَاءَ الْمُدِيرُ _____', hintId: 'Taukid Ma’nawi (rafa’)', options: ['نَفْسُهُ', 'نَفْسَهُ', 'نَفْسِهِ'], correctIndex: 0, diagnosisId: 'Mengikuti mu’akkad الْمُدِيرُ (marfu’) → نَفْسُهُ.' },
  { id: 'tk-2', category: 'taukid', promptAr: 'قَرَأْتُ الدَّرْسَ _____', hintId: 'Taukid Ma’nawi (nashab)', options: ['كُلُّهُ', 'كُلَّهُ', 'كُلِّهِ'], correctIndex: 1, diagnosisId: 'Mengikuti الدَّرْسَ (manshub) → كُلَّهُ.' },
  { id: 'tk-3', category: 'taukid', promptAr: 'سَلَّمْتُ عَلَى الطُّلَّابِ _____', hintId: 'Taukid Ma’nawi (jar)', options: ['كُلُّهُمْ', 'كُلَّهُمْ', 'كُلِّهِمْ'], correctIndex: 2, diagnosisId: 'Mengikuti الطُّلَّابِ (majrur) → كُلِّهِمْ.' },
  { id: 'tk-4', category: 'taukid', promptAr: 'رَأَيْتُ الطَّالِبَيْنِ _____', hintId: 'Taukid Mutsanna (nashab)', options: ['كِلَاهُمَا', 'كِلَيْهِمَا', 'كِلْتَاهُمَا'], correctIndex: 1, diagnosisId: 'Taukid mutsanna manshub memakai Ya → كِلَيْهِمَا.' },
  { id: 'tk-5', category: 'taukid', promptAr: 'فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ _____', hintId: 'Taukid jamak (QS. Al-Hijr: 30)', options: ['أَجْمَعُونَ', 'أَجْمَعِينَ', 'أَجْمَعُ'], correctIndex: 0, diagnosisId: 'الْمَلَائِكَةُ marfu’ → أَجْمَعُونَ (dengan Waw).' },
  { id: 'tk-6', category: 'taukid', promptAr: 'نَجَحَتِ الطَّالِبَتَانِ _____', hintId: 'Taukid Mutsanna Mu’annats (rafa’)', options: ['كِلْتَاهُمَا', 'كِلْتَيْهِمَا', 'كِلَاهُمَا'], correctIndex: 0, diagnosisId: 'Mu’annats mutsanna rafa’ → كِلْتَاهُمَا.' },

  // 'Athaf (6)
  { id: 'at-1', category: 'athaf', promptAr: 'حَضَرَ مُحَمَّدٌ وَ_____', hintId: 'Ma’thuf ikut rafa’', options: ['خَالِدٌ', 'خَالِدًا', 'خَالِدٍ'], correctIndex: 0, diagnosisId: 'Ma’thuf mengikuti ma’thuf ‘alaih مُحَمَّدٌ (marfu’).' },
  { id: 'at-2', category: 'athaf', promptAr: 'اشْتَرَيْتُ كِتَابًا وَ_____', hintId: 'Ma’thuf ikut nashab', options: ['قَلَمٌ', 'قَلَمًا', 'قَلَمٍ'], correctIndex: 1, diagnosisId: 'كِتَابًا manshub → ma’thuf wajib قَلَمًا.' },
  { id: 'at-3', category: 'athaf', promptAr: 'لَا تُصَاحِبِ الْكَسُولَ بَلِ _____', hintId: 'Ma’thuf ikut nashab', options: ['الْمُجْتَهِدُ', 'الْمُجْتَهِدَ', 'الْمُجْتَهِدِ'], correctIndex: 1, diagnosisId: 'بَلْ menashabkan ma’thuf mengikuti الْكَسُولَ.' },
  { id: 'at-4', category: 'athaf', promptAr: 'مَرَرْتُ بِبَكْرٍ ثُمَّ _____', hintId: 'Ma’thuf ikut jar', options: ['عَلِيٍّ', 'عَلِيٌّ', 'عَلِيًّا'], correctIndex: 0, diagnosisId: 'بِبَكْرٍ majrur → ma’thuf majrur (عَلِيٍّ).' },
  { id: 'at-5', category: 'athaf', promptAr: 'يَقْرَأُ زَيْدٌ فَيَـ_____', hintId: '‘Athaf fi’il ke fi’il marfu’', options: ['كْتُبُ', 'كْتُبَ', 'كْتُبْ'], correctIndex: 0, diagnosisId: 'Fi’il mudhari’ ma’thuf pada يَقْرَأُ (marfu’) tetap dhammah.' },
  { id: 'at-6', category: 'athaf', promptAr: 'مَا جَاءَ زَيْدٌ لٰكِنْ _____', hintId: 'Harf ‘Athaf لٰكِنْ', options: ['عَمْرٌو', 'عَمْرًا', 'عَمْرٍو'], correctIndex: 0, diagnosisId: 'Mengikuti زَيْدٌ (marfu’) → عَمْرٌو.' },

  // Maf'ul Ma'ahu (6)
  { id: 'mfm-1', category: 'maful-maahu', promptAr: 'جَاءَ مُحَمَّدٌ وَ_____ الشَّمْسِ', hintId: 'Waw al-Ma’iyyah (bersamaan)', options: ['طُلُوعُ', 'طُلُوعَ', 'طُلُوعِ'], correctIndex: 1, diagnosisId: 'Waw al-Ma’iyyah menjadikan kata setelahnya Maf’ul Ma’ahu MANSHUB (طُلُوعَ).' },
  { id: 'mfm-2', category: 'maful-maahu', promptAr: 'سِرْتُ وَ_____', hintId: 'Menyusuri sepanjang sungai Nil', options: ['النِّيلُ', 'النِّيلَ', 'النِّيلِ'], correctIndex: 1, diagnosisId: 'Tidak mungkin sungai ikut berjalan; wajib Maf’ul Ma’ahu manshub (النِّيلَ).' },
  { id: 'mfm-3', category: 'maful-maahu', promptAr: 'اسْتَيْقَظْتُ وَ_____ الْفَجْرِ', hintId: 'Bangun bersamaan adzan', options: ['أَذَانَ', 'أَذَانُ', 'أَذَانِ'], correctIndex: 0, diagnosisId: 'Maf’ul Ma’ahu wajib manshub dengan fathah (أَذَانَ).' },
  { id: 'mfm-4', category: 'maful-maahu', promptAr: 'تَعَلَّمْتُ وَ_____ اللَّيْلِ', hintId: 'Belajar bersamaan datang malam', options: ['دُخُولُ', 'دُخُولَ', 'دُخُولِ'], correctIndex: 1, diagnosisId: 'Maf’ul Ma’ahu manshub karena tidak mungkin bersekutu dalam fi’il.' },
  { id: 'mfm-5', category: 'maful-maahu', promptAr: 'مَشَيْتُ وَ_____ الْبَحْرِ', hintId: 'Berjalan menyusuri tepi laut', options: ['شَاطِئَ', 'شَاطِئُ', 'شَاطِئِ'], correctIndex: 0, diagnosisId: 'Waw bermakna مَعَ → Maf’ul Ma’ahu manshub (شَاطِئَ).' },
  { id: 'mfm-6', category: 'maful-maahu', promptAr: 'انْتَبَهَ الْحَارِسُ وَ_____', hintId: 'Bersamaan terbit fajar', options: ['الْفَجْرَ', 'الْفَجْرُ', 'الْفَجْرِ'], correctIndex: 0, diagnosisId: 'Maf’ul Ma’ahu manshub dengan fathah (الْفَجْرَ).' },

  // Hal & Tamyiz (6)
  { id: 'ht-1', category: 'hal-tamyiz', promptAr: 'جَاءَ الطَّالِبُ _____', hintId: 'Hal (keadaan, nakirah manshub)', options: ['مُبْتَسِمٌ', 'مُبْتَسِمًا', 'الْمُبْتَسِمَ'], correctIndex: 1, diagnosisId: 'Hal selalu nakirah manshub (مُبْتَسِمًا).' },
  { id: 'ht-2', category: 'hal-tamyiz', promptAr: 'عَادَ الْجُنُودُ _____', hintId: 'Hal jamak mudzakkar', options: ['مُنْتَصِرُونَ', 'مُنْتَصِرِينَ', 'مُنْتَصِرًا'], correctIndex: 1, diagnosisId: 'Hal mengikuti jumlah shahibul hal & manshub dengan Ya.' },
  { id: 'ht-3', category: 'hal-tamyiz', promptAr: 'حَسُنَ زَيْدٌ _____', hintId: 'Tamyiz nisbah (manshub)', options: ['خُلُقٌ', 'خُلُقًا', 'خُلُقٍ'], correctIndex: 1, diagnosisId: 'Tamyiz menghilangkan kesamaran kalimat & wajib manshub (خُلُقًا).' },
  { id: 'ht-4', category: 'hal-tamyiz', promptAr: 'أَنَا أَكْثَرُ مِنْكَ _____', hintId: 'Tamyiz setelah tafdhil', options: ['مَالًا', 'مَالٌ', 'مَالٍ'], correctIndex: 0, diagnosisId: 'Isim nakirah manshub setelah isim tafdhil adalah Tamyiz (مَالًا).' },
  { id: 'ht-5', category: 'hal-tamyiz', promptAr: 'اشْتَرَيْتُ كِيلُو _____', hintId: 'Tamyiz timbangan', options: ['تَمْرٍ', 'تَمْرًا', 'تَمْرٌ'], correctIndex: 1, diagnosisId: 'Tamyiz dzat setelah ukuran timbangan wajib manshub (تَمْرًا).' },
  { id: 'ht-6', category: 'hal-tamyiz', promptAr: 'فَشَبَّ الْغُلَامُ _____', hintId: 'Hal', options: ['شُجَاعًا', 'شُجَاعٌ', 'شُجَاعٍ'], correctIndex: 0, diagnosisId: 'Hal nakirah manshub → شُجَاعًا.' },

  // Nawasikh (6)
  { id: 'nw-1', category: 'nawasikh', promptAr: 'إِنَّ _____ نُورٌ', hintId: 'Isim Inna (manshub)', options: ['الْعِلْمُ', 'الْعِلْمَ', 'الْعِلْمِ'], correctIndex: 1, diagnosisId: 'إِنَّ menashabkan isimnya → الْعِلْمَ.' },
  { id: 'nw-2', category: 'nawasikh', promptAr: 'كَانَ الْجَوُّ _____', hintId: 'Khabar Kana (manshub)', options: ['بَارِدٌ', 'بَارِدًا', 'بَارِدٍ'], correctIndex: 1, diagnosisId: 'كَانَ menashabkan khabarnya → بَارِدًا.' },
  { id: 'nw-3', category: 'nawasikh', promptAr: 'لَيْسَ الْكَسَلُ _____', hintId: 'Khabar Laisa (manshub)', options: ['نَافِعًا', 'نَافِعٌ', 'نَافِعٍ'], correctIndex: 0, diagnosisId: 'لَيْسَ saudari كَانَ → khabarnya manshub (نَافِعًا).' },
  { id: 'nw-4', category: 'nawasikh', promptAr: 'لَعَلَّ الْفَرَجَ _____', hintId: 'Khabar La’alla (marfu’)', options: ['قَرِيبًا', 'قَرِيبٌ', 'قَرِيبٍ'], correctIndex: 1, diagnosisId: 'لَعَلَّ saudari إِنَّ → khabarnya marfu’ (قَرِيبٌ).' },
  { id: 'nw-5', category: 'nawasikh', promptAr: 'إِنَّمَا _____ إِخْوَةٌ', hintId: 'Ma Kaffah membatalkan amal!', options: ['الْمُؤْمِنِينَ', 'الْمُؤْمِنُونَ', 'الْمُؤْمِنُ'], correctIndex: 1, diagnosisId: 'Ma Kaffah membatalkan amal إِنَّ → kembali mubtada’ marfu’.' },
  { id: 'nw-6', category: 'nawasikh', promptAr: 'كَادَ الطَّالِبُ أَنْ _____', hintId: 'Khabar Kada setelah أَنْ', options: ['يَنْجَحُ', 'يَنْجَحَ', 'يَنْجَحْ'], correctIndex: 1, diagnosisId: 'Fi’il mudhari’ setelah أَنْ wajib manshub (يَنْجَحَ).' },

  // Istitsna (6)
  { id: 'is-1', category: 'istitsna', promptAr: 'حَضَرَ الْقَوْمُ إِلَّا _____', hintId: 'Tam Mujab (wajib nashab)', options: ['زَيْدٌ', 'زَيْدًا', 'زَيْدٍ'], correctIndex: 1, diagnosisId: 'Kalam Tam Mujab mewajibkan mustatsna nashab (زَيْدًا).' },
  { id: 'is-2', category: 'istitsna', promptAr: 'مَا جَاءَ إِلَّا _____', hintId: 'Mufarragh (butuh fa’il!)', options: ['مُحَمَّدٌ', 'مُحَمَّدًا', 'مُحَمَّدٍ'], correctIndex: 0, diagnosisId: 'Istitsna Mufarragh di-i’rab sesuai kebutuhan ‘amil → Fa’il marfu’.' },
  { id: 'is-3', category: 'istitsna', promptAr: 'مَا رَأَيْتُ إِلَّا _____', hintId: 'Mufarragh (butuh maf’ul bih!)', options: ['عَلِيٌّ', 'عَلِيًّا', 'عَلِيٍّ'], correctIndex: 1, diagnosisId: 'Menempati posisi maf’ul bih → manshub (عَلِيًّا).' },
  { id: 'is-4', category: 'istitsna', promptAr: 'حَضَرَ الطُّلَّابُ غَيْرَ _____', hintId: 'Setelah غَيْرَ selalu mudhaf ilaih!', options: ['طَالِبٌ', 'طَالِبًا', 'طَالِبٍ'], correctIndex: 2, diagnosisId: 'Kata setelah غَيْرُ / سِوَى wajib Majrur (mudhaf ilaih).' },
  { id: 'is-5', category: 'istitsna', promptAr: 'مَا مَرَرْتُ إِلَّا بِـ_____', hintId: 'Mufarragh majrur', options: ['صَادِقٌ', 'صَادِقًا', 'صَادِقٍ'], correctIndex: 2, diagnosisId: 'Dijarkan langsung oleh huruf Ba’ → صَادِقٍ.' },
  { id: 'is-6', category: 'istitsna', promptAr: 'فَشَرِبُوا مِنْهُ إِلَّا _____ مِنْهُمْ', hintId: 'Tam Mujab (QS. Al-Baqarah: 249)', options: ['قَلِيلًا', 'قَلِيلٌ', 'قَلِيلٍ'], correctIndex: 0, diagnosisId: 'Kalam tam mujab → wajib manshub (قَلِيلًا).' },

  // Nida' / Munada (6)
  { id: 'nd-1', category: 'nida', promptAr: 'يَا _____ اجْتَهِدْ', hintId: 'Munada Mufrad ‘Alam', options: ['زَيْدٌ', 'زَيْدُ', 'زَيْدًا'], correctIndex: 1, diagnosisId: 'Munada Mufrad ‘Alam mabni di atas dhammah TANPA tanwin (يَا زَيْدُ).' },
  { id: 'nd-2', category: 'nida', promptAr: 'يَا _____ الْعِلْمِ، اصْبِرْ', hintId: 'Munada Mudhaf', options: ['طَالِبُ', 'طَالِبَ', 'طَالِبِ'], correctIndex: 1, diagnosisId: 'Munada Mudhaf wajib manshub (يَا طَالِبَ الْعِلْمِ).' },
  { id: 'nd-3', category: 'nida', promptAr: 'يَا _____ خُذْ بِيَدِي', hintId: 'Nakirah Ghair Maqshudah', options: ['رَجُلٌ', 'رَجُلًا', 'رَجُلُ'], correctIndex: 1, diagnosisId: 'Nakirah Ghair Maqshudah wajib manshub (يَا رَجُلًا).' },
  { id: 'nd-4', category: 'nida', promptAr: 'يَا _____ رَبَّنَا', hintId: 'Munada Mudhaf (QS. Al-Baqarah)', options: ['عَبْدَ اللَّهِ', 'عَبْدُ اللَّهِ', 'عَبْدِ اللَّهِ'], correctIndex: 0, diagnosisId: 'Munada mudhaf manshub → عَبْدَ اللَّهِ.' },
  { id: 'nd-5', category: 'nida', promptAr: 'يَا _____ اتَّقِ اللَّهَ', hintId: 'Munada Mufrad ‘Alam', options: ['مُحَمَّدُ', 'مُحَمَّدٌ', 'مُحَمَّدًا'], correctIndex: 0, diagnosisId: 'Mufrad ‘alam mabni dhammah tanpa tanwin → يَا مُحَمَّدُ.' },
  { id: 'nd-6', category: 'nida', promptAr: 'يَا _____ النَّاسَ، أَقْبِلْ', hintId: 'Syabih bil Mudhaf', options: ['رَحِيمًا', 'رَحِيمُ', 'رَحِيمٌ'], correctIndex: 0, diagnosisId: 'Munada syabih bil mudhaf wajib manshub bertanwin (رَحِيمًا).' },
];
