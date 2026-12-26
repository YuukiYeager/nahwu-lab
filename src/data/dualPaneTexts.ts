export interface DualPaneSection {
  id: string;
  label: string;
  matanAr: string;
  translationId: string;
  syarahTitleId: string;
  syarahBodyId: string;
  irabBreakdown: { word: string; role: string }[];
  khilafNoteId?: string;
}

export interface DualPaneBook {
  id: string;
  matanTitle: string;
  syarahTitle: string;
  author: string;
  shamelaUrl: string;
  sections: DualPaneSection[];
}

export const DUAL_PANE_BOOKS: DualPaneBook[] = [
  {
    id: 'ajurrumiyyah-tuhfah',
    matanTitle: 'Matan Al-Ajurrumiyyah',
    syarahTitle: 'At-Tuhfah as-Saniyyah',
    author: 'Ibnu Ajurrum & Muhyiddin ‘Abdul Hamid',
    shamelaUrl: 'https://shamela.ws/book/11842/1',
    sections: [
      {
        id: 'aj-1',
        label: 'Fasal 1: Kalam',
        matanAr: 'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ.',
        translationId: 'Kalam adalah lafaz yang tersusun, memberi faedah sempurna, dan sesuai kaidah bahasa Arab.',
        syarahTitleId: 'Empat Syarat Sah Kalam',
        syarahBodyId: 'Syaikh Muhyiddin menjelaskan bahwa kalimat dalam Nahwu baru disebut Kalam bila memenuhi 4 syarat: (1) Lafaz (suara mengandung huruf hijaiyah), (2) Murakkab (minimal 2 kata tersusun), (3) Mufid (membuat pendengar puas/tidak menunggu kelanjutan), dan (4) Bil-Wadh’ (disengaja sesuai kaidah Arab).',
        irabBreakdown: [
          { word: 'الْكَلَامُ', role: 'Mubtada’ marfu’ dhammah' },
          { word: 'هُوَ', role: 'Dhamir fashl / mubtada’ tsani' },
          { word: 'اللَّفْظُ', role: 'Khabar marfu’ dhammah' },
          { word: 'الْمُرَكَّبُ', role: 'Na’at marfu’ dhammah' },
        ],
        khilafNoteId: 'Sebagian ulama memasukkan syarat “al-qashd” (disengaja), sehingga ucapan orang mengigau tidak disebut kalam.',
      },
      {
        id: 'aj-2',
        label: 'Fasal 2: Pembagian Kata',
        matanAr: 'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.',
        translationId: 'Bagian-bagian kata ada tiga: Isim, Fi’il, dan Harf yang membawa makna.',
        syarahTitleId: 'Induksi (Istiqra’) Ulama Arab',
        syarahBodyId: 'Seluruh kosakata bahasa Arab setelah diteliti ulama hanya terbagi tiga: Isim (tidak terikat waktu), Fi’il (terikat salah satu dari tiga waktu: lampau, kini, akan datang), dan Harf Ma’ani (hanya tampak maknanya bila dirangkai dengan isim/fi’il).',
        irabBreakdown: [
          { word: 'أَقْسَامُهُ', role: 'Mubtada’ + mudhaf ilaih' },
          { word: 'ثَلَاثَةٌ', role: 'Khabar marfu’ dhammah' },
          { word: 'اسْمٌ', role: 'Badal ba’d min kull marfu’' },
          { word: 'لِمَعْنًى', role: 'Jar + majrur kasrah muqaddarah' },
        ],
      },
      {
        id: 'aj-3',
        label: 'Fasal 3: Definisi I’rab',
        matanAr: 'الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا أَوْ تَقْدِيرًا.',
        translationId: 'I’rab adalah berubahnya akhir kata karena perbedaan ‘āmil yang masuk padanya, baik secara lafaz maupun perkiraan (taqdir).',
        syarahTitleId: 'Inti Ilmu Nahwu: ‘Āmil & Akhir Kata',
        syarahBodyId: 'Ilmu Nahwu hanya mengurusi perubahan huruf terakhir (sedangkan perubahan tengah kata adalah wilayah Sharaf). Perubahan itu ada yang terlihat (lafzhan: زَيْدٌ/زَيْدًا/زَيْدٍ) dan ada yang diperkirakan (taqdiran: الْفَتَى / الْقَاضِي).',
        irabBreakdown: [
          { word: 'تَغْيِيرُ', role: 'Khabar & mudhaf' },
          { word: 'أَوَاخِرِ', role: 'Mudhaf ilaih majrur kasrah' },
          { word: 'الْعَوَامِلِ', role: 'Mudhaf ilaih (mamnu’ bersambung ال → kasrah)' },
          { word: 'لَفْظًا', role: 'Tamyiz / hal manshub' },
        ],
        khilafNoteId: 'Bashrah menilai I’rab adalah hal ma’nawi (perubahan itu sendiri), sedangkan Kufah menilainya lafzhi (tanda harakat/hurufnya).',
      },
    ],
  },
  {
    id: 'alfiyyah-audah',
    matanTitle: 'Alfiyyah Ibn Malik',
    syarahTitle: 'Audah al-Masalik (Ibnu Hisyam)',
    author: 'Ibnu Malik & Ibnu Hisyam al-Anshari',
    shamelaUrl: 'https://shamela.ws/book/11825/1',
    sections: [
      {
        id: 'al-1',
        label: 'Bait 8–9: Kalam & Kalim',
        matanAr: 'كَلَامُنَا لَفْظٌ مُفِيدٌ كَاسْتَقِمْ ۞ وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ الْكَلِمْ',
        translationId: 'Kalam kami (ahli Nahwu) adalah lafaz berfaedah seperti “Istaqim!”, sedangkan Kalim terbagi atas Isim, Fi’il, dan Harf.',
        syarahTitleId: 'Beda Kalam, Kalim, dan Qaul',
        syarahBodyId: 'Ibnu Hisyam membedakan dengan tajam: “اِسْتَقِمْ” (luruslah!) adalah Kalam karena terdiri dari fi’il + dhamir mustatir أَنْتَ (berfaedah sempurna), namun bukan Kalim (karena Kalim minimal 3 kata walau tidak sempurna faedahnya, mis. إِنْ قَامَ زَيْدٌ).',
        irabBreakdown: [
          { word: 'كَلَامُنَا', role: 'Mubtada’ marfu’ + mudhaf ilaih' },
          { word: 'لَفْظٌ', role: 'Khabar marfu’' },
          { word: 'مُفِيدٌ', role: 'Na’at marfu’' },
          { word: 'اسْتَقِمْ', role: 'Fi’il amr mabni sukun' },
        ],
      },
      {
        id: 'al-2',
        label: 'Bait 15: Mu’rab & Mabni',
        matanAr: 'وَالِاسْمُ مِنْهُ مُعْرَبٌ وَمَبْنِي ۞ لِشَبَهٍ مِنَ الْحُرُوفِ مُدْنِي',
        translationId: 'Di antara Isim ada yang Mu’rab dan ada yang Mabni karena kemiripan yang dekat dengan Huruf.',
        syarahTitleId: 'Empat Kemiripan Isim dengan Huruf',
        syarahBodyId: 'Ibnu Hisyam memerinci 4 sebab isim menjadi mabni: (1) Syabah Wadh’i (jumlah huruf sedikit seperti تَا/نَا), (2) Syabah Ma’nawi (makna seperti huruf, mis. مَتَى/هٰذَا), (3) Syabah Niyabi (bekerja tanpa terpengaruh ‘amil seperti isim fi’il صَهْ), dan (4) Syabah Iftiqari (selalu butuh shilah seperti الَّذِي).',
        irabBreakdown: [
          { word: 'الِاسْمُ', role: 'Mubtada’ marfu’' },
          { word: 'مُعْرَبٌ', role: 'Khabar mubtada’ tsani' },
          { word: 'مَبْنِيٌّ', role: 'Ma’thuf marfu’' },
          { word: 'مُدْنِي', role: 'Na’at untuk شَبَهٍ' },
        ],
      },
    ],
  },
  {
    id: 'awamil-jurjani',
    matanTitle: 'Al-‘Awamil al-Mi’ah',
    syarahTitle: 'Syarah Al-‘Awamil (Al-Jurjani)',
    author: 'Imam ‘Abdul Qahir al-Jurjani',
    shamelaUrl: 'https://shamela.ws/book/9904/1',
    sections: [
      {
        id: 'aw-1',
        label: 'Pengantar 100 ‘Āmil',
        matanAr: 'الْعَوَامِلُ فِي النَّحْوِ مِائَةُ عَامِلٍ: لَفْظِيَّةٌ وَمَعْنَوِيَّةٌ.',
        translationId: '‘Āmil dalam ilmu Nahwu berjumlah seratus: terbagi menjadi ‘āmil lafzhi dan ‘āmil ma’nawi.',
        syarahTitleId: 'Peta Besar Seluruh ‘Āmil',
        syarahBodyId: 'Kunci menguasai kitab gundul adalah mengenali ‘āmil (aktor yang mengubah harakat akhir). Imam al-Jurjani merangkumnya menjadi 98 ‘āmil lafzhi (terlihat: huruf jar, inna, kana, dll.) dan 2 ‘āmil ma’nawi (tidak terlihat: ibtida’ yang merafa’kan mubtada’ & tajarrud yang merafa’kan fi’il mudhari’).',
        irabBreakdown: [
          { word: 'الْعَوَامِلُ', role: 'Mubtada’ marfu’ dhammah' },
          { word: 'مِائَةُ', role: 'Khabar marfu’ & mudhaf' },
          { word: 'عَامِلٍ', role: 'Mudhaf ilaih majrur kasratain' },
          { word: 'لَفْظِيَّةٌ', role: 'Khabar dari mubtada’ mahdzuf' },
        ],
        khilafNoteId: 'Ulama Kufah menilai mubtada’ dan khabar saling merafa’kan (tarafu’), bukan oleh ‘āmil ma’nawi ibtida’.',
      },
    ],
  },
];
