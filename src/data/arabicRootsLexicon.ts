import { stripTashkeel } from '../utils/arabic';

export interface RootLexiconEntry {
  root: string;
  letters: [string, string, string] | [string, string, string, string];
  meaningId: string;
  wazanNote: string;
  derivatives: { ar: string; gloss: string }[];
  quranExample?: string;
}

export interface WordLookupResult {
  query: string;
  normalized: string;
  detectedWazan: string;
  estimatedRoot: string;
  entry: RootLexiconEntry | null;
  almaanyUrl: string;
  almanacUrl: string;
  peeledNote?: string;
}

function r(
  letters: [string, string, string] | [string, string, string, string],
  meaningId: string,
  wazanNote: string,
  derivatives: [string, string][],
  quranExample?: string
): RootLexiconEntry {
  return {
    root: letters.join(''),
    letters,
    meaningId,
    wazanNote,
    derivatives: derivatives.map(([ar, gloss]) => ({ ar, gloss })),
    quranExample,
  };
}

export const ARABIC_ROOTS_LEXICON: RootLexiconEntry[] = [
  r(['ك', 'ت', 'ب'], 'menulis, mencatat, menetapkan', 'Tsulatsi Bab 1 (فَعَلَ - يَفْعُلُ)', [['كَتَبَ', 'menulis'], ['كِتَابٌ', 'kitab/buku'], ['كَاتِبٌ', 'penulis'], ['مَكْتُوبٌ', 'tertulis']], 'كُتِبَ عَلَيْكُمُ الصِّيَامُ'),
  r(['ع', 'ل', 'م'], 'mengetahui, berilmu, memahami', 'Tsulatsi Bab 4 (فَعِلَ - يَفْعَلُ)', [['عَلِمَ', 'mengetahui'], ['عِلْمٌ', 'ilmu'], ['عَالِمٌ', 'ulama/ahli'], ['مَعْلُومٌ', 'diketahui'], ['تَعَلَّمَ', 'belajar']], 'وَقُل رَّبِّ زِدْنِي عِلْمًا'),
  r(['ق', 'و', 'ل'], 'berkata, berucap, berpendapat', 'Ajwaf Wawi (قَالَ - يَقُولُ)', [['قَالَ', 'berkata'], ['قَوْلٌ', 'perkataan'], ['قَائِلٌ', 'pembicara'], ['مَقُولٌ', 'diucapkan']], 'قُلْ هُوَ اللَّهُ أَحَدٌ'),
  r(['ن', 'ص', 'ر'], 'menolong, memenangkan', 'Tsulatsi Bab 1 (فَعَلَ - يَفْعُلُ)', [['نَصَرَ', 'menolong'], ['نَصْرٌ', 'pertolongan'], ['نَاصِرٌ', 'penolong'], ['مَنْصُورٌ', 'ditolong']], 'إِذَا جَاءَ نَصْرُ اللَّهِ'),
  r(['ض', 'ر', 'ب'], 'memukul, memberi contoh, bepergian', 'Tsulatsi Bab 2 (فَعَلَ - يَفْعِلُ)', [['ضَرَبَ', 'memukul'], ['ضَرْبٌ', 'pukulan'], ['ضَارِبٌ', 'pelaku'], ['مَضْرُوبٌ', 'dipukul']], 'وَيَضْرِبُ اللَّهُ الْأَمْثَالَ'),
  r(['ف', 'ت', 'ح'], 'membuka, menaklukkan, memberi kemenangan', 'Tsulatsi Bab 3 (فَعَلَ - يَفْعَلُ)', [['فَتَحَ', 'membuka'], ['فَتْحٌ', 'pembukaan/fathah'], ['مِفْتَاحٌ', 'kunci'], ['فَاتِحَةٌ', 'pembuka']], 'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا'),
  r(['ذ', 'ه', 'ب'], 'pergi, berlalu, berpendapat (mazhab)', 'Tsulatsi Bab 3 (فَعَلَ - يَفْعَلُ)', [['ذَهَبَ', 'pergi'], ['ذَهَابٌ', 'kepergian'], ['مَذْهَبٌ', 'mazhab/aliran'], ['ذَاهِبٌ', 'yang pergi']], 'ذَهَبَ اللَّهُ بِنُورِهِمْ'),
  r(['ج', 'ل', 'س'], 'duduk, bermajelis', 'Tsulatsi Bab 2 (فَعَلَ - يَفْعِلُ)', [['جَلَسَ', 'duduk'], ['جُلُوسٌ', 'duduk'], ['مَجْلِسٌ', 'majelis'], ['جَالِسٌ', 'yang duduk']], 'إِذَا قِيلَ لَكُمْ تَفَسَّحُوا فِي الْمَجَالِسِ'),
  r(['ق', 'ر', 'أ'], 'membaca, menghimpun bacaan', 'Mahmuz Lam (قَرَأَ - يَقْرَأُ)', [['قَرَأَ', 'membaca'], ['قِرَاءَةٌ', 'bacaan'], ['قُرْآنٌ', 'Al-Qur’an'], ['قَارِئٌ', 'pembaca']], 'اقْرَأْ بِاسْمِ رَبِّكَ'),
  r(['س', 'أ', 'ل'], 'bertanya, memohon, meminta', 'Mahmuz ‘Ain (سَأَلَ - يَسْأَلُ)', [['سَأَلَ', 'bertanya'], ['سُؤَالٌ', 'pertanyaan'], ['سَائِلٌ', 'penanya'], ['مَسْأَلَةٌ', 'masalah']], 'فَاسْأَلُوا أَهْلَ الذِّكْرِ'),
  r(['أ', 'ك', 'ل'], 'makan, mengonsumsi', 'Mahmuz Fa’ (أَكَلَ - يَأْكُلُ)', [['أَكَلَ', 'makan'], ['أَكْلٌ', 'makanan'], ['آكِلٌ', 'yang makan'], ['مَأْكُولٌ', 'dimakan']], 'كُلُوا مِنْ رِزْقِ رَبِّكُمْ'),
  r(['و', 'ع', 'د'], 'berjanji, mengancam', 'Mitsal Wawi (وَعَدَ - يَعِدُ)', [['وَعَدَ', 'berjanji'], ['وَعْدٌ', 'janji'], ['مَوْعِدٌ', 'waktu janji'], ['مَوْعُودٌ', 'dijanjikan']], 'إِنَّ وَعْدَ اللَّهِ حَقٌّ'),
  r(['و', 'ق', 'ي'], 'menjaga, memelihara, bertakwa', 'Lafif Mafruq (وَقَى - يَقِي)', [['وَقَى', 'menjaga'], ['تَقْوَى', 'takwa'], ['مُتَّقٍ', 'orang bertakwa'], ['قِ', 'jagalah!']], 'قُوا أَنْفُسَكُمْ'),
  r(['ط', 'و', 'ي'], 'melipat, menggulung', 'Lafif Maqrun (طَوَى - يَطْوِي)', [['طَوَى', 'melipat'], ['طَيٌّ', 'lipatan'], ['مَطْوِيٌّ', 'terlipat']], 'يَوْمَ نَطْوِي السَّمَاءَ'),
  r(['د', 'ع', 'و'], 'berdoa, menyeru, memanggil', 'Naqish Wawi (دَعَا - يَدْعُو)', [['دَعَا', 'berdoa/menyeru'], ['دُعَاءٌ', 'doa'], ['دَاعٍ', 'da’i/penyeru'], ['دَعْوَةٌ', 'dakwah']], 'ادْعُ إِلَى سَبِيلِ رَبِّكَ'),
  r(['ر', 'م', 'ي'], 'melempar, melontar', 'Naqish Ya’i (رَمَى - يَرْمِي)', [['رَمَى', 'melempar'], ['رَمْيٌ', 'lemparan'], ['رَامٍ', 'pelempar'], ['مَرْمِيٌّ', 'dilempar']], 'وَمَا رَمَيْتَ إِذْ رَمَيْتَ'),
  r(['غ', 'ف', 'ر'], 'mengampuni, menutupi dosa', 'Tsulatsi Bab 2 (غَفَرَ - يَغْفِرُ)', [['غَفَرَ', 'mengampuni'], ['مَغْفِرَةٌ', 'ampunan'], ['غَفُورٌ', 'Maha Pengampun'], ['اسْتَغْفَرَ', 'mohon ampun']], 'فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ'),
  r(['ر', 'ح', 'م'], 'menyayangi, merahmati', 'Tsulatsi Bab 4 (رَحِمَ - يَرْحَمُ)', [['رَحْمَةٌ', 'rahmat'], ['رَحِيمٌ', 'Penyayang'], ['رَحْمٰنُ', 'Maha Pengasih'], ['مَرْحُومٌ', 'dirahmati']], 'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ'),
  r(['ح', 'م', 'د'], 'memuji, bersyukur pujian', 'Tsulatsi Bab 4 (حَمِدَ - يَحْمَدُ)', [['حَمْدٌ', 'pujian'], ['حَمِيدٌ', 'Terpuji'], ['مَحْمُودٌ', 'dipuji'], ['حَامِدٌ', 'pemuju']], 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'),
  r(['م', 'ل', 'ك'], 'memiliki, menguasai, merajai', 'Tsulatsi Bab 2 (مَلَكَ - يَمْلِكُ)', [['مَلِكٌ', 'raja'], ['مَالِكٌ', 'pemilik'], ['مُلْكٌ', 'kerajaan'], ['مَمْلُوكٌ', 'dimiliki']], 'مَالِكِ يَوْمِ الدِّينِ'),
  r(['ع', 'ب', 'د'], 'menyembah, mengabdi', 'Tsulatsi Bab 1 (عَبَدَ - يَعْبُدُ)', [['عَبَدَ', 'menyembah'], ['عِبَادَةٌ', 'ibadah'], ['عَبْدٌ', 'hamba'], ['مَعْبُودٌ', 'disembah']], 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ'),
  r(['ه', 'د', 'ي'], 'memberi petunjuk, membimbing', 'Naqish Ya’i (هَدَى - يَهْدِي)', [['هَدَى', 'menunjuki'], ['هِدَايَةٌ', 'hidayah'], ['هُدًى', 'petunjuk'], ['هَادٍ', 'pemberi petunjuk']], 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ'),
  r(['ص', 'ل', 'ح'], 'baik, saleh, memperbaiki', 'Tsulatsi Bab 1/3 (صَلَحَ)', [['صَالِحٌ', 'saleh'], ['صَلَاحٌ', 'kebaikan'], ['إِصْلَاحٌ', 'perbaikan'], ['مَصْلَحَةٌ', 'maslahat']], 'وَعَمِلُوا الصَّالِحَاتِ'),
  r(['ص', 'ب', 'ر'], 'sabar, menahan diri, tabah', 'Tsulatsi Bab 2 (صَبَرَ - يَصْبِرُ)', [['صَبَرَ', 'bersabar'], ['صَبْرٌ', 'kesabaran'], ['صَابِرٌ', 'penyabar']], 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ'),
  r(['ش', 'ك', 'ر'], 'bersyukur, berterima kasih', 'Tsulatsi Bab 1 (شَكَرَ - يَشْكُرُ)', [['شَكَرَ', 'bersyukur'], ['شُكْرٌ', 'syukur'], ['شَاكِرٌ', 'yang bersyukur'], ['مَشْكُورٌ', 'disyukuri']], 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ'),
  r(['خ', 'ل', 'ق'], 'menciptakan, membentuk akhlak', 'Tsulatsi Bab 1 (خَلَقَ - يَخْلُقُ)', [['خَلَقَ', 'menciptakan'], ['خَلْقٌ', 'ciptaan'], ['خَالِقٌ', 'Pencipta'], ['خُلُقٌ', 'akhlak']], 'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ'),
  r(['ن', 'ز', 'ل'], 'turun, menurunkan', 'Tsulatsi Bab 2 (نَزَلَ - يَنْزِلُ)', [['نَزَلَ', 'turun'], ['تَنْزِيلٌ', 'penurunan'], ['مَنْزِلٌ', 'rumah/tempat'], ['نُزُولٌ', 'turunnya']], 'إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ'),
  r(['أ', 'م', 'ن'], 'percaya, beriman, aman', 'Tsulatsi Bab 4 (أَمِنَ - يَأْمَنُ)', [['آمَنَ', 'beriman'], ['إِيمَانٌ', 'iman'], ['مُؤْمِنٌ', 'orang beriman'], ['أَمَانَةٌ', 'amanah']], 'وَتَوَاصَوْا بِالْحَقِّ'),
  r(['ك', 'ف', 'ر'], 'mengingkari, menutup kebenaran', 'Tsulatsi Bab 1 (كَفَرَ - يَكْفُرُ)', [['كَفَرَ', 'kufur'], ['كُفْرٌ', 'kekufuran'], ['كَافِرٌ', 'pengingkar']], 'قُلْ يَا أَيُّهَا الْكَافِرُونَ'),
  r(['ج', 'ه', 'د'], 'bersungguh-sungguh, berjuang', 'Tsulatsi Bab 3 (جَهَدَ)', [['جَاهَدَ', 'berjihad'], ['جِهَادٌ', 'jihad'], ['اجْتِهَادٌ', 'ijtihad'], ['مُجْتَهِدٌ', 'mujtahid']], 'وَجَاهِدُوا فِي اللَّهِ'),
  r(['ط', 'ل', 'ب'], 'mencari, menuntut (ilmu)', 'Tsulatsi Bab 1 (طَلَبَ - يَطْلُبُ)', [['طَلَبَ', 'mencari'], ['طَالِبٌ', 'penuntut ilmu'], ['مَطْلُوبٌ', 'yang dicari'], ['طَلَبٌ', 'permintaan']], undefined),
  r(['ف', 'ق', 'ه'], 'memahami secara mendalam, fikih', 'Tsulatsi Bab 4/5 (فَقِهَ)', [['فِقْهٌ', 'fikih'], ['فَقِيهٌ', 'ahli fikih'], ['تَفَقَّهَ', 'mendalami fikih']], 'لِيَتَفَقَّهُوا فِي الدِّينِ'),
  r(['ح', 'ك', 'م'], 'memutuskan, menghukumi, hikmah', 'Tsulatsi Bab 1 (حَكَمَ - يَحْكُمُ)', [['حُكْمٌ', 'hukum'], ['حِكْمَةٌ', 'hikmah'], ['حَاكِمٌ', 'hakim'], ['مَحْكَمَةٌ', 'pengadilan']], 'أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ'),
  r(['ش', 'ر', 'ع'], 'mensyariatkan, membuka jalan', 'Tsulatsi Bab 3 (شَرَعَ)', [['شَرِيعَةٌ', 'syariat'], ['شَارِعٌ', 'pembuat syariat'], ['مَشْرُوعٌ', 'disyariatkan']], 'شَرَعَ لَكُمْ مِنَ الدِّينِ'),
  r(['و', 'ض', 'أ'], 'berwudhu, bersih bercahaya', 'Tsulatsi Bab 5 (وَضُؤَ)', [['وُضُوءٌ', 'wudhu'], ['تَوَضَّأَ', 'berwudhu'], ['مُتَوَضِّئٌ', 'orang berwudhu']], undefined),
  r(['ص', 'ل', 'و'], 'shalat, bershalawat, mendoakan', 'Naqish Wawi (صَلَّى - يُصَلِّي)', [['صَلَاةٌ', 'shalat'], ['صَلَّى', 'mengerjakan shalat'], ['مُصَلٍّ', 'orang shalat']], 'فَصَلِّ لِرَبِّكَ وَانْحَرْ'),
  r(['ز', 'ك', 'و'], 'suci, tumbuh berkembang, zakat', 'Naqish Wawi (زَكَا - يَزْكُو)', [['زَكَاةٌ', 'zakat'], ['تَزْكِيَةٌ', 'penyucian'], ['زَكِيٌّ', 'suci bersih']], 'قَدْ أَفْلَحَ مَنْ زَكَّاهَا'),
  r(['ص', 'و', 'م'], 'berpuasa, menahan diri', 'Ajwaf Wawi (صَامَ - يَصُومُ)', [['صَامَ', 'berpuasa'], ['صَوْمٌ', 'puasa'], ['صَائِمٌ', 'orang berpuasa']], 'كُتِبَ عَلَيْكُمُ الصِّيَامُ'),
  r(['ح', 'ج', 'ج'], 'berhaji, menyengaja, berhujjah', 'Mudha’af (حَجَّ - يَحُجُّ)', [['حَجٌّ', 'haji'], ['حُجَّةٌ', 'dalil/argumen'], ['مَحَجَّةٌ', 'jalan terang']], 'وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ'),
  r(['ن', 'و', 'ي'], 'berniat, bermaksud', 'Lafif Maqrun (نَوَى - يَنْوِي)', [['نَوَى', 'berniat'], ['نِيَّةٌ', 'niat'], ['مَنْوِيٌّ', 'diniatkan']], 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ'),
  r(['ع', 'م', 'ل'], 'beramal, bekerja, ber-‘amal (Nahwu)', 'Tsulatsi Bab 4 (عَمِلَ - يَعْمَلُ)', [['عَمَلٌ', 'amal/perbuatan'], ['عَامِلٌ', '‘āmil/pekerja'], ['مَعْمُولٌ', 'ma‘mūl']], 'لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا'),
  r(['ص', 'د', 'ق'], 'jujur, benar, membenarkan', 'Tsulatsi Bab 1 (صَدَقَ)', [['صِدْقٌ', 'kejujuran'], ['صَادِقٌ', 'orang jujur'], ['صَدَقَةٌ', 'sedekah'], ['تَصْدِيقٌ', 'pembenaran']], 'وَكُونُوا مَعَ الصَّادِقِينَ'),
  r(['ك', 'ذ', 'ب'], 'berdusta, mengingkari', 'Tsulatsi Bab 2 (كَذَبَ)', [['كَذَبَ', 'berdusta'], ['كَذِبٌ', 'dusta'], ['كَاذِبٌ', 'pendusta']], 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ'),
  r(['ح', 'ب', 'ب'], 'mencintai, menyukai', 'Mudha’af (أَحَبَّ - يُحِبُّ)', [['حُبٌّ', 'cinta'], ['مَحَبَّةٌ', 'kecintaan'], ['حَبِيبٌ', 'kekasih']], 'يُحِبُّهُمْ وَيُحِبُّونَهُ'),
  r(['س', 'م', 'ع'], 'mendengar, menyimak (sama’ dalam Nahwu)', 'Tsulatsi Bab 4 (سَمِعَ - يَسْمَعُ)', [['سَمِعَ', 'mendengar'], ['سَمَاعٌ', 'periwayatan Arab'], ['سَمِيعٌ', 'Maha Mendengar']], 'سَمِعْنَا وَأَطَعْنَا'),
  r(['ب', 'ص', 'ر'], 'melihat, memahami tajam', 'Tsulatsi Bab 4/5 (بَصُرَ)', [['بَصَرٌ', 'penglihatan'], ['بَصِيرَةٌ', 'wawasan batin'], ['مُبْصِرٌ', 'yang melihat']], 'إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ'),
  r(['ن', 'ظ', 'ر'], 'memandang, meneliti, berargumentasi', 'Tsulatsi Bab 1 (نَظَرَ - يَنْظُرُ)', [['نَظَرَ', 'memandang'], ['نَظَرٌ', 'analisis/logika'], ['نَاظِرٌ', 'peneliti']], 'أَفَلَا يَنْظُرُونَ'),
  r(['ف', 'ه', 'م'], 'memahami, mengerti', 'Tsulatsi Bab 4 (فَهِمَ - يَفْهَمُ)', [['فَهِمَ', 'memahami'], ['فَهْمٌ', 'pemahaman'], ['مَفْهُومٌ', 'konsep/makna']], 'فَفَهَّمْنَاهَا سُلَيْمَانَ'),
  r(['ح', 'ف', 'ظ'], 'menghafal, menjaga, memelihara', 'Tsulatsi Bab 4 (حَفِظَ - يَحْفَظُ)', [['حَفِظَ', 'menjaga/hafal'], ['حَافِظٌ', 'penghafal'], ['مَحْفُوظٌ', 'terjaga']], 'وَإِنَّا لَهُ لَحَافِظُونَ'),
  r(['ذ', 'ك', 'ر'], 'mengingat, menyebut, muzakkar', 'Tsulatsi Bab 1 (ذَكَرَ - يَذْكُرُ)', [['ذِكْرٌ', 'dzikir/peringatan'], ['مُذَكَّرٌ', 'mudzakkar'], ['تَذْكِرَةٌ', 'pengingat']], 'فَاذْكُرُونِي أَذْكُرْكُمْ'),
  r(['ن', 'س', 'ي'], 'lupa, melupakan', 'Naqish Ya’i (نَسِيَ - يَنْسَى)', [['نَسِيَ', 'lupa'], ['نِسْيَانٌ', 'kelupaan'], ['مَنْسِيٌّ', 'dilupakan']], 'لَا تُؤَاخِذْنَا إِنْ نَسِينَا'),
  r(['ر', 'ج', 'ع'], 'kembali, merujuk', 'Tsulatsi Bab 2 (رَجَعَ - يَرْجِعُ)', [['رَجَعَ', 'kembali'], ['مَرْجِعٌ', 'rujukan'], ['رُجُوعٌ', 'kembalinya']], 'إِنَّا إِلَيْهِ رَاجِعُونَ'),
  r(['خ', 'ر', 'ج'], 'keluar, mengeluarkan', 'Tsulatsi Bab 1 (خَرَجَ - يَخْرُجُ)', [['خَرَجَ', 'keluar'], ['خُرُوجٌ', 'keluar'], ['مَخْرَجٌ', 'jalan keluar'], ['أَخْرَجَ', 'mengeluarkan']], 'وَيَجْعَلْ لَهُ مَخْرَجًا'),
  r(['د', 'خ', 'ل'], 'masuk, memasukkan', 'Tsulatsi Bab 1 (دَخَلَ - يَدْخُلُ)', [['دَخَلَ', 'masuk'], ['دُخُولٌ', 'masuk'], ['مَدْخَلٌ', 'pintu masuk']], 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ'),
  r(['ق', 'و', 'م'], 'berdiri, menegakkan, kaum', 'Ajwaf Wawi (قَامَ - يَقُومُ)', [['قَامَ', 'berdiri'], ['قَوْمٌ', 'kaum'], ['إِقَامَةٌ', 'penegakan'], ['مُسْتَقِيمٌ', 'lurus']], 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ'),
  r(['ق', 'ع', 'د'], 'duduk, kaidah (قَاعِدَةٌ)', 'Tsulatsi Bab 1 (قَعَدَ - يَقْعُدُ)', [['قَعَدَ', 'duduk'], ['قَاعِدَةٌ', 'kaidah/aturan'], ['قَوَاعِدُ', 'kaidah-kaidah']], 'وَالْقَوَاعِدُ'),
  r(['ن', 'و', 'م'], 'tidur, mengantuk', 'Ajwaf Wawi (نَامَ - يَنَامُ)', [['نَامَ', 'tidur'], ['نَوْمٌ', 'tidur'], ['مَنَامٌ', 'mimpi/tempat tidur']], 'لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ'),
  r(['ب', 'ي', 'ع'], 'menjual, jual beli, bai’at', 'Ajwaf Ya’i (بَاعَ - يَبِيعُ)', [['بَاعَ', 'menjual'], ['بَيْعٌ', 'jual beli'], ['بَائِعٌ', 'penjual']], 'وَأَحَلَّ اللَّهُ الْبَيْعَ'),
  r(['ش', 'ر', 'ي'], 'membeli, menjual', 'Naqish Ya’i (اشْتَرَى)', [['اشْتَرَى', 'membeli'], ['شِرَاءٌ', 'pembelian'], ['مُشْتَرٍ', 'pembeli']], 'إِنَّ اللَّهَ اشْتَرَى'),
  r(['أ', 'خ', 'ذ'], 'mengambil, menerima', 'Mahmuz Fa’ (أَخَذَ - يَأْخُذُ)', [['أَخَذَ', 'mengambil'], ['أَخْذٌ', 'pengambilan'], ['مَأْخَذٌ', 'sumber/dalil']], undefined),
  r(['ع', 'ط', 'و'], 'memberi, anugerah', 'Naqish Wawi (أَعْطَى - يُعْطِي)', [['أَعْطَى', 'memberi'], ['عَطَاءٌ', 'pemberian'], ['مُعْطٍ', 'pemberi']], 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ'),
  r(['ك', 'ر', 'م'], 'mulia, memuliakan', 'Tsulatsi Bab 5 (كَرُمَ)', [['كَرِيمٌ', 'mulia'], ['كَرَمٌ', 'kemuliaan'], ['أَكْرَمَ', 'memuliakan'], ['مُكْرَمٌ', 'dimuliakan']], 'إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ'),
  r(['ش', 'ر', 'ف'], 'mulia, tinggi derajat', 'Tsulatsi Bab 5 (شَرُفَ)', [['شَرِيفٌ', 'mulia'], ['شَرَفٌ', 'kemuliaan'], ['تَشْرِيفٌ', 'penghormatan']], undefined),
  r(['ع', 'ظ', 'م'], 'agung, besar, mengagungkan', 'Tsulatsi Bab 5 (عَظُمَ)', [['عَظِيمٌ', 'agung'], ['عَظَمَةٌ', 'keagungan'], ['تَعْظِيمٌ', 'pengagungan']], 'وَعَرْشُهُ الْعَظِيمُ'),
  r(['ك', 'ب', 'ر'], 'besar, agung, sombong', 'Tsulatsi Bab 5 (كَبُرَ)', [['كَبِيرٌ', 'besar'], ['أَكْبَرُ', 'lebih besar'], ['تَكْبِيرٌ', 'takbir'], ['مُتَكَبِّرٌ', 'sombong']], 'وَلَرَبَّكَ فَكَبِّرْ'),
  r(['ص', 'غ', 'ر'], 'kecil, rendah, tashghir (Nahwu)', 'Tsulatsi Bab 5 (صَغُرَ)', [['صَغِيرٌ', 'kecil'], ['تَصْغِيرٌ', 'pengecilan kata'], ['أَصْغَرُ', 'lebih kecil']], undefined),
  r(['ق', 'ر', 'ب'], 'dekat, mendekatkan', 'Tsulatsi Bab 4 (قَرُبَ)', [['قَرِيبٌ', 'dekat'], ['قُرْبٌ', 'kedekatan'], ['تَقْرِيبٌ', 'ringkasan/pendekatan']], 'فَإِنِّي قَرِيبٌ'),
  r(['ب', 'ع', 'د'], 'jauh, menjauhkan', 'Tsulatsi Bab 5 (بَعُدَ)', [['بَعِيدٌ', 'jauh'], ['بُعْدٌ', 'kejauhan'], ['إِبْعَادٌ', 'penjauhan']], 'وَمَا هُوَ بِبَعِيدٍ'),
  r(['س', 'ب', 'ق'], 'mendahului, berlomba', 'Tsulatsi Bab 1/2 (سَبَقَ)', [['سَبَقَ', 'mendahului'], ['سَابِقٌ', 'terdahulu'], ['مُسَابَقَةٌ', 'perlombaan']], 'فَاسْتَبِقُوا الْخَيْرَاتِ'),
  r(['و', 'ج', 'د'], 'menemukan, ada, wujud', 'Mitsal Wawi (وَجَدَ - يَجِدُ)', [['وَجَدَ', 'menemukan'], ['وُجُودٌ', 'keberadaan'], ['مَوْجُودٌ', 'ada/ditemukan']], 'وَوَجَدَكَ ضَالًّا فَهَدَى'),
  r(['ف', 'ق', 'د'], 'hilang, kehilangan', 'Tsulatsi Bab 2 (فَقَدَ)', [['فَقَدَ', 'kehilangan'], ['مَفْقُودٌ', 'yang hilang'], ['فَقْدٌ', 'ketiadaan']], undefined),
  r(['ب', 'د', 'أ'], 'memulai, permulaan (mubtada’)', 'Mahmuz Lam (بَدَأَ - يَبْدَأُ)', [['بَدَأَ', 'memulai'], ['مُبْتَدَأٌ', 'mubtada’ (subjek)'], ['بِدَايَةٌ', 'permulaan']], 'كَمَا بَدَأَكُمْ تَعُودُونَ'),
  r(['خ', 'ت', 'م'], 'menutup, mengakhiri', 'Tsulatsi Bab 2 (خَتَمَ)', [['خَتَمَ', 'menutup'], ['خَاتِمٌ', 'penutup'], ['خَاتِمَةٌ', 'penutup/akhir']], 'خَتَمَ اللَّهُ عَلَى قُلُوبِهِمْ'),
  r(['ت', 'م', 'م'], 'sempurna, selesai (tam dalam Nahwu)', 'Mudha’af (تَمَّ - يَتِمُّ)', [['تَمَّ', 'sempurna'], ['تَامٌّ', 'kalimat/fi’il tam'], ['تَمَامٌ', 'kesempurnaan']], 'وَتَمَّتْ كَلِمَتُ رَبِّكَ'),
  r(['ك', 'م', 'ل'], 'lengkap, sempurna', 'Tsulatsi Bab 1/5 (كَمُلَ)', [['كَامِلٌ', 'sempurna'], ['كَمَالٌ', 'kesempurnaan'], ['إِكْمَالٌ', 'penyempurnaan']], 'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ'),
  r(['ن', 'ق', 'ص'], 'kurang, naqish (fi’il naqish)', 'Tsulatsi Bab 1 (نَقَصَ)', [['نَاقِصٌ', 'kurang/naqish'], ['نُقْصَانٌ', 'kekurangan']], undefined),
  r(['ز', 'ي', 'د'], 'bertambah, huruf tambahan (mazid)', 'Ajwaf Ya’i (زَادَ - يَزِيدُ)', [['زَادَ', 'menambah'], ['مَزِيدٌ', 'mazid (tambahan)'], ['زِيَادَةٌ', 'tambahan']], 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ'),
  r(['ج', 'م', 'ع'], 'mengumpulkan, bentuk jamak', 'Tsulatsi Bab 3 (جَمَعَ - يَجْمَعُ)', [['جَمَعَ', 'mengumpulkan'], ['جَمْعٌ', 'jamak'], ['مَجْمُوعٌ', 'terkumpul'], ['جَامِعَةٌ', 'universitas']], 'جَمَعَ مَالًا وَعَدَّدَهُ'),
  r(['ف', 'ر', 'ق'], 'memisahkan, membedakan', 'Tsulatsi Bab 1 (فَرَقَ)', [['فَرْقٌ', 'perbedaan'], ['فُرْقَانٌ', 'pembeda'], ['مُتَفَرِّقٌ', 'terpisah']], 'وَالْفُرْقَانِ'),
  r(['ق', 'س', 'م'], 'membagi, bersumpah (qasam)', 'Tsulatsi Bab 2 (قَسَمَ)', [['قَسَمٌ', 'sumpah'], ['قِسْمٌ', 'bagian'], ['تَقْسِيمٌ', 'pembagian']], 'نَحْنُ قَسَمْنَا بَيْنَهُمْ'),
  r(['و', 'ح', 'د'], 'esa, tunggal (mufrad/wahid)', 'Mitsal Wawi (وَحَدَ)', [['وَاحِدٌ', 'satu'], ['تَوْحِيدٌ', 'tauhid'], ['وَحْدَةٌ', 'kesatuan']], 'وَإِلٰهُكُمْ إِلٰهٌ وَاحِدٌ'),
  r(['ك', 'ث', 'ر'], 'banyak, memperbanyak', 'Tsulatsi Bab 5 (كَثُرَ)', [['كَثِيرٌ', 'banyak'], ['كَثْرَةٌ', 'banyaknya'], ['أَكْثَرُ', 'lebih banyak']], 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ'),
  r(['ق', 'ل', 'ل'], 'sedikit, menyedikitkan', 'Mudha’af (قَلَّ - يَقِلُّ)', [['قَلِيلٌ', 'sedikit'], ['أَقَلُّ', 'lebih sedikit'], ['قِلَّةٌ', 'sedikitnya']], 'وَقَلِيلٌ مِنْ عِبَادِيَ الشَّكُورُ'),
  r(['ق', 'د', 'ر'], 'mampu, takdir, muqaddar (Nahwu)', 'Tsulatsi Bab 1/2 (قَدَرَ)', [['قَدَرَ', 'mampu'], ['قَادِرٌ', 'Mahakuasa'], ['مُقَدَّرٌ', 'diperkirakan/takdir']], 'إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ'),
  r(['ق', 'و', 'ي'], 'kuat, berdaya', 'Lafif Maqrun (قَوِيَ)', [['قَوِيٌّ', 'kuat'], ['قُوَّةٌ', 'kekuatan'], ['تَقْوِيَةٌ', 'penguatan']], 'وَأَعِدُّوا لَهُمْ مَا اسْتَطَعْتُمْ مِنْ قُوَّةٍ'),
  r(['ض', 'ع', 'ف'], 'lemah, melipatgandakan', 'Tsulatsi Bab 5 (ضَعُفَ)', [['ضَعِيفٌ', 'lemah'], ['ضَعْفٌ', 'kelemahan'], ['مُضَاعَفٌ', 'mudha’af/ganda']], 'وَخُلِقَ الْإِنْسَانُ ضَعِيفًا'),
  r(['س', 'ه', 'ل'], 'mudah, memudahkan', 'Tsulatsi Bab 5 (سَهُلَ)', [['سَهْلٌ', 'mudah'], ['تَسْهِيلٌ', 'kemudahan/tashil']], undefined),
  r(['ي', 'س', 'ر'], 'mudah, lapang', 'Mitsal Ya’i (يَسَرَ)', [['يُسْرٌ', 'kemudahan'], ['يَسِيرٌ', 'ringan'], ['تَيْسِيرٌ', 'memudahkan']], 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا'),
  r(['ع', 'س', 'ر'], 'sulit, sempit', 'Tsulatsi Bab 4 (عَسُرَ)', [['عُسْرٌ', 'kesulitan'], ['عَسِيرٌ', 'sulit']], 'إِنَّ مَعَ الْعُسْرِ يُسْرًا'),
  r(['ف', 'ر', 'ح'], 'gembira, senang', 'Tsulatsi Bab 4 (فَرِحَ)', [['فَرِحَ', 'bergembira'], ['فَرَحٌ', 'kegembiraan']], 'فَبِذٰلِكَ فَلْيَفْرَحُوا'),
  r(['ح', 'ز', 'ن'], 'sedih, berduka', 'Tsulatsi Bab 4 (حَزِنَ)', [['حُزْنٌ', 'kesedihan'], ['حَزِينٌ', 'yang sedih']], 'لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا'),
  r(['خ', 'و', 'ف'], 'takut, khawatir', 'Ajwaf Wawi (خَافَ - يَخَافُ)', [['خَافَ', 'takut'], ['خَوْفٌ', 'rasa takut'], ['خَائِفٌ', 'yang takut']], 'وَلَا خَوْفٌ عَلَيْهِمْ'),
  r(['ر', 'ج', 'و'], 'berharap, menanti', 'Naqish Wawi (رَجَا - يَرْجُو)', [['رَجَا', 'berharap'], ['رَجَاءٌ', 'harapan'], ['رَاجٍ', 'pengharap']], 'فَمَنْ كَانَ يَرْجُو لِقَاءَ رَبِّهِ'),
  r(['و', 'ك', 'ل'], 'berserah, wakil, tawakal', 'Mitsal Wawi (وَكَلَ)', [['تَوَكَّلَ', 'bertawakal'], ['وَكِيلٌ', 'wakil/pelindung']], 'وَتَوَكَّلْ عَلَى اللَّهِ'),
  r(['ع', 'و', 'ن'], 'membantu, menolong', 'Ajwaf Wawi (أَعَانَ)', [['عَوْنٌ', 'bantuan'], ['اسْتَعَانَ', 'mohon tolong']], 'وَإِيَّاكَ نَسْتَعِينُ'),
  r(['ن', 'ف', 'ع'], 'bermanfaat, berguna', 'Tsulatsi Bab 3 (نَفَعَ - يَنْفَعُ)', [['نَفَعَ', 'bermanfaat'], ['نَافِعٌ', 'bermanfaat'], ['مَنْفَعَةٌ', 'manfaat']], 'وَالْعِلْمُ النَّافِعُ'),
  r(['ض', 'ر', 'ر'], 'bahaya, mudharat', 'Mudha’af (ضَرَّ - يَضُرُّ)', [['ضَرَرٌ', 'bahaya'], ['ضَرُورَةٌ', 'darurat/syi’ir']], 'لَا ضَرَرَ وَلَا ضِرَارَ'),
  r(['خ', 'ي', 'ر'], 'baik, kebaikan, memilih', 'Ajwaf Ya’i (خَارَ)', [['خَيْرٌ', 'kebaikan'], ['اخْتِيَارٌ', 'pilihan'], ['مُخْتَارٌ', 'terpilih']], 'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا'),
  r(['ش', 'ر', 'ر'], 'buruk, keburukan', 'Mudha’af (شَرَّ)', [['شَرٌّ', 'keburukan'], ['شِرِّيرٌ', 'jahat']], 'مِنْ شَرِّ مَا خَلَقَ'),
  r(['ح', 'س', 'ن'], 'baik, indah, ihsan', 'Tsulatsi Bab 5 (حَسُنَ)', [['حَسَنٌ', 'baik/indah'], ['إِحْسَانٌ', 'ihsan'], ['أَحْسَنُ', 'lebih baik']], 'هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ'),
  r(['ج', 'م', 'ل'], 'indah, kalimat (جُمْلَةٌ)', 'Tsulatsi Bab 5 (جَمُلَ)', [['جَمِيلٌ', 'indah'], ['جُمْلَةٌ', 'kalimat'], ['جَمَالٌ', 'keindahan']], 'فَاصْبِرْ صَبْرًا جَمِيلًا'),
  r(['ط', 'ي', 'ب'], 'baik, suci, harum', 'Ajwaf Ya’i (طَابَ)', [['طَيِّبٌ', 'baik/suci'], ['طُوبَى', 'kebahagiaan']], 'كَلِمَةً طَيِّبَةً'),
  r(['ط', 'ه', 'ر'], 'suci, bersuci', 'Tsulatsi Bab 1/5 (طَهُرَ)', [['طَهَارَةٌ', 'kesucian'], ['طَاهِرٌ', 'suci'], ['مُطَهَّرٌ', 'disucikan']], 'إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ'),
  r(['ن', 'و', 'ر'], 'cahaya, terang, menerangi', 'Ajwaf Wawi (نَارَ)', [['نُورٌ', 'cahaya'], ['مُنِيرٌ', 'bercahaya'], ['تَنْوِيرٌ', 'pencerahan']], 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ'),
  r(['ظ', 'ل', 'م'], 'gelap, zalim, menganiaya', 'Tsulatsi Bab 2 (ظَلَمَ - يَظْلِمُ)', [['ظُلْمٌ', 'kezaliman'], ['ظُلْمَةٌ', 'kegelapan'], ['ظَالِمٌ', 'zalim']], 'مِنَ الظُّلُمَاتِ إِلَى النُّورِ'),
  r(['ح', 'ي', 'ي'], 'hidup, memberi salam', 'Lafif Maqrun (حَيِيَ)', [['حَيَاةٌ', 'kehidupan'], ['حَيٌّ', 'hidup'], ['تَحِيَّةٌ', 'salam']], 'وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ'),
  r(['م', 'و', 'ت'], 'mati, wafat', 'Ajwaf Wawi (مَاتَ - يَمُوتُ)', [['مَوْتٌ', 'kematian'], ['مَيِّتٌ', 'jenazah/mati'], ['أَمَاتَ', 'mematikan']], 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ'),
  r(['ر', 'ز', 'ق'], 'rezeki, memberi rezeki', 'Tsulatsi Bab 1 (رَزَقَ)', [['رِزْقٌ', 'rezeki'], ['رَازِقٌ', 'pemberi rezeki'], ['مَرْزُوقٌ', 'diberi rezeki']], 'إِنَّ اللَّهَ هُوَ الرَّزَّاقُ'),
  r(['ب', 'ر', 'ك'], 'berkah, melimpah kebaikan', 'Tsulatsi Bab 1 (بَرَكَ)', [['بَرَكَةٌ', 'berkah'], ['مُبَارَكٌ', 'diberkahi'], ['تَبَارَكَ', 'Mahasuci']], 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ'),
  r(['س', 'ل', 'م'], 'selamat, damai, Islam, salim', 'Tsulatsi Bab 4 (سَلِمَ)', [['سَلَامٌ', 'kedamaian'], ['إِسْلَامٌ', 'Islam'], ['مُسْلِمٌ', 'muslim'], ['سَالِمٌ', 'salim/utuh']], 'سَلَامٌ قَوْلًا مِنْ رَبٍّ رَحِيمٍ'),
  r(['أ', 'م', 'ر'], 'memerintah, perkara, fi’il amr', 'Mahmuz Fa’ (أَمَرَ - يَأْمُرُ)', [['أَمْرٌ', 'perintah/perkara'], ['أَمِيرٌ', 'pemimpin'], ['مَأْمُورٌ', 'diperintah']], 'وَقَضَى رَبُّكَ'),
  r(['ن', 'ه', 'ي'], 'melarang, berakhir, nahyi', 'Naqish Ya’i (نَهَى - يَنْهَى)', [['نَهْيٌ', 'larangan'], ['نِهَايَةٌ', 'akhir'], ['مُنْتَهًى', 'puncak/akhir']], 'وَتَوَاصَوْا بِالصَّبْرِ'),
  r(['و', 'ج', 'ب'], 'wajib, harus, mesti', 'Mitsal Wawi (وَجَبَ - يَجِبُ)', [['وَاجِبٌ', 'wajib'], ['وُجُوبٌ', 'kewajiban'], ['إِيجَابٌ', 'afirmasi/ijab']], undefined),
  r(['ج', 'و', 'ز'], 'boleh, lewat, majaz', 'Ajwaf Wawi (جَازَ - يَجُوزُ)', [['جَائِزٌ', 'boleh/mubah'], ['جَوَازٌ', 'kebolehan'], ['مَجَازٌ', 'majaz/kiasan']], undefined),
  r(['ح', 'ر', 'م'], 'haram, suci, melarang', 'Tsulatsi Bab 1/5 (حَرُمَ)', [['حَرَامٌ', 'haram'], ['مُحَرَّمٌ', 'dilarang'], ['إِحْرَامٌ', 'ihram']], 'وَحَرَّمَ الرِّبَا'),
  r(['ح', 'ل', 'ل'], 'halal, menempati, mengurai', 'Mudha’af (حَلَّ - يَحِلُّ)', [['حَلَالٌ', 'halal'], ['مَحَلٌّ', 'kedudukan/tempat'], ['تَحْلِيلٌ', 'analisis']], 'وَأَحَلَّ اللَّهُ الْبَيْعَ'),
  r(['ش', 'ه', 'د'], 'menyaksikan, syahid, dalil syair', 'Tsulatsi Bab 4 (شَهِدَ - يَشْهَدُ)', [['شَاهِدٌ', 'saksi/dalil syawahid'], ['شَهَادَةٌ', 'kesaksian'], ['مَشْهَدٌ', 'pemandangan']], 'شَهِدَ اللَّهُ أَنَّهُ لَا إِلٰهَ إِلَّا هُوَ'),
  r(['ب', 'ي', 'ن'], 'jelas, menerangkan, bayyinah', 'Ajwaf Ya’i (بَانَ)', [['بَيَانٌ', 'penjelasan/balaghah'], ['مُبِينٌ', 'jelas/nyata'], ['بَيِّنَةٌ', 'bukti']], 'عَلَّمَهُ الْبَيَانَ'),
  r(['و', 'ض', 'ح'], 'jelas, terang (Audah)', 'Mitsal Wawi (وَضَحَ)', [['وَاضِحٌ', 'jelas'], ['أَوْضَحُ', 'lebih jelas'], ['إِيضَاحٌ', 'penjelasan']], undefined),
  r(['ظ', 'ه', 'ر'], 'tampak, zhahir, dhahir', 'Tsulatsi Bab 3 (ظَهَرَ)', [['ظَاهِرٌ', 'tampak/zhahir'], ['ظُهُورٌ', 'kemunculan'], ['مَظْهَرٌ', 'penampakan']], 'ظَهَرَ الْفَسَادُ'),
  r(['خ', 'ف', 'ي'], 'tersembunyi, khafiy, muqaddar', 'Naqish Ya’i (خَفِيَ)', [['خَفِيٌّ', 'tersembunyi'], ['إِخْفَاءٌ', 'penyembunyian']], undefined),
  r(['ر', 'ف', 'ع'], 'mengangkat, I’rab Rafa’', 'Tsulatsi Bab 3 (رَفَعَ - يَرْفَعُ)', [['رَفْعٌ', 'rafa’/angkat'], ['مَرْفُوعٌ', 'marfu’'], ['رَفِيعٌ', 'tinggi']], 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا'),
  r(['ن', 'ص', 'ب'], 'menegakkan, I’rab Nashab', 'Tsulatsi Bab 1 (نَصَبَ - يَنْصِبُ)', [['نَصْبٌ', 'nashab'], ['مَنْصُوبٌ', 'manshub'], ['نَاصِبٌ', '‘āmil nashab']], undefined),
  r(['ج', 'ر', 'ر'], 'menarik, I’rab Jar', 'Mudha’af (جَرَّ - يَجُرُّ)', [['جَرٌّ', 'jar/khafdh'], ['مَجْرُورٌ', 'majrur']], undefined),
  r(['ج', 'ز', 'م'], 'memutus, I’rab Jazm', 'Tsulatsi Bab 2 (جَزَمَ - يَجْزِمُ)', [['جَزْمٌ', 'jazm'], ['مَجْزُومٌ', 'majzum'], ['جَازِمٌ', '‘āmil jazm']], undefined),
  r(['ب', 'ن', 'ي'], 'membangun, kata mabni', 'Naqish Ya’i (بَنَى - يَبْنِي)', [['بِنَاءٌ', 'bangunan/mabni'], ['مَبْنِيٌّ', 'mabni'], ['بَنَى', 'membangun']], undefined),
  r(['ع', 'ر', 'ب'], 'menjelaskan, bahasa Arab, I’rab', 'Tsulatsi/Mazid (أَعْرَبَ)', [['إِعْرَابٌ', 'i’rab'], ['مُعْرَبٌ', 'mu’rab'], ['عَرَبِيٌّ', 'Arab']], 'بِلِسَانٍ عَرَبِيٍّ مُبِينٍ'),
  r(['ص', 'ر', 'ف'], 'memalingkan, ilmu Sharaf, munsharif', 'Tsulatsi Bab 2 (صَرَفَ)', [['صَرْفٌ', 'sharaf/morfologi'], ['مُنْصَرِفٌ', 'bertanwin'], ['مَمْنُوعٌ مِنَ الصَّرْفِ', 'tanpa tanwin']], undefined),
  r(['ن', 'ح', 'و'], 'arah, tujuan, ilmu Nahwu', 'Naqish Wawi (نَحَا - يَنْحُو)', [['نَحْوٌ', 'nahwu/arah'], ['نَحْوِيٌّ', 'pakar nahwu']], undefined),
  r(['ك', 'ل', 'م'], 'berbicara, kalam, kalimat', 'Mazid (كَلَّمَ - يُكَلِّمُ)', [['كَلَامٌ', 'kalam'], ['كَلِمَةٌ', 'kata/kalimah'], ['مُتَكَلِّمٌ', 'pembicara']], 'وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا'),
  r(['ل', 'ف', 'ظ'], 'mengucapkan, lafaz', 'Tsulatsi Bab 2 (لَفَظَ)', [['لَفْظٌ', 'lafaz'], ['لَفْظِيٌّ', 'lafzhi']], 'مَا يَلْفِظُ مِنْ قَوْلٍ'),
  r(['ق', 'ص', 'د'], 'bermaksud, menuju, moderat', 'Tsulatsi Bab 2 (قَصَدَ)', [['قَصْدٌ', 'maksud'], ['مَقْصِدٌ', 'tujuan'], ['مَقْصُودٌ', 'dimaksud']], 'وَمِنْهُمْ مُقْتَصِدٌ'),
  r(['ع', 'ن', 'ي'], 'memaksudkan, makna', 'Naqish Ya’i (عَنَى - يَعْنِي)', [['مَعْنًى', 'makna/arti'], ['مَعْنَوِيٌّ', 'ma‘nawi']], undefined),
  r(['د', 'ل', 'ل'], 'menunjukkan, dalil', 'Mudha’af (دَلَّ - يَدُلُّ)', [['دَلِيلٌ', 'dalil/bukti'], ['دَلَالَةٌ', 'petunjuk makna']], undefined),
  r(['ش', 'ر', 'ح'], 'melapangkan, mensyarahi kitab', 'Tsulatsi Bab 3 (شَرَحَ)', [['شَرْحٌ', 'penjelasan/syarah'], ['شَارِحٌ', 'pensyarah']], 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ'),
  r(['ف', 'س', 'ر'], 'menjelaskan, tafsir', 'Mazid (فَسَّرَ - يُفَسِّرُ)', [['تَفْسِيرٌ', 'tafsir'], ['مُفَسِّرٌ', 'mufassir']], 'وَأَحْسَنَ تَفْسِيرًا'),
  r(['أ', 'ص', 'ل'], 'akar, pokok, prinsip (ushul)', 'Mahmuz Fa’ (أَصُلَ)', [['أَصْلٌ', 'asal/pokok'], ['أُصُولٌ', 'ushul/prinsip'], ['أَصْلِيٌّ', 'asli']], 'أَصْلُهَا ثَابِتٌ'),
  r(['ف', 'ر', 'ع'], 'cabang, turunan (far’i)', 'Tsulatsi Bab 3 (فَرَعَ)', [['فَرْعٌ', 'cabang'], ['فَرْعِيٌّ', 'tanda far’i']], 'وَفَرْعُهَا فِي السَّمَاءِ'),
  r(['ق', 'ي', 'س'], 'mengukur, analogi (qiyas)', 'Ajwaf Ya’i (قَاسَ - يَقِيسُ)', [['قِيَاسٌ', 'qiyas'], ['قِيَاسِيٌّ', 'sesuai kaidah'], ['مَقِيسٌ', 'diqiyaskan']], undefined),
  r(['خ', 'ل', 'ف'], 'berbeda, khilaf, mengganti', 'Tsulatsi Bab 1 (خَلَفَ)', [['خِلَافٌ', 'perbedaan pendapat'], ['خَلِيفَةٌ', 'khalifah'], ['مُخْتَلِفٌ', 'berbeda']], undefined),
  r(['و', 'ف', 'ق'], 'sesuai, selaras, taufik', 'Mitsal Wawi (وَفِقَ)', [['مُوَافِقٌ', 'selaras'], ['تَوْفِيقٌ', 'taufik'], ['اتِّفَاقٌ', 'kesepakatan']], 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ'),
  r(['ت', 'ب', 'ع'], 'mengikuti, tawabi’ (Nahwu)', 'Tsulatsi Bab 4 (تَبِعَ - يَتْبَعُ)', [['تَابِعٌ', 'pengikut/tabi’'], ['تَوَابِعُ', 'tawabi’'], ['اتِّبَاعٌ', 'mengikuti']], 'وَاتَّبَعَ مِلَّةَ إِبْرَاهِيمَ'),
  r(['ب', 'د', 'ل'], 'mengganti, badal (Nahwu)', 'Tsulatsi Bab 2 (بَدَلَ)', [['بَدَلٌ', 'badal/pengganti'], ['تَبْدِيلٌ', 'perubahan']], undefined),
  r(['ع', 'ط', 'ف'], 'condong, ‘athaf (kata sambung)', 'Tsulatsi Bab 2 (عَطَفَ)', [['عَطْفٌ', '‘athaf'], ['مَعْطُوفٌ', 'ma‘thuf']], undefined),
  r(['و', 'ص', 'ف'], 'mensifati, na’at/sifat', 'Mitsal Wawi (وَصَفَ - يَصِفُ)', [['صِفَةٌ', 'sifat/na’at'], ['مَوْصُوفٌ', 'yang disifati'], ['وَصْفٌ', 'deskripsi']], undefined),
  r(['أ', 'ك', 'د'], 'menguatkan, taukid', 'Mazid (أَكَّدَ)', [['تَوْكِيدٌ', 'taukid/penegas'], ['مُؤَكَّدٌ', 'yang dikuatkan']], undefined),
  r(['ن', 'س', 'خ'], 'menghapus/mengubah hukum, nawasikh', 'Tsulatsi Bab 3 (نَسَخَ)', [['نَاسِخٌ', '‘āmil nasikh'], ['نَوَاسِخُ', 'nawasikh'], ['نُسْخَةٌ', 'salinan/manuskrip']], 'مَا نَنْسَخْ مِنْ آيَةٍ'),
  r(['ف', 'ع', 'ل'], 'melakukan, fi’il, fa’il', 'Tsulatsi Bab 3 (فَعَلَ - يَفْعَلُ)', [['فِعْلٌ', 'fi’il/perbuatan'], ['فَاعِلٌ', 'fa’il/pelaku'], ['مَفْعُولٌ', 'maf’ul/objek']], 'فَعَّالٌ لِمَا يُرِيدُ'),
  r(['س', 'م', 'و'], 'tinggi, bernama, isim', 'Naqish Wawi (سَمَا)', [['اسْمٌ', 'isim/nama'], ['سَمَاءٌ', 'langit'], ['تَسْمِيَةٌ', 'penamaan']], 'سَبِّحِ اسْمَ رَبِّكَ'),
  r(['ح', 'ر', 'ف'], 'ujung, tepi, huruf/partikel', 'Tsulatsi Bab 2 (حَرَفَ)', [['حَرْفٌ', 'huruf/partikel'], ['تَحْرِيفٌ', 'perubahan']], undefined),
  r(['ق', 'ص', 'ص'], 'mengisahkan, cerita (qishash)', 'Mudha’af (قَصَّ - يَقُصُّ)', [['قِصَّةٌ', 'kisah'], ['قَصَصٌ', 'cerita-cerita']], 'نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ'),
  r(['ن', 'ب', 'أ'], 'berita besar, nabi', 'Mahmuz Lam (نَبَأَ)', [['نَبِيٌّ', 'nabi'], ['نَبَأٌ', 'berita besar'], ['أَنْبِيَاءُ', 'para nabi']], 'عَمَّ يَتَسَاءَلُونَ عَنِ النَّبَإِ الْعَظِيمِ'),
  r(['د', 'ح', 'ر', 'ج'], 'menggelindingkan', 'Ruba’i Mujarrad (دَحْرَجَ - يُدَحْرِجُ)', [['دَحْرَجَ', 'menggelindingkan'], ['تَدَحْرَجَ', 'tergelinding'], ['دَحْرَجَةٌ', 'gelinding']], undefined),
  r(['و', 'س', 'و', 'س'], 'membisikkan was-was', 'Ruba’i Mujarrad (وَسْوَسَ - يُوَسْوِسُ)', [['وَسْوَسَ', 'membisikkan'], ['وَسْوَاسٌ', 'bisikan']], 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ'),
  r(['ت', 'ر', 'ج', 'م'], 'menerjemahkan, biografi', 'Ruba’i Mujarrad (تَرْجَمَ)', [['تَرْجَمَ', 'menerjemahkan'], ['تَرْجَمَةٌ', 'terjemah'], ['مُتَرْجِمٌ', 'penerjemah']], undefined),
  r(['ق', 'ر', 'ر'], 'menetap, mantap, keputusan', 'Mudha’af (قَرَّ - يَقِرُّ)', [['قَرَارٌ', 'keputusan'], ['تَقْرِيرٌ', 'laporan'], ['مُسْتَقِرٌّ', 'menetap']], undefined),
  r(['ع', 'د', 'د'], 'menghitung, bilangan (‘adad)', 'Mudha’af (عَدَّ - يَعُدُّ)', [['عَدَدٌ', 'bilangan'], ['مَعْدُودٌ', 'yang dihitung'], ['عَدَّدَ', 'menghitung']], 'جَمَعَ مَالًا وَعَدَّدَهُ'),
  r(['ك', 'و', 'ن'], 'ada, menjadi (kana)', 'Ajwaf Wawi (كَانَ - يَكُونُ)', [['كَانَ', 'dahulu/adalah'], ['كَوْنٌ', 'alam/keadaan'], ['مَكَانٌ', 'tempat']], 'كُنْ فَيَكُونُ'),
  r(['ص', 'ي', 'ر'], 'menjadi, berakhir (shara)', 'Ajwaf Ya’i (صَارَ - يَصِيرُ)', [['صَارَ', 'menjadi'], ['مَصِيرٌ', 'tempat kembali']], 'وَإِلَى اللَّهِ الْمَصِيرُ'),
  r(['م', 'ث', 'ل'], 'serupa, contoh (mitsal)', 'Tsulatsi Bab 1 (مَثَلَ)', [['مَثَلٌ', 'perumpamaan'], ['مِثَالٌ', 'contoh'], ['تَمْثِيلٌ', 'pemisalan']], 'وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا'),
  r(['و', 'ز', 'ن'], 'menimbang, pola kata (wazan)', 'Mitsal Wawi (وَزَنَ - يَزِنُ)', [['وَزْنٌ', 'wazan/timbangan'], ['مِيزَانٌ', 'neraca']], 'وَأَقِيمُوا الْوَزْنَ بِالْقِسْطِ'),
  r(['ش', 'ب', 'ه'], 'serupa, mirip (tasybih)', 'Tsulatsi Bab 4 (شَبِهَ)', [['تَشْبِيهٌ', 'tasybih/perumpamaan'], ['شِبْهُ الْجُمْلَةِ', 'syibhul jumlah']], undefined),
  r(['غ', 'ي', 'ر'], 'berubah, selain (ghairu)', 'Ajwaf Ya’i (غَارَ)', [['غَيْرُ', 'selain'], ['تَغْيِيرٌ', 'perubahan']], 'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ'),
  r(['س', 'و', 'ي'], 'sama, rata, istitsna (siwa)', 'Lafif Maqrun (سَوِيَ)', [['سِوَى', 'selain'], ['سَوَاءٌ', 'sama'], ['اسْتَوَى', 'setara']], 'هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ'),
  r(['ث', 'ن', 'ي'], 'melipat, dua (mutsanna), istitsna', 'Naqish Ya’i (ثَنَى - يَثْنِي)', [['مُثَنًّى', 'mutsanna (dua)'], ['اسْتِثْنَاءٌ', 'pengecualian'], ['ثَانٍ', 'kedua']], undefined),
  r(['أ', 'و', 'ل'], 'kembali, awal, ta’wil', 'Ajwaf Wawi (آلَ)', [['أَوَّلُ', 'pertama'], ['تَأْوِيلٌ', 'ta’wil/interpretasi']], 'وَتَأْوِيلُ الْأَحَادِيثِ'),
  r(['ع', 'ر', 'ف'], 'mengetahui, ma’rifat, kebaikan', 'Tsulatsi Bab 2 (عَرَفَ - يَعْرِفُ)', [['مَعْرِفَةٌ', 'ma’rifah'], ['مَعْرُوفٌ', 'kebaikan'], ['عُرْفٌ', 'kebiasaan']], 'وَيَأْمُرُونَ بِالْمَعْرُوفِ'),
  r(['ن', 'ك', 'ر'], 'mengingkari, nakirah', 'Tsulatsi Bab 4 (نَكِرَ)', [['نَكِرَةٌ', 'isim nakirah'], ['مُنْكَرٌ', 'kemungkaran'], ['إِنْكَارٌ', 'pengingkaran']], 'وَيَنْهَوْنَ عَنِ الْمُنْكَرِ'),
  r(['ط', 'ل', 'ق'], 'lepas, mutlak (maf’ul mutlaq)', 'Tsulatsi Bab 1 (طَلَقَ)', [['مُطْلَقٌ', 'mutlak'], ['انْطَلَقَ', 'berangkat']], undefined),
  r(['ح', 'و', 'ل'], 'berubah, kondisi (hal)', 'Ajwaf Wawi (حَالَ)', [['حَالٌ', 'keadaan/hal'], ['مَحَالٌ', 'mustahil']], undefined),
  r(['م', 'ي', 'ز'], 'membedakan, tamyiz', 'Ajwaf Ya’i (مَازَ - يَمِيزُ)', [['تَمْيِيزٌ', 'tamyiz/penjelas'], ['مُمَيَّزٌ', 'yang dibedakan']], undefined),
  r(['ن', 'ع', 'ت'], 'mensifati, na’at', 'Tsulatsi Bab 3 (نَعَتَ)', [['نَعْتٌ', 'na’at/sifat'], ['مَنْعُوتٌ', 'man’ut']], undefined),
  r(['ج', 'ر', 'ي'], 'mengalir, berjalan', 'Naqish Ya’i (جَرَى - يَجْرِي)', [['جَرَى', 'mengalir'], ['مَجْرًى', 'aliran']], 'تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ'),
  r(['ص', 'ح', 'ح'], 'benar, shahih, sehat', 'Mudha’af (صَحَّ - يَصِحُّ)', [['صَحِيحٌ', 'shahih/benar'], ['صِحَّةٌ', 'kesehatan']], undefined),
  r(['ع', 'ل', 'ل'], 'sakit, huruf ‘illat, alasan (‘illah)', 'Mudha’af (عَلَّ)', [['عِلَّةٌ', 'alasan/‘illah'], ['مُعْتَلٌّ', 'fi’il mu’tal']], undefined),
  r(['ر', 'و', 'ي'], 'meriwayatkan, air segar', 'Lafif Maqrun (رَوَى)', [['رِوَايَةٌ', 'riwayat'], ['رَاوٍ', 'perawi']], undefined),
  r(['س', 'ن', 'د'], 'bersandar, musnad/sanad', 'Tsulatsi Bab 1 (سَنَدَ)', [['مُسْنَدٌ', 'musnad'], ['إِسْنَادٌ', 'sandaran kalimat'], ['سَنَدٌ', 'sanad']], undefined),
  r(['خ', 'ب', 'ر'], 'memberitahu, khabar (predikat)', 'Tsulatsi Bab 1 (خَبَرَ)', [['خَبَرٌ', 'khabar/predikat'], ['خَبِيرٌ', 'Maha Mengetahui']], 'وَاللَّهُ خَبِيرٌ بِمَا تَعْمَلُونَ'),
  r(['أ', 'ل', 'ف'], 'akrab, menyusun, seribu (Alfiyyah)', 'Tsulatsi Bab 2/4 (أَلِفَ)', [['أَلْفِيَّةٌ', 'syair 1000 bait'], ['تَأْلِيفٌ', 'karya tulis']], undefined),
  r(['ش', 'ع', 'ر'], 'merasa, syair Arab', 'Tsulatsi Bab 1 (شَعَرَ)', [['شِعْرٌ', 'syair'], ['شَاعِرٌ', 'penyair'], ['شُعُورٌ', 'perasaan']], 'وَمَا عَلَّمْنَاهُ الشِّعْرَ'),
  r(['ن', 'ظ', 'م'], 'merangkai, nadhom', 'Tsulatsi Bab 2 (نَظَمَ)', [['نَظْمٌ', 'nadhom/syair'], ['نِظَامٌ', 'sistem']], undefined),
  r(['ب', 'ل', 'غ'], 'sampai, fasih (Balaghah)', 'Tsulatsi Bab 1 (بَلَغَ - يَبْلُغُ)', [['بَلَاغَةٌ', 'ilmu balaghah'], ['بَلِيغٌ', 'fasih/mendalam'], ['بَلَاغٌ', 'penyampaian']], 'وَعَلَى الرَّسُولِ الْبَلَاغُ'),
  r(['ف', 'ص', 'ح'], 'fasih, jelas', 'Tsulatsi Bab 5 (فَصُحَ)', [['فَصِيحٌ', 'fasih'], ['فَصَاحَةٌ', 'kefasihan'], ['فُصْحَى', 'Arab baku']], undefined),
  r(['أ', 'د', 'ب'], 'adab, sastra, sopan', 'Tsulatsi Bab 5 (أَدُبَ)', [['أَدَبٌ', 'adab/sastra'], ['أَدِيبٌ', 'sastrawan'], ['تَأْدِيبٌ', 'pendidikan adab']], undefined),
  r(['ح', 'ق', 'ق'], 'benar, hak, hakiki', 'Mudha’af (حَقَّ - يَحِقُّ)', [['حَقٌّ', 'kebenaran/hak'], ['حَقِيقَةٌ', 'hakikat'], ['تَحْقِيقٌ', 'penelitian naskah']], 'وَتَوَاصَوْا بِالْحَقِّ'),
  r(['ب', 'ط', 'ل'], 'batil, sia-sia', 'Tsulatsi Bab 1 (بَطَلَ)', [['بَاطِلٌ', 'batil'], ['إِبْطَالٌ', 'pembatalan']], 'وَزَهَقَ الْبَاطِلُ'),
  r(['ص', 'و', 'ب'], 'benar tepat, menimpa', 'Ajwaf Wawi (صَابَ)', [['صَوَابٌ', 'tepat/benar'], ['مُصِيبَةٌ', 'musibah']], undefined),
  r(['خ', 'ط', 'أ'], 'keliru, salah', 'Mahmuz Lam (خَطِئَ)', [['خَطَأٌ', 'kesalahan'], ['خَاطِئٌ', 'yang keliru']], undefined),
  r(['ع', 'ل', 'ق'], 'bergantung, berkaitan (muta’alliq)', 'Tsulatsi Bab 4 (عَلِقَ)', [['مُتَعَلِّقٌ', 'terkait (‘amil)'], ['عَلَقٌ', 'segumpal darah']], 'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ'),
  r(['ر', 'ب', 'ط'], 'mengikat, rabith/pengikat', 'Tsulatsi Bab 1 (رَبَطَ)', [['رَابِطٌ', 'pengikat'], ['رِبَاطٌ', 'ikatan']], undefined),
  r(['ج', 'و', 'ب'], 'menjawab, jawab syarat', 'Ajwaf Wawi (أَجَابَ)', [['جَوَابٌ', 'jawaban'], ['مُجِيبٌ', 'Maha Mengabulkan']], 'أُجِيبُ دَعْوَةَ الدَّاعِ'),
  r(['ش', 'ر', 'ط'], 'syarat, ketentuan', 'Tsulatsi Bab 1 (شَرَطَ)', [['شَرْطٌ', 'syarat'], ['شَرْطِيٌّ', 'bersyarat']], undefined),
  r(['د', 'ي', 'ن'], 'agama, berhutang, balasan', 'Ajwaf Ya’i (دَانَ)', [['دِينٌ', 'agama/balasan'], ['دَيْنٌ', 'hutang']], 'مَالِكِ يَوْمِ الدِّينِ'),
  r(['ق', 'ض', 'ي'], 'memutuskan, menunaikan', 'Naqish Ya’i (قَضَى - يَقْضِي)', [['قَضَاءٌ', 'keputusan'], ['قَاضٍ', 'hakim/isim manqush']], 'وَقَضَى رَبُّكَ'),
  r(['ف', 'ت', 'ي'], 'memberi fatwa, pemuda', 'Naqish Ya’i (أَفْتَى)', [['فَتْوَى', 'fatwa'], ['فَتًى', 'pemuda/isim maqshur']], undefined),
  r(['س', 'ل', 'ط'], 'berkuasa, menguasai', 'Tsulatsi/Mazid (سَلَّطَ)', [['سُلْطَانٌ', 'kekuasaan/bukti'], ['تَسَلُّطٌ', 'penguasaan']], undefined),
  r(['ك', 'ف', 'ي'], 'mencukupi', 'Naqish Ya’i (كَفَى - يَكْفِي)', [['كَفَى', 'cukup'], ['كِفَايَةٌ', 'kecukupan']], 'فَسَيَكْفِيكَهُمُ اللَّهُ'),
  r(['ل', 'ز', 'م'], 'tetap, wajib, fi’il lazim', 'Tsulatsi Bab 4 (لَزِمَ - يَلْزَمُ)', [['لَازِمٌ', 'fi’il lazim (intransitif)'], ['إِلْزَامٌ', 'keharusan']], 'أَنُلْزِمُكُمُوهَا'),
  r(['ع', 'د', 'و'], 'melampaui, muta’addi (transitif)', 'Naqish Wawi (عَدَا)', [['مُتَعَدٍّ', 'fi’il muta’addi (butuh objek)'], ['عَدُوٌّ', 'musuh']], undefined),
  r(['ص', 'ل', 'ي'], 'mendoakan / bershalawat', 'Naqish Ya’i (صَلَّى)', [['صَلَاةٌ', 'shalat/doa'], ['صَلَوَاتٌ', 'shalawat']], 'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ'),
  r(['ق', 'ب', 'ل'], 'menerima, menghadap, sebelum', 'Tsulatsi Bab 4 (قَبِلَ - يَقْبَلُ)', [['قَبِلَ', 'menerima'], ['قِبْلَةٌ', 'kiblat'], ['مُقْبِلٌ', 'yang datang']], 'فَتَقَبَّلَهَا رَبُّهَا'),
  r(['د', 'ب', 'ر'], 'merenungi (tadabbur), belakang', 'Mazid (تَدَبَّرَ)', [['تَدَبُّرٌ', 'tadabbur'], ['دُبُرٌ', 'belakang']], 'أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ'),
  r(['غ', 'ن', 'ي'], 'kaya, cukup, mandiri', 'Naqish Ya’i (غَنِيَ)', [['غَنِيٌّ', 'kaya/tidak butuh'], ['غِنًى', 'kekayaan']], 'وَوَجَدَكَ عَائِلًا فَأَغْنَى'),
  r(['ف', 'ق', 'ر'], 'fakir, butuh', 'Tsulatsi Bab 5 (فَقُرَ)', [['فَقِيرٌ', 'fakir'], ['فَقْرٌ', 'kemiskinan']], 'أَنْتُمُ الْفُقَرَاءُ إِلَى اللَّهِ'),
  r(['و', 'ص', 'ي'], 'berwasiat, berpesan', 'Lafif Mafruq (وَصَّى)', [['وَصِيَّةٌ', 'wasiat'], ['تَوَاصَى', 'saling berwasiat']], 'وَتَوَاصَوْا بِالْحَقِّ'),
];

function normalizeArabic(raw: string): string {
  return stripTashkeel(raw)
    .replace(/[.,;:!?؟،؛«»"()\[\]{}ـ۞]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function normalizeRootKey(root: string): string {
  return root.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}

const PREFIXES = ['و', 'ف', 'ب', 'ك', 'ل', 'س', 'ال', 'وال', 'فال', 'بال', 'كال', 'لل', 'است', 'مست', 'مت', 'م', 'ي', 'ت', 'ن', 'ا'];
const SUFFIXES = ['كموها', 'يكهم', 'هما', 'كم', 'هم', 'هن', 'نا', 'ها', 'ون', 'ين', 'ان', 'ات', 'تم', 'تن', 'وا', 'ه', 'ك', 'ي'];

function detectWazan(norm: string): string {
  if (/^است.+ا.$/.test(norm)) return 'Pola Istif‘āl (اِسْتِفْعَال) — Mashdar Mazid X';
  if (/^مست.+$/.test(norm)) return 'Pola Mustaf‘il/Mustaf‘al (مُسْتَفْعِل) — Isim Fa’il/Maf’ul X';
  if (/^است.+$/.test(norm)) return 'Pola Istaf‘ala (اِسْتَفْعَلَ) — Mazid Bab X';
  if (/^مت.+$/.test(norm)) return 'Pola Mutafa‘‘il/Mutafā‘il — Mazid V/VI';
  if (/^ت.+ي.$/.test(norm)) return 'Pola Taf‘īl (تَفْعِيل) — Mashdar Mazid II';
  if (/^م.+و.$/.test(norm) && norm.length === 5) return 'Pola Maf‘ūl (مَفْعُول) — Isim Maf’ul';
  if (/^م.+$/.test(norm) && norm.length === 4) return 'Pola Maf‘al/Maf‘il/Mu‘fil — Isim Makan / Mazid IV';
  if (/^.ا.+/.test(norm) && norm.length === 4) return 'Pola Fā‘il (فَاعِل) — Isim Fa’il';
  if (/^ان.+$/.test(norm)) return 'Pola Infa‘ala (اِنْفَعَلَ) — Mazid VII';
  if (norm.length === 3) return 'Pola Dasar Tsulatsi (فَعَلَ / فَعِلَ / فَعُلَ)';
  return 'Bentuk Isim/Fi’il Turunan (Musytaq)';
}

function peelAffixes(norm: string): { stem: string; note?: string } {
  let s = norm;
  const removed: string[] = [];
  for (const pre of ['وال', 'فال', 'بال', 'كال', 'لل', 'ال', 'است', 'مست', 'مت']) {
    if (s.startsWith(pre) && s.length - pre.length >= 3) {
      s = s.slice(pre.length);
      removed.push(`+${pre}`);
      break;
    }
  }
  for (const suf of SUFFIXES) {
    if (s.endsWith(suf) && s.length - suf.length >= 3) {
      s = s.slice(0, s.length - suf.length);
      removed.push(`${suf}+`);
      break;
    }
  }
  // If still > 3 chars, peel 1 leading clitic/imperfect letter
  if (s.length > 3 && PREFIXES.includes(s[0])) {
    removed.push(`+${s[0]}`);
    s = s.slice(1);
  }
  return {
    stem: s,
    note: removed.length ? `Imbuhan dikupas: ${removed.join(', ')}` : undefined,
  };
}

function isSubsequence(sub: string, full: string): boolean {
  let i = 0;
  for (let j = 0; j < full.length && i < sub.length; j++) {
    if (full[j] === sub[i]) i++;
  }
  return i === sub.length;
}

export function lookupArabicWord(rawQuery: string): WordLookupResult {
  const cleanRaw = rawQuery.trim().split(/\s+/)[0] ?? rawQuery.trim();
  const normalized = normalizeArabic(cleanRaw);
  const { stem, note } = peelAffixes(normalized);

  // 1. Direct exact root or derivative match
  let found: RootLexiconEntry | null = null;
  for (const entry of ARABIC_ROOTS_LEXICON) {
    const rk = normalizeRootKey(entry.root);
    if (rk === normalized || rk === stem) {
      found = entry;
      break;
    }
    if (
      entry.derivatives.some((d) => {
        const dn = normalizeArabic(d.ar);
        return dn === normalized || dn === stem;
      })
    ) {
      found = entry;
      break;
    }
  }

  // 2. Weak/consonant subsequence match (for stems with infixed alif/waw/ya)
  if (!found && stem.length >= 3) {
    const consonants = stem.replace(/[اوي]/g, '');
    if (consonants.length >= 3) {
      found =
        ARABIC_ROOTS_LEXICON.find((e) => {
          const rk = normalizeRootKey(e.root);
          return isSubsequence(consonants.slice(0, 3), rk) && rk.length === 3;
        }) ?? null;
    }
  }

  // 3. Exact 3-letter consonant match inside full normalized word
  if (!found && normalized.length >= 3) {
    found =
      ARABIC_ROOTS_LEXICON.find((e) => {
        const rk = normalizeRootKey(e.root);
        if (rk.length !== 3) return false;
        const weakStripped = rk.replace(/[اوي]/g, '');
        return (
          (weakStripped.length === 2 && isSubsequence(rk, stem)) ||
          stem.includes(rk)
        );
      }) ?? null;
  }

  // 4. Space-separated root input (e.g. "ك ت ب")
  if (!found && rawQuery.includes(' ')) {
    const compact = normalizeArabic(rawQuery.replace(/\s+/g, ''));
    found = ARABIC_ROOTS_LEXICON.find((e) => normalizeRootKey(e.root) === compact) ?? null;
  }

  const estimatedRoot = found
    ? found.letters.join(' - ')
    : stem.slice(0, 3).split('').join(' - ');

  const encoded = encodeURIComponent(stripTashkeel(cleanRaw));

  return {
    query: cleanRaw,
    normalized,
    detectedWazan: found ? found.wazanNote : detectWazan(normalized),
    estimatedRoot,
    entry: found,
    peeledNote: note,
    almaanyUrl: `https://www.almaany.com/id/dict/ar-id/${encoded}/`,
    almanacUrl: `https://ejtaal.net/aa/#hw4=${encoded}`,
  };
}
