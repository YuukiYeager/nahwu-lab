import type { LevelId } from '../types/nahwu';

export interface WizardStep {
  promptId: string;
  options: { label: string; isCorrect: boolean; feedbackId: string }[];
}

export interface AlMiftahCase {
  id: string;
  level: LevelId;
  titleId: string;
  sourceBook: string;
  beforeGundul: string;
  targetGundul: string;
  afterGundul: string;
  targetVocalized: string;
  fullVocalized: string;
  translationId: string;
  steps: [WizardStep, WizardStep, WizardStep, WizardStep, WizardStep];
  irabSummaryAr: string;
  irabSummaryId: string;
}

export const AL_MIFTAH_CASES: AlMiftahCase[] = [
  {
    id: 'mw-1',
    level: 1,
    titleId: 'Fa’il di Jumlah Fi’liyyah',
    sourceBook: 'Al-Ajurrumiyyah',
    beforeGundul: 'كتب',
    targetGundul: 'الطالب',
    afterGundul: 'الدرس',
    targetVocalized: 'الطَّالِبُ',
    fullVocalized: 'كَتَبَ الطَّالِبُ الدَّرْسَ',
    translationId: 'Siswa itu telah menulis pelajaran.',
    steps: [
      {
        promptId: 'Langkah 1 — Apa jenis kata ini?',
        options: [
          { label: 'Isim (اسم)', isCorrect: true, feedbackId: 'Benar! Tandanya diawali alif lam (ال).' },
          { label: 'Fi’il (فعل)', isCorrect: false, feedbackId: 'Kurang tepat. Fi’il tidak pernah menerima awalan ال.' },
          { label: 'Harf (حرف)', isCorrect: false, feedbackId: 'Kurang tepat. Kata ini punya makna mandiri & menerima ال.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Apa bentuk bilangan/jenis Isimnya?',
        options: [
          { label: 'Isim Mufrad', isCorrect: true, feedbackId: 'Tepat! Menunjukkan 1 orang siswa.' },
          { label: 'Isim Mutsanna', isCorrect: false, feedbackId: 'Tidak ada akhiran انِ atau يْنِ.' },
          { label: 'Jamak Mudzakkar Salim', isCorrect: false, feedbackId: 'Tidak ada akhiran ونَ atau ينَ.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Apakah kata ini Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab (berubah akhir)', isCorrect: true, feedbackId: 'Benar! Isim mufrad berhukum mu’rab.' },
          { label: 'Mabni (tetap)', isCorrect: false, feedbackId: 'Salah. Kata ini bukan dhamir, isim isyarah, atau maushul.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Apa ‘Āmil & kedudukannya?',
        options: [
          { label: 'Fa’il dari كَتَبَ → Marfu’', isCorrect: true, feedbackId: 'Mantap! Dialah pelaku yang melakukan penulisan.' },
          { label: 'Maf’ul Bih → Manshub', isCorrect: false, feedbackId: 'Yang ditulis adalah الدَّرْسَ, bukan siswanya.' },
          { label: 'Majrur karena Huruf Jar', isCorrect: false, feedbackId: 'Tidak ada huruf jar sebelumnya.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Pilih harakat akhir yang sahih!',
        options: [
          { label: 'الطَّالِبُ (Dhammah)', isCorrect: true, feedbackId: 'Mumtaz! Tanda rafa’ isim mufrad adalah dhammah.' },
          { label: 'الطَّالِبَ (Fathah)', isCorrect: false, feedbackId: 'Fathah itu tanda nashab, padahal ini fa’il.' },
          { label: 'الطَّالِبِ (Kasrah)', isCorrect: false, feedbackId: 'Kasrah itu tanda jar.' },
        ],
      },
    ],
    irabSummaryAr: 'الطَّالِبُ: فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ.',
    irabSummaryId: 'Fa’il (pelaku) berhukum Rafa’ dengan tanda dhammah zhahirah karena Isim Mufrad.',
  },
  {
    id: 'mw-2',
    level: 1,
    titleId: 'Isim Majrur dengan Huruf Jar',
    sourceBook: 'Al-Ajurrumiyyah',
    beforeGundul: 'الكتاب في',
    targetGundul: 'المسجد',
    afterGundul: '',
    targetVocalized: 'الْمَسْجِدِ',
    fullVocalized: 'الْكِتَابُ فِي الْمَسْجِدِ',
    translationId: 'Buku itu ada di dalam masjid.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata المَسْجِد?',
        options: [
          { label: 'Isim', isCorrect: true, feedbackId: 'Benar! Diawali ال dan didahului huruf jar فِي.' },
          { label: 'Fi’il', isCorrect: false, feedbackId: 'Huruf jar tidak pernah masuk ke fi’il.' },
          { label: 'Harf', isCorrect: false, feedbackId: 'Masjid adalah kata benda bermakna tempat.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Kategori kata?',
        options: [
          { label: 'Isim Mufrad Munsharif', isCorrect: true, feedbackId: 'Benar! Satu masjid, bukan shighat muntahal jumu’.' },
          { label: 'Mamnu’ min ash-Sharf', isCorrect: false, feedbackId: 'مَسْجِد itu mufrad; yang mamnu’ adalah jamaknya (مَسَاجِد).' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Tepat! Harakat akhirnya mengikuti ‘āmil.' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Tidak termasuk golongan isim mabni.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Deteksi ‘Āmil sebelumnya!',
        options: [
          { label: 'Didahului فِي → Majrur', isCorrect: true, feedbackId: 'Benar! فِي adalah huruf jar yang menjarkan isim setelahnya.' },
          { label: 'Khabar langsung → Marfu’', isCorrect: false, feedbackId: 'Khabarnya adalah syibhul jumlah (jar-majrur), bukan kata ini sendirian.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Tentukan harakat akhir!',
        options: [
          { label: 'الْمَسْجِدِ (Kasrah)', isCorrect: true, feedbackId: 'Benar sekali! Tanda jar isim mufrad adalah kasrah.' },
          { label: 'الْمَسْجِدُ (Dhammah)', isCorrect: false, feedbackId: 'Dhammah untuk rafa’.' },
          { label: 'الْمَسْجِدَ (Fathah)', isCorrect: false, feedbackId: 'Fathah untuk jar hanya pada mamnu’ min ash-sharf.' },
        ],
      },
    ],
    irabSummaryAr: 'الْمَسْجِدِ: اسْمٌ مَجْرُورٌ بِـ(فِي) وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ.',
    irabSummaryId: 'Isim majrur oleh فِي dengan tanda kasrah karena Isim Mufrad.',
  },
  {
    id: 'mw-3',
    level: 1,
    titleId: 'Asma’ul Khamsah sebagai Maf’ul Bih',
    sourceBook: 'Al-Ajurrumiyyah',
    beforeGundul: 'رأيت',
    targetGundul: 'أخـ...',
    afterGundul: 'في السوق',
    targetVocalized: 'أَخَاكَ',
    fullVocalized: 'رَأَيْتُ أَخَاكَ فِي السُّوقِ',
    translationId: 'Aku melihat saudaramu di pasar.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata أَخَا?',
        options: [
          { label: 'Isim', isCorrect: true, feedbackId: 'Benar! Termasuk Isim yang lima (Asma’ul Khamsah).' },
          { label: 'Fi’il', isCorrect: false, feedbackId: 'Bukan kata kerja.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Termasuk kategori khusus apa?',
        options: [
          { label: 'Asma’ul Khamsah (mudhaf ke selain ya mutakallim)', isCorrect: true, feedbackId: 'Benar! Tanda i’rabnya memakai huruf (و/ا/ي).' },
          { label: 'Isim Mutsanna', isCorrect: false, feedbackId: 'Akhiran alif ini tanda nashab, bukan bermakna dua.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab dengan huruf', isCorrect: true, feedbackId: 'Tepat! I’rab niyabah (pengganti harakat).' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Asma’ul khamsah yang memenuhi syarat hukumnya mu’rab.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Kedudukan setelah رَأَيْتُ?',
        options: [
          { label: 'Maf’ul Bih → Manshub', isCorrect: true, feedbackId: 'Benar! Pelakunya adalah تُ (dhamir aku), jadi saudaramu adalah objek.' },
          { label: 'Fa’il → Marfu’', isCorrect: false, feedbackId: 'Fa’ilnya sudah ada, yaitu dhamir تَ/تُ pada رَأَيْتُ.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Pilih bentuk yang benar!',
        options: [
          { label: 'أَخَاكَ (dengan Alif)', isCorrect: true, feedbackId: 'Benar! Asma’ul khamsah manshub dengan Alif.' },
          { label: 'أَخُوكَ (dengan Waw)', isCorrect: false, feedbackId: 'Waw dipakai ketika Rafa’.' },
          { label: 'أَخِيكَ (dengan Ya)', isCorrect: false, feedbackId: 'Ya dipakai ketika Jar.' },
        ],
      },
    ],
    irabSummaryAr: 'أَخَاكَ: مَفْعُولٌ بِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْأَلِفُ لِأَنَّهُ مِنَ الْأَسْمَاءِ الْخَمْسَةِ.',
    irabSummaryId: 'Maf’ul bih manshub dengan tanda Alif sebagai ganti fathah.',
  },
  {
    id: 'mw-4',
    level: 1,
    titleId: 'Fi’il Mudhari’ Setelah لَنْ',
    sourceBook: 'Al-Ajurrumiyyah',
    beforeGundul: 'لن',
    targetGundul: 'يكتب',
    afterGundul: 'الكسول الدرس',
    targetVocalized: 'يَكْتُبَ',
    fullVocalized: 'لَنْ يَكْتُبَ الْكَسُولُ الدَّرْسَ',
    translationId: 'Orang malas itu tidak akan menulis pelajaran.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata يكتب?',
        options: [
          { label: 'Fi’il Mudhari’', isCorrect: true, feedbackId: 'Benar! Diawali huruf mudhara’ah ي dan menerima لَنْ.' },
          { label: 'Isim', isCorrect: false, feedbackId: 'Tidak menerima tanwin/ال.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Jenis akhir fi’ilnya?',
        options: [
          { label: 'Shahih Akhir', isCorrect: true, feedbackId: 'Benar! Berakhir huruf ب, bukan huruf ‘illat.' },
          { label: 'Af’alul Khamsah', isCorrect: false, feedbackId: 'Tidak diakhiri انِ/ونَ/ينَ.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Benar! Mudhari’ tanpa nun taukid/niswah adalah mu’rab.' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Hanya madhi, amr, dan mudhari’ bernun taukid/niswah yang mabni.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Pengaruh ‘Āmil لَنْ?',
        options: [
          { label: 'Menashabkan (Nashib)', isCorrect: true, feedbackId: 'Tepat! لَنْ termasuk amil nawashib.' },
          { label: 'Menjazmkan (Jazim)', isCorrect: false, feedbackId: 'Yang menjazmkan itu لَمْ, bukan لَنْ.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Harakat akhir يكتب?',
        options: [
          { label: 'يَكْتُبَ (Fathah)', isCorrect: true, feedbackId: 'Sahih! Mudhari’ shahih akhir manshub dengan fathah zhahirah.' },
          { label: 'يَكْتُبْ (Sukun)', isCorrect: false, feedbackId: 'Sukun hanya jika didahului amil jazm.' },
          { label: 'يَكْتُبُ (Dhammah)', isCorrect: false, feedbackId: 'Dhammah jika bebas dari amil nashab & jazm.' },
        ],
      },
    ],
    irabSummaryAr: 'يَكْتُبَ: فِعْلٌ مُضَارِعٌ مَنْصُوبٌ بِـ(لَنْ) وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ.',
    irabSummaryId: 'Fi’il mudhari’ manshub oleh لَنْ dengan tanda fathah zhahirah.',
  },
  {
    id: 'mw-5',
    level: 2,
    titleId: 'Jamak Mu’annats Salim sebagai Maf’ul Bih',
    sourceBook: 'Qathr an-Nada',
    beforeGundul: 'خلق الله',
    targetGundul: 'السماوات',
    afterGundul: 'والأرض',
    targetVocalized: 'السَّمَاوَاتِ',
    fullVocalized: 'خَلَقَ اللَّهُ السَّمَاوَاتِ وَالْأَرْضَ',
    translationId: 'Allah menciptakan langit-langit dan bumi.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata السماوات?',
        options: [
          { label: 'Isim', isCorrect: true, feedbackId: 'Benar! Diawali ال.' },
          { label: 'Fi’il', isCorrect: false, feedbackId: 'Bukan kata kerja.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Kategori jamaknya?',
        options: [
          { label: 'Jamak Mu’annats Salim (ات)', isCorrect: true, feedbackId: 'Tepat! Diakhiri alif & ta tambahan.' },
          { label: 'Jamak Taksir', isCorrect: false, feedbackId: 'Pola beraturan dengan tambahan ات termasuk jamak mu’annats salim.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Bukan isim mabni.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Kedudukan dalam kalimat?',
        options: [
          { label: 'Maf’ul Bih → Manshub', isCorrect: true, feedbackId: 'Benar! Objek penciptaan Allah.' },
          { label: 'Majrur', isCorrect: false, feedbackId: 'Tidak ada huruf jar sebelumnya! Hati-hati jebakan kasrah.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Harakat akhir yang benar?',
        options: [
          { label: 'السَّمَاوَاتِ (Kasrah niyabah)', isCorrect: true, feedbackId: 'Mantap! Jamak mu’annats salim nashab dengan KASRAH, bukan fathah!' },
          { label: 'السَّمَاوَاتَ (Fathah)', isCorrect: false, feedbackId: 'Salah! Jamak mu’annats salim tidak pernah berharakat fathah.' },
        ],
      },
    ],
    irabSummaryAr: 'السَّمَاوَاتِ: مَفْعُولٌ بِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْكَسْرَةُ نِيَابَةً عَنِ الْفَتْحَةِ.',
    irabSummaryId: 'Maf’ul bih manshub dengan tanda kasrah sebagai pengganti fathah.',
  },
  {
    id: 'mw-6',
    level: 2,
    titleId: 'Khabar إِنَّ dengan Jamak Mudzakkar',
    sourceBook: 'Audah al-Masalik',
    beforeGundul: 'إن المؤمنين',
    targetGundul: 'صادقـ...',
    afterGundul: '',
    targetVocalized: 'صَادِقُونَ',
    fullVocalized: 'إِنَّ الْمُؤْمِنِينَ صَادِقُونَ',
    translationId: 'Sesungguhnya orang-orang beriman itu jujur.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata صادقون?',
        options: [
          { label: 'Isim (Isim Fa’il)', isCorrect: true, feedbackId: 'Benar! Mengikuti pola فَاعِل yang dijamakkan.' },
          { label: 'Fi’il', isCorrect: false, feedbackId: 'Tidak ada huruf mudhara’ah.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Bentuk jamaknya?',
        options: [
          { label: 'Jamak Mudzakkar Salim', isCorrect: true, feedbackId: 'Benar! Berakhiran ونَ / ينَ.' },
          { label: 'Isim Mutsanna', isCorrect: false, feedbackId: 'Mutsanna berakhiran انِ / يْنِ.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab (dengan huruf)', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Apa amal إِنَّ pada Khabarnya?',
        options: [
          { label: 'Merafa’kan Khabar إِنَّ', isCorrect: true, feedbackId: 'Benar! إِنَّ menashabkan Isim dan merafa’kan Khabar.' },
          { label: 'Menashabkan Khabar إِنَّ', isCorrect: false, feedbackId: 'Itu amal كَانَ, bukan إِنَّ!' },
        ],
      },
      {
        promptId: 'Langkah 5 — Bentuk akhir yang sahih?',
        options: [
          { label: 'صَادِقُونَ (dengan Waw)', isCorrect: true, feedbackId: 'Mumtaz! Tanda rafa’ jamak mudzakkar salim adalah Waw.' },
          { label: 'صَادِقِينَ (dengan Ya)', isCorrect: false, feedbackId: 'Ya digunakan untuk nashab dan jar.' },
        ],
      },
    ],
    irabSummaryAr: 'صَادِقُونَ: خَبَرُ إِنَّ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الْوَاوُ لِأَنَّهُ جَمْعُ مُذَكَّرٍ سَالِمٌ.',
    irabSummaryId: 'Khabar Inna marfu’ dengan tanda Waw.',
  },
  {
    id: 'mw-7',
    level: 2,
    titleId: 'Mamnu’ min ash-Sharf Setelah Huruf Jar',
    sourceBook: 'Audah al-Masalik',
    beforeGundul: 'صليت في',
    targetGundul: 'مساجد',
    afterGundul: 'كثيرة',
    targetVocalized: 'مَسَاجِدَ',
    fullVocalized: 'صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ',
    translationId: 'Aku shalat di banyak masjid.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata مساجد?',
        options: [
          { label: 'Isim', isCorrect: true, feedbackId: 'Benar! Isim jamak taksir.' },
          { label: 'Fi’il', isCorrect: false, feedbackId: 'Bukan kata kerja.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Apa ciri wazan مَسَاجِد?',
        options: [
          { label: 'Shighat Muntahal Jumu’ (Mamnu’ min ash-Sharf)', isCorrect: true, feedbackId: 'Tepat! Pola مَفَاعِل tidak menerima tanwin & kasrah.' },
          { label: 'Isim Mufrad biasa', isCorrect: false, feedbackId: 'Ini bentuk jamak dari مَسْجِد.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Apakah ia diberi ال atau diidhafahkan?',
        options: [
          { label: 'Tidak keduanya', isCorrect: true, feedbackId: 'Benar! Maka hukum mamnu’ min ash-sharf berlaku penuh.' },
          { label: 'Ya, diberi ال', isCorrect: false, feedbackId: 'Tidak ada ال pada kata ini.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Kedudukan setelah فِي?',
        options: [
          { label: 'Isim Majrur', isCorrect: true, feedbackId: 'Benar! Didahului huruf jar فِي.' },
          { label: 'Maf’ul Bih', isCorrect: false, feedbackId: 'Ada huruf jar فِي sebelumnya.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Harakat akhir yang benar?',
        options: [
          { label: 'مَسَاجِدَ (Fathah tanpa tanwin)', isCorrect: true, feedbackId: 'Cerdas! Mamnu’ min ash-sharf majrur dengan fathah!' },
          { label: 'مَسَاجِدٍ (Kasratain)', isCorrect: false, feedbackId: 'Salah — ini melanggar dua hukum sekaligus (tanwin & kasrah).' },
        ],
      },
    ],
    irabSummaryAr: 'مَسَاجِدَ: اسْمٌ مَجْرُورٌ بِـ(فِي) وَعَلَامَةُ جَرِّهِ الْفَتْحَةُ نِيَابَةً عَنِ الْكَسْرَةِ.',
    irabSummaryId: 'Majrur oleh فِي dengan tanda fathah tanpa tanwin karena Mamnu’ min ash-Sharf.',
  },
  {
    id: 'mw-8',
    level: 2,
    titleId: 'Fi’il Mu’tal Akhir Setelah لَمْ',
    sourceBook: 'Qathr an-Nada',
    beforeGundul: 'لم',
    targetGundul: 'يدعـ...',
    afterGundul: 'إلى الشر',
    targetVocalized: 'يَدْعُ',
    fullVocalized: 'لَمْ يَدْعُ إِلَى الشَّرِّ',
    translationId: 'Ia tidak pernah menyeru kepada keburukan.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata يدعو?',
        options: [
          { label: 'Fi’il Mudhari’', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Isim', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Kondisi huruf akhirnya?',
        options: [
          { label: 'Mu’tal Akhir (berakhir Waw)', isCorrect: true, feedbackId: 'Benar! Asalnya يَدْعُو.' },
          { label: 'Shahih Akhir', isCorrect: false, feedbackId: 'Waw adalah huruf ‘illat.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Pengaruh لَمْ?',
        options: [
          { label: 'Menjazmkan', isCorrect: true, feedbackId: 'Benar! لَمْ adalah huruf jazm.' },
          { label: 'Menashabkan', isCorrect: false, feedbackId: 'Yang menashabkan adalah لَنْ.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Bentuk akhir yang benar?',
        options: [
          { label: 'يَدْعُ (buang huruf Waw)', isCorrect: true, feedbackId: 'Tepat! Tanda jazm mu’tal akhir adalah hadzfu harfil ‘illah.' },
          { label: 'يَدْعُوْ (Waw tetap)', isCorrect: false, feedbackId: 'Waw wajib dibuang ketika majzum.' },
        ],
      },
    ],
    irabSummaryAr: 'يَدْعُ: فِعْلٌ مُضَارِعٌ مَجْزُومٌ بِـ(لَمْ) وَعَلَامَةُ جَزْمِهِ حَذْفُ حَرْفِ الْعِلَّةِ.',
    irabSummaryId: 'Fi’il mudhari’ majzum oleh لَمْ dengan tanda membuang huruf ‘illat (Waw).',
  },
  {
    id: 'mw-9',
    level: 3,
    titleId: 'Maf’ul li-Ajlih dalam Kalimat',
    sourceBook: 'Syarah Ibnu ‘Aqil',
    beforeGundul: 'وقفت',
    targetGundul: 'احترامـ...',
    afterGundul: 'للمعلم',
    targetVocalized: 'احْتِرَامًا',
    fullVocalized: 'وَقَفْتُ احْتِرَامًا لِلْمُعَلِّمِ',
    translationId: 'Aku berdiri karena menghormati guru.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata احترام?',
        options: [
          { label: 'Isim Mashdar Qalbi', isCorrect: true, feedbackId: 'Benar! Perbuatan hati yang menjelaskan sebab.' },
          { label: 'Fi’il Amr', isCorrect: false, feedbackId: 'Bukan kata perintah.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Apakah ia menjawab pertanyaan “Mengapa?”',
        options: [
          { label: 'Ya (menjelaskan alasan berdiri)', isCorrect: true, feedbackId: 'Benar! Inilah syarat utama Maf’ul li-Ajlih.' },
          { label: 'Tidak (menjelaskan cara)', isCorrect: false, feedbackId: 'Jika menjelaskan cara/keadaan, itu Hal.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Kedudukan Maf’ul li-Ajlih?',
        options: [
          { label: 'Manshub', isCorrect: true, feedbackId: 'Benar! Seluruh maf’ul berhukum manshub.' },
          { label: 'Marfu’', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Tanda akhirnya?',
        options: [
          { label: 'احْتِرَامًا (Fathatain)', isCorrect: true, feedbackId: 'Benar! Manshub dengan fathah zhahirah.' },
          { label: 'احْتِرَامٍ (Kasratain)', isCorrect: false, feedbackId: 'Kasrah hanya jika didahului huruf jar seperti لِلِاحْتِرَامِ.' },
        ],
      },
    ],
    irabSummaryAr: 'احْتِرَامًا: مَفْعُولٌ لِأَجْلِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ.',
    irabSummaryId: 'Maf’ul li-Ajlih manshub dengan tanda fathah zhahirah.',
  },
  {
    id: 'mw-10',
    level: 3,
    titleId: 'Tamyiz Setelah Bilangan 11–99',
    sourceBook: 'Audah al-Masalik',
    beforeGundul: 'رأيت أحد عشر',
    targetGundul: 'كوكبـ...',
    afterGundul: '',
    targetVocalized: 'كَوْكَبًا',
    fullVocalized: 'رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا',
    translationId: 'Aku melihat sebelas bintang (QS. Yusuf: 4).',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata كوكب?',
        options: [
          { label: 'Isim Nakirah', isCorrect: true, feedbackId: 'Benar! Penjelas jenis bilangan.' },
          { label: 'Fi’il', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Berada setelah bilangan rentang berapa?',
        options: [
          { label: '11–99 (Mufrad Manshub)', isCorrect: true, feedbackId: 'Tepat! Aturan ma’dud 11–99 selalu mufrad manshub.' },
          { label: '3–10 (Jamak Majrur)', isCorrect: false, feedbackId: 'أَحَدَ عَشَرَ artinya 11.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Benar! Tamyiznya mu’rab meski أَحَدَ عَشَرَ mabni fathah.' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Yang mabni adalah أَحَدَ عَشَرَ, bukan كَوْكَبًا.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Kedudukan dalam kalimat?',
        options: [
          { label: 'Tamyiz ‘Adad → Manshub', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mudhaf Ilaih → Majrur', isCorrect: false, feedbackId: 'Mudhaf ilaih hanya pada 3–10 & 100/1000.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Bentuk akhir yang benar?',
        options: [
          { label: 'كَوْكَبًا (Mufrad Manshub)', isCorrect: true, feedbackId: 'Mumtaz! Sesuai kaidah dan ayat QS. Yusuf: 4.' },
          { label: 'كَوَاكِبَ (Jamak)', isCorrect: false, feedbackId: 'Salah, 11–99 wajib mufrad.' },
        ],
      },
    ],
    irabSummaryAr: 'كَوْكَبًا: تَمْيِيزٌ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ.',
    irabSummaryId: 'Tamyiz ‘adad (ma’dud 11–99) selalu mufrad manshub.',
  },
  {
    id: 'mw-11',
    level: 3,
    titleId: 'Af’alul Khamsah Setelah أَنْ',
    sourceBook: 'Syarah Ibnu ‘Aqil',
    beforeGundul: 'أريد أن',
    targetGundul: 'تتعلمـ...',
    afterGundul: 'النحو',
    targetVocalized: 'تَتَعَلَّمُوا',
    fullVocalized: 'أُرِيدُ أَنْ تَتَعَلَّمُوا النَّحْوَ',
    translationId: 'Aku ingin kalian mempelajari ilmu Nahwu.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata تتعلموا?',
        options: [
          { label: 'Fi’il Mudhari’', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Isim', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Termasuk pola fi’il apa?',
        options: [
          { label: 'Af’alul Khamsah (bersambung Waw Jama’ah)', isCorrect: true, feedbackId: 'Benar! Asalnya تَتَعَلَّمُونَ.' },
          { label: 'Fi’il Shahih Akhir tunggal', isCorrect: false, feedbackId: 'Pelakunya kalian (jamak).' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab (dengan tetap/buang nun)', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Amal huruf أَنْ?',
        options: [
          { label: 'Menashabkan', isCorrect: true, feedbackId: 'Tepat! أَنْ adalah mashdariyyah nashibah.' },
          { label: 'Merafa’kan', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Bentuk akhir yang benar?',
        options: [
          { label: 'تَتَعَلَّمُوا (buang Nun)', isCorrect: true, feedbackId: 'Sempurna! Tanda nashab af’alul khamsah adalah hadzfun nun.' },
          { label: 'تَتَعَلَّمُونَ (Nun tetap)', isCorrect: false, feedbackId: 'Tsubutun nun hanya saat rafa’.' },
        ],
      },
    ],
    irabSummaryAr: 'تَتَعَلَّمُوا: فِعْلٌ مُضَارِعٌ مَنْصُوبٌ بِـ(أَنْ) وَعَلَامَةُ نَصْبِهِ حَذْفُ النُّونِ.',
    irabSummaryId: 'Manshub oleh أَنْ dengan tanda membuang huruf Nun karena Af’alul Khamsah.',
  },
  {
    id: 'mw-12',
    level: 3,
    titleId: 'Mustatsna setelah إِلَّا (Kalam Tam Mujab)',
    sourceBook: 'Audah al-Masalik',
    beforeGundul: 'حضر الطلاب إلا',
    targetGundul: 'زيد...',
    afterGundul: '',
    targetVocalized: 'زَيْدًا',
    fullVocalized: 'حَضَرَ الطُّلَّابُ إِلَّا زَيْدًا',
    translationId: 'Para siswa hadir kecuali Zaid.',
    steps: [
      {
        promptId: 'Langkah 1 — Jenis kata زيد?',
        options: [
          { label: 'Isim ‘Alam', isCorrect: true, feedbackId: 'Benar! Nama orang.' },
          { label: 'Harf', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 2 — Jenis Kalam Istitsna-nya?',
        options: [
          { label: 'Tam Mujab (sempurna & positif)', isCorrect: true, feedbackId: 'Benar! Mustatsna minhu (الطُّلَّابُ) disebut & tanpa nafi.' },
          { label: 'Mufarragh (kosong)', isCorrect: false, feedbackId: 'Mufarragh harus negatif & tanpa mustatsna minhu.' },
        ],
      },
      {
        promptId: 'Langkah 3 — Mu’rab atau Mabni?',
        options: [
          { label: 'Mu’rab', isCorrect: true, feedbackId: 'Benar!' },
          { label: 'Mabni', isCorrect: false, feedbackId: 'Salah.' },
        ],
      },
      {
        promptId: 'Langkah 4 — Hukum Mustatsna pada Tam Mujab?',
        options: [
          { label: 'Wajib Nashab', isCorrect: true, feedbackId: 'Benar! Tidak boleh jadi badal di kalam positif.' },
          { label: 'Boleh Rafa’ sebagai Badal', isCorrect: false, feedbackId: 'Badal hanya boleh di Kalam Tam Manfi.' },
        ],
      },
      {
        promptId: 'Langkah 5 — Harakat akhir yang benar?',
        options: [
          { label: 'زَيْدًا (Fathatain)', isCorrect: true, feedbackId: 'Benar! Wajib nashab dengan fathah zhahirah.' },
          { label: 'زَيْدٌ (Dhammatain)', isCorrect: false, feedbackId: 'Salah pada kalam tam mujab.' },
        ],
      },
    ],
    irabSummaryAr: 'زَيْدًا: مُسْتَثْنًى مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ.',
    irabSummaryId: 'Mustatsna wajib nashab karena Kalam Tam Mujab (sempurna & tanpa penafian).',
  },
];
