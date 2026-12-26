import type { LevelId } from '../types/nahwu';

export interface StoryWord {
  ar: string;
  gundul: string;
  pegon?: string;
  roleId: string;
  irabNote: string;
}

export interface StoryParagraph {
  id: string;
  translationId: string;
  words: StoryWord[];
}

export interface StoryQuestion {
  promptId: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface GradedStory {
  id: string;
  level: LevelId;
  titleId: string;
  titleAr: string;
  sourceStyle: string;
  grammarFocus: string;
  paragraphs: StoryParagraph[];
  quiz: StoryQuestion[];
}

export const GRADED_STORIES: GradedStory[] = [
  {
    id: 'story-l1-ibrahim',
    level: 1,
    titleId: 'Ibrahim & Bintang-Bintang',
    titleAr: 'إِبْرَاهِيمُ وَالْكَوَاكِبُ',
    sourceStyle: 'Adaptasi gaya Qishash an-Nabiyyin',
    grammarFocus: 'Jumlah Fi’liyyah, Mubtada’-Khabar, Huruf Jar',
    paragraphs: [
      {
        id: 'p1',
        translationId: 'Pada suatu malam, Ibrahim melihat sebuah bintang di langit.',
        words: [
          { ar: 'رَأَى', gundul: 'رأى', pegon: 'wus ningali', roleId: 'Fi’il Madhi', irabNote: 'Mabni di atas fathah muqaddarah (mu’tal alif).' },
          { ar: 'إِبْرَاهِيمُ', gundul: 'إبراهيم', pegon: 'sopo Ibrahim', roleId: 'Fa’il (Marfu’)', irabNote: 'Dhammah zhahirah tanpa tanwin karena Mamnu’ min ash-Sharf (‘alam ‘ajami).' },
          { ar: 'كَوْكَبًا', gundul: 'كوكبا', pegon: 'ing lintang', roleId: 'Maf’ul Bih (Manshub)', irabNote: 'Fathah zhahirah karena Isim Mufrad.' },
          { ar: 'فِي', gundul: 'في', pegon: 'ing dalem', roleId: 'Huruf Jar', irabNote: 'Mabni sukun, menjarkan isim setelahnya.' },
          { ar: 'السَّمَاءِ', gundul: 'السماء', pegon: 'langit', roleId: 'Isim Majrur', irabNote: 'Majrur oleh فِي dengan tanda kasrah.' },
        ],
      },
      {
        id: 'p2',
        translationId: 'Maka ia berkata: “Ini Tuhanku!” Namun ketika bintang itu terbenam, ia berkata: “Aku tidak menyukai yang terbenam.”',
        words: [
          { ar: 'فَقَالَ:', gundul: 'فقال:', pegon: 'nuli dawuh', roleId: 'Fa’ + Fi’il Madhi', irabNote: 'Mabni fathah; fa’ilnya dhamir mustatir هُوَ.' },
          { ar: 'هٰذَا', gundul: 'هذا', pegon: 'utawi iki', roleId: 'Mubtada’ (Mabni)', irabNote: 'Isim isyarah mabni sukun fi mahalli raf’in.' },
          { ar: 'رَبِّي', gundul: 'ربي', pegon: 'iku Pengeranku', roleId: 'Khabar (Marfu’)', irabNote: 'Dhammah muqaddarah karena idhafah ke ya mutakallim.' },
          { ar: 'فَلَمَّا', gundul: 'فلما', pegon: 'nalika', roleId: 'Zharf / Syarat', irabNote: 'Bermakna “ketika” masuk pada fi’il madhi.' },
          { ar: 'غَرَبَ', gundul: 'غرب', pegon: 'surup', roleId: 'Fi’il Madhi', irabNote: 'Mabni fathah; fa’ilnya dhamir mustatir (bintang).' },
          { ar: 'الْكَوْكَبُ', gundul: 'الكوكب', pegon: 'sopo lintang', roleId: 'Fa’il (Marfu’)', irabNote: 'Dhammah zhahirah.' },
          { ar: 'قَالَ:', gundul: 'قال:', pegon: 'dawuh', roleId: 'Fi’il Madhi', irabNote: 'Jawab لَمَّا.' },
          { ar: 'لَا أُحِبُّ', gundul: 'لا أحب', pegon: 'ora seneng ingsun', roleId: 'Nafi + Mudhari’', irabNote: 'لَا nafiyah tidak beramal; أُحِبُّ marfu’ dhammah.' },
          { ar: 'الْآفِلِينَ', gundul: 'الآفلين', pegon: 'ing kang surup', roleId: 'Maf’ul Bih (Manshub)', irabNote: 'Manshub dengan Ya karena Jamak Mudzakkar Salim.' },
        ],
      },
      {
        id: 'p3',
        translationId: 'Allah tidak pernah terbenam, dan Dia Maha Hidup lagi Maha Kekal.',
        words: [
          { ar: 'اللَّهُ', gundul: 'الله', pegon: 'utawi Allah', roleId: 'Mubtada’ (Marfu’)', irabNote: 'Lafzhul jalalah marfu’ dengan dhammah.' },
          { ar: 'لَا يَغِيبُ', gundul: 'لا يغيب', pegon: 'ora ilang', roleId: 'Jumlah Khabar', irabNote: 'Jumlah fi’liyyah fi mahalli raf’in sebagai khabar.' },
          { ar: 'وَهُوَ', gundul: 'وهو', pegon: 'lan utawi Dheweke', roleId: 'Mubtada’ (Mabni)', irabNote: 'Dhamir munfashil mabni fathah.' },
          { ar: 'حَيٌّ', gundul: 'حي', pegon: 'iku dzat kang urip', roleId: 'Khabar 1 (Marfu’)', irabNote: 'Dhammah zhahirah.' },
          { ar: 'بَاقٍ', gundul: 'باق', pegon: 'kang langgeng', roleId: 'Khabar 2 (Marfu’)', irabNote: 'Isim manqush, rafa’ dhammah muqaddarah di atas ya yang dibuang.' },
        ],
      },
    ],
    quiz: [
      {
        promptId: 'Mengapa kata إِبْرَاهِيمُ tidak bertanwin?',
        options: ['Karena Mamnu’ min ash-Sharf (‘alam ‘ajami)', 'Karena Mudhaf', 'Karena Manshub'],
        correctIndex: 0,
        explanationId: 'Nama nabi non-Arab (‘ajami) lebih dari 3 huruf termasuk Mamnu’ min ash-Sharf.',
      },
      {
        promptId: 'Apa tanda Nashab pada kata الْآفِلِينَ?',
        options: ['Fathah', 'Ya (ي)', 'Kasrah'],
        correctIndex: 1,
        explanationId: 'الْآفِلِينَ adalah Jamak Mudzakkar Salim sehingga nashab dengan huruf Ya.',
      },
      {
        promptId: 'Apa kedudukan kalimat لَا يَغِيبُ setelah اللَّهُ?',
        options: ['Fa’il', 'Khabar Jumlah Fi’liyyah', 'Hal'],
        correctIndex: 1,
        explanationId: 'اللَّهُ adalah mubtada’, dan kalimat fi’il sesudahnya menempati kedudukan khabar.',
      },
    ],
  },
  {
    id: 'story-l2-kalilah',
    level: 2,
    titleId: 'Singa & Kelinci Cerdik',
    titleAr: 'الْأَسَدُ وَالْأَرْنَبُ الذَّكِيُّ',
    sourceStyle: 'Adaptasi gaya Kalilah wa Dimnah',
    grammarFocus: 'Nawasikh (كَانَ / إِنَّ), Hal, Maf’ul Mutlaq',
    paragraphs: [
      {
        id: 'k1',
        translationId: 'Dahulu ada seekor singa yang kuat tinggal di hutan yang luas.',
        words: [
          { ar: 'كَانَ', gundul: 'كان', pegon: 'ono opo', roleId: 'Fi’il Nasikh', irabNote: 'Merafa’kan isim dan menashabkan khabar.' },
          { ar: 'أَسَدٌ', gundul: 'أسد', pegon: 'singo siji', roleId: 'Isim Kana (Marfu’)', irabNote: 'Dhammah zhahirah; nakirah yang disifati.' },
          { ar: 'قَوِيٌّ', gundul: 'قوي', pegon: 'kang kuat', roleId: 'Na’at (Marfu’)', irabNote: 'Mengikuti man’utnya (أَسَدٌ) dalam rafa’.' },
          { ar: 'يَسْكُنُ', gundul: 'يسكن', pegon: 'manggon', roleId: 'Khabar Kana (Fi’liyyah)', irabNote: 'Fi’il mudhari’ marfu’; jumlahnya fi mahalli nashbin khabar kana.' },
          { ar: 'غَابَةً', gundul: 'غابة', pegon: 'ing alas', roleId: 'Maf’ul Bih (Manshub)', irabNote: 'Fathah zhahirah.' },
          { ar: 'وَاسِعَةً', gundul: 'واسعة', pegon: 'kang jembar', roleId: 'Na’at (Manshub)', irabNote: 'Mengikuti غَابَةً.' },
        ],
      },
      {
        id: 'k2',
        translationId: 'Maka datanglah kelinci itu dengan tenang sambil berkata: “Sesungguhnya akal lebih kuat daripada kekuatan.”',
        words: [
          { ar: 'فَجَاءَ', gundul: 'فجاء', pegon: 'nuli teko', roleId: 'Fi’il Madhi', irabNote: 'Mabni fathah.' },
          { ar: 'الْأَرْنَبُ', gundul: 'الأرنب', pegon: 'sopo terwelu', roleId: 'Fa’il (Marfu’)', irabNote: 'Dhammah zhahirah.' },
          { ar: 'هَادِئًا', gundul: 'هادئا', pegon: 'hale anteng', roleId: 'Hal (Manshub)', irabNote: 'Menjelaskan keadaan kelinci saat datang.' },
          { ar: 'وَقَالَ:', gundul: 'وقال:', pegon: 'lan ngucap', roleId: 'Fi’il Madhi', irabNote: 'Ma’thuf pada جَاءَ.' },
          { ar: 'إِنَّ', gundul: 'إن', pegon: 'satemene', roleId: 'Harf Nasikh', irabNote: 'Menashabkan isim, merafa’kan khabar.' },
          { ar: 'الْعَقْلَ', gundul: 'العقل', pegon: 'akal', roleId: 'Isim Inna (Manshub)', irabNote: 'Fathah zhahirah.' },
          { ar: 'أَقْوَى', gundul: 'أقوى', pegon: 'iku luwih kuat', roleId: 'Khabar Inna (Marfu’)', irabNote: 'Isim tafdhil maqshur; dhammah muqaddarah.' },
          { ar: 'مِنَ الْقُوَّةِ', gundul: 'من القوة', pegon: 'saking kekuatan', roleId: 'Jar + Majrur', irabNote: 'Muta’alliq pada أَقْوَى.' },
        ],
      },
      {
        id: 'k3',
        translationId: 'Maka singa itu pun tertawa keras karena mengagumi kecerdasan kelinci tersebut.',
        words: [
          { ar: 'فَضَحِكَ', gundul: 'فضحك', pegon: 'nuli ngguyu', roleId: 'Fi’il Madhi', irabNote: 'Mabni fathah.' },
          { ar: 'الْأَسَدُ', gundul: 'الأسد', pegon: 'sopo singo', roleId: 'Fa’il (Marfu’)', irabNote: 'Dhammah zhahirah.' },
          { ar: 'ضَحِكًا', gundul: 'ضحكا', pegon: 'klawan guyu', roleId: 'Maf’ul Mutlaq', irabNote: 'Mashdar dari fi’il yang sama, manshub.' },
          { ar: 'شَدِيدًا', gundul: 'شديدا', pegon: 'kang banget', roleId: 'Na’at (Manshub)', irabNote: 'Mengikuti ضَحِكًا.' },
          { ar: 'تَعَجُّبًا', gundul: 'تعجبا', pegon: 'kerono gumun', roleId: 'Maf’ul li-Ajlih', irabNote: 'Menjelaskan sebab tertawa.' },
          { ar: 'مِنْ ذَكَائِهِ', gundul: 'من ذكائه', pegon: 'saking pintre', roleId: 'Jar + Majrur + Mudhaf Ilaih', irabNote: 'Hamzah ditulis di atas ya karena kasrah.' },
        ],
      },
    ],
    quiz: [
      {
        promptId: 'Kedudukan kata هَادِئًا dalam فَجَاءَ الْأَرْنَبُ هَادِئًا adalah?',
        options: ['Na’at', 'Hal (Manshub)', 'Tamyiz'],
        correctIndex: 1,
        explanationId: 'هَادِئًا berupa isim nakirah manshub yang menjelaskan keadaan kelinci (shahibul hal) saat datang.',
      },
      {
        promptId: 'Apa fungsi kata ضَحِكًا setelah fi’il ضَحِكَ?',
        options: ['Maf’ul Bih', 'Maf’ul Mutlaq', 'Khabar'],
        correctIndex: 1,
        explanationId: 'Mashdar dari akar yang sama dengan fi’ilnya berfungsi sebagai Maf’ul Mutlaq.',
      },
      {
        promptId: 'Mengapa أَقْوَى dalam إِنَّ الْعَقْلَ أَقْوَى tidak tampak dhammahnya?',
        options: ['Karena Mabni', 'Karena Isim Maqshur (dhammah muqaddarah)', 'Karena Majrur'],
        correctIndex: 1,
        explanationId: 'Huruf alif lazimah di akhir isim maqshur tidak mampu menerima harakat (ta’adzdzur).',
      },
    ],
  },
  {
    id: 'story-l3-zunburiyyah',
    level: 3,
    titleId: 'Sibawayh vs Al-Kisa’i: Masalah Zunburiyyah',
    titleAr: 'الْمَسْأَلَةُ الزُّنْبُورِيَّةُ',
    sourceStyle: 'Adaptasi riwayat Tarikh al-‘Ulama & Al-Inshaf',
    grammarFocus: 'Khabar Dhamir Munfashil vs Muttashil, Syarat & Khilaf',
    paragraphs: [
      {
        id: 'z1',
        translationId: 'Al-Kisa’i bertanya kepada Sibawayh: “Aku mengira sengatan lebah lebih keras dari kalajengking, maka ternyata ia adalah dia!”',
        words: [
          { ar: 'سَأَلَ', gundul: 'سأل', pegon: 'wus takon', roleId: 'Fi’il Madhi', irabNote: 'Mahmuz ‘ain, mabni fathah.' },
          { ar: 'الْكِسَائِيُّ', gundul: 'الكسائي', pegon: 'sopo Kisa’i', roleId: 'Fa’il (Marfu’)', irabNote: 'Imam Kufah, marfu’ dhammah.' },
          { ar: 'سِيبَوَيْهِ:', gundul: 'سيبويه:', pegon: 'ing Sibawayh', roleId: 'Maf’ul Bih (Mabni)', irabNote: 'Isim ‘alam majzuj mabni kasrah fi mahalli nashbin.' },
          { ar: 'فَإِذَا', gundul: 'فإذا', pegon: 'mongko dadakan', roleId: 'Idza Faja’iyyah', irabNote: 'Menunjukkan kejutan; masuk pada jumlah ismiyyah.' },
          { ar: 'هُوَ', gundul: 'هو', pegon: 'utawi dheweke', roleId: 'Mubtada’ (Mabni)', irabNote: 'Dhamir rafa’ munfashil.' },
          { ar: 'هِيَ', gundul: 'هي', pegon: 'iku dheweke', roleId: 'Khabar (Mabni)', irabNote: 'Pendapat Sibawayh & Bashrah: wajib rafa’!' },
        ],
      },
      {
        id: 'z2',
        translationId: 'Sibawayh berkata: “Yang benar adalah فَإِذَا هُوَ هِيَ, dan tidak boleh menashabkannya menjadi إِيَّاهَا!”',
        words: [
          { ar: 'قَالَ', gundul: 'قال', pegon: 'dawuh', roleId: 'Fi’il Madhi', irabNote: 'Mabni fathah.' },
          { ar: 'سِيبَوَيْهِ:', gundul: 'سيبويه:', pegon: 'sopo Sibawayh', roleId: 'Fa’il (Mabni Kasrah)', irabNote: 'Fi mahalli raf’in.' },
          { ar: 'الصَّوَابُ', gundul: 'الصواب', pegon: 'utawi kang bener', roleId: 'Mubtada’ (Marfu’)', irabNote: 'Dhammah zhahirah.' },
          { ar: 'الرَّفْعُ', gundul: 'الرفع', pegon: 'iku rafa’', roleId: 'Khabar (Marfu’)', irabNote: 'Dhammah zhahirah.' },
          { ar: 'وَلَا يَجُوزُ', gundul: 'ولا يجوز', pegon: 'lan ora wenang', roleId: 'Nafi + Mudhari’', irabNote: 'Marfu’ dhammah.' },
          { ar: 'النَّصْبُ', gundul: 'النصب', pegon: 'opo nashab', roleId: 'Fa’il (Marfu’)', irabNote: 'Dhammah zhahirah.' },
        ],
      },
      {
        id: 'z3',
        translationId: 'Inilah perdebatan paling terkenal di antara mazhab Bashrah dan Kufah dalam sejarah ilmu Nahwu.',
        words: [
          { ar: 'هٰذِهِ', gundul: 'هذه', pegon: 'utawi iki', roleId: 'Mubtada’ (Mabni)', irabNote: 'Isim isyarah mabni kasrah fi mahalli raf’in.' },
          { ar: 'أَشْهَرُ', gundul: 'أشهر', pegon: 'iku paling masyhur', roleId: 'Khabar (Marfu’)', irabNote: 'Mamnu’ min ash-sharf (wazan أَفْعَل) tanpa tanwin.' },
          { ar: 'مُنَاظَرَةٍ', gundul: 'مناظرة', pegon: 'perdebatan', roleId: 'Mudhaf Ilaih (Majrur)', irabNote: 'Kasratain.' },
          { ar: 'بَيْنَ', gundul: 'بين', pegon: 'ing dalem antarane', roleId: 'Zharf Makan', irabNote: 'Manshub fathah.' },
          { ar: 'الْبَصْرِيِّينَ', gundul: 'البصريين', pegon: 'ulama Bashrah', roleId: 'Mudhaf Ilaih (Majrur)', irabNote: 'Majrur dengan Ya (Jamak Mudzakkar Salim).' },
          { ar: 'وَالْكُوفِيِّينَ', gundul: 'والكوفيين', pegon: 'lan ulama Kufah', roleId: 'Ma’thuf (Majrur)', irabNote: 'Majrur dengan Ya.' },
        ],
      },
    ],
    quiz: [
      {
        promptId: 'Apa hukum I’rab nama سِيبَوَيْهِ?',
        options: ['Mu’rab bertanwin', 'Mabni kasrah (fi mahalli raf’in/nashbin)', 'Mamnu’ min ash-sharf'],
        correctIndex: 1,
        explanationId: 'Nama berakhiran وَيْهِ menurut ulama Bashrah hukumnya mabni kasrah selamanya.',
      },
      {
        promptId: 'Dalam Masalah Zunburiyyah, pendapat Imam Sibawayh adalah?',
        options: ['فَإِذَا هُوَ هِيَ (Rafa’)', 'فَإِذَا هُوَ إِيَّاهَا (Nashab)', 'Keduanya salah'],
        correctIndex: 0,
        explanationId: 'Sibawayh menilai setelah Idza Faja’iyyah adalah Jumlah Ismiyyah sehingga khabarnya wajib rafa’.',
      },
      {
        promptId: 'Mengapa أَشْهَرُ tidak bertanwin?',
        options: ['Karena Mudhaf & Mamnu’ min ash-sharf', 'Karena Fa’il', 'Karena Majrur'],
        correctIndex: 0,
        explanationId: 'Selain wazan أَفْعَل (mamnu’ min ash-sharf), kata tersebut juga menjadi mudhaf.',
      },
    ],
  },
];
