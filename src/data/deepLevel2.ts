import type { ModuleDeepStudy } from '../types/nahwu';

export const DEEP_LEVEL_2: Record<string, ModuleDeepStudy> = {
  'l2-nawasikh': {
    moduleId: 'l2-nawasikh',
    etymologyAndDefinitionId:
      '«النَّوَاسِخ» (jamak dari نَاسِخ) secara bahasa berarti penghapus/pengubah hukum. Dalam ilmu Nahwu (Audah al-Masalik Jilid 1, Syarh Qatr an-Nada, Syarh Ibn ‘Aqil), Nawasikh adalah kata kerja (كَانَ، ظَنَّ، كَادَ) atau partikel (إِنَّ، لَا، مَا الحجازية) yang masuk ke Jumlah Ismiyyah lalu mencabut hukum asal Mubtada’-Khabar dan menggantinya dengan hukum I’rab baru.',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'ترفع «كان» المبتدأ اسمًا، وتنصب الخبر خبرًا... و«إنّ» بعكس «كان» في العمل، فتؤكد النسبة وترفع الشك.',
        explanationId: 'Memetakan 13 saudara Kana berdasarkan syarat beramalnya (8 tanpa syarat, 4 syarat Nafi/Syibh Nafi, 1 syarat Ma Mashdariyyah Zharfiyyah) serta 6 huruf Inna beserta maknanya.',
        url: 'https://shamela.ws/book/11825/292',
      },
      {
        bookName: 'Syarh Qatr an-Nada wa Ball ash-Shada',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'النواسخ لحكم المبتدأ والخبر ثلاثة أنواع: ما يرفع المبتدأ وينصب الخبر (كان وأخواتها)، وما ينصب المبتدأ ويرفع الخبر (إن وأخواتها)، وما ينصبهما معًا (ظن وأخواتها).',
        explanationId: 'Klasifikasi paling jernih bagi pelajar menengah untuk langsung membedakan 3 arah kerja Nawasikh.',
        url: 'https://shamela.ws/book/6970/140',
      },
      {
        bookName: 'Al-Inshaf fi Masa’il al-Khilaf',
        author: 'Ibnu al-Anbari (w. 577 H)',
        definitionAr: 'ذهب البصريون إلى أن «إنّ» وأخواتها ترفع الخبر كما تنصب الاسم، وذهب الكوفيون إلى أنها لا تعمل في الخبر شيئًا بل يبقى مرفوعًا بما كان عليه قبل دخولها.',
        explanationId: 'Menjelaskan khilaf tajam Bashrah vs Kufah (Masalah 22) tentang apakah Khabar Inna dirafa’kan oleh Inna sendiri atau tetap oleh Ibtida’!',
        url: 'https://shamela.ws/book/7362/160',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap 13 Saudara Kāna + 6 Tempat Wajib Kasrah Hamzah إِنَّ vs Fathah أَنَّ',
      rows: [
        {
          category: '8 Fi’il Tanpa Syarat (كَانَ وَأَخَوَاتُهَا)',
          ruleAr: 'كَانَ، أَمْسَى، أَصْبَحَ، أَضْحَى، ظَلَّ، بَاتَ، صَارَ، لَيْسَ',
          conditionId: 'Langsung merafa’kan Isim & menashabkan Khabar tanpa syarat didahului Nafi. Seluruhnya bisa Kana Tammah kecuali لَيْسَ (dan فَتِئَ، زَالَ).',
          exampleAr: 'وَكَانَ اللَّهُ غَفُورًا رَّحِيمًا / وَإِن كَانَ ذُو عُسْرَةٍ (تامة!)',
          noteId: 'Kana Tammah bermakna «terjadi/ada» dan cukup butuh Fa’il tanpa Khabar!',
        },
        {
          category: '4 Fi’il Syarat Nafi / Syibh Nafi',
          ruleAr: 'مَا زَالَ، مَا بَرِحَ، مَا فَتِئَ، مَا انْفَكَّ',
          conditionId: 'Wajib didahului Nafi (مَا/لَا/لَمْ), Nahyi (لَا تَزَلْ), atau Doa (لَا زِلْتَ) — bermakna terus-menerus (الاستمرار).',
          exampleAr: 'وَلَا يَزَالُونَ مُخْتَلِفِينَ',
          noteId: 'Nafi boleh dibuang secara qiyasi setelah sumpah: «تَاللَّهِ تَفْتَأُ تَذْكُرُ يُوسُفَ» = لَا تَفْتَأُ!',
        },
        {
          category: '1 Fi’il Syarat مَا المصدرية الظرفية',
          ruleAr: 'مَا دَامَ (بمعنى: مُدَّةَ دَوَامِ...)',
          conditionId: '«مَا» di sini BUKAN Nafi, melainkan Mashdariyyah Zharfiyyah ("selama...").',
          exampleAr: 'مَا دُمْتُ حَيًّا',
          noteId: 'دَامَ bersifat Jamid dalam fungsi Naqishah — tidak ada Mudhari’ «يَدُومُ» untuk makna ini.',
        },
        {
          category: 'Wajib Kasrah Hamzah (إِنَّ)',
          ruleAr: 'في الابتداء، بعد القول، بعد الصلة، بعد القسم، في الحال، بعد أَلَا/حَيْثُ، وبلام الابتداء في خبرها',
          conditionId: '6–7 tempat kunci: awal kalimat, sesudah قَالَ, awal Shilah Maushul, jawab Qasam, sesudah حَيْثُ/إِذْ, dan jika Khabarnya ditempeli Lam Muzahlaqah (لَـ).',
          exampleAr: 'قَالَ إِنِّي عَبْدُ اللَّهِ / وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ',
          noteId: 'Masuknya Lam Muzahlaqah (لَرَسُولُهُ) memaksa Hamzah dibaca Kasrah meski sesudah يَعْلَمُ!',
        },
        {
          category: 'Wajib Fathah Hamzah (أَنَّ)',
          ruleAr: 'إذا سُبِكَتْ مع معموليها بمصدر (فاعل، مفعول، مجرور، مبتدأ)',
          conditionId: 'Jika أَنَّ + Isim + Khabarnya dapat dilebur menjadi satu Isim Mashdar Mu’awwal.',
          exampleAr: 'أَوَلَمْ يَكْفِهِمْ أَنَّا أَنزَلْنَا (= إِنْزَالُنَا)',
          noteId: 'Boleh Kasrah atau Fathah setelah إِذَا الفجائية dan فَاء الجزاء: «مَنْ يَجْتَهِدْ فَإِنَّهُ/فَأَنَّهُ نَاجِحٌ».',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Takhfif (Peringanan) إِنْ، أَنْ، كَأَنْ، لَكِنْ',
        detailId: 'Jika tasydid إِنَّ diringankan menjadi إِنْ, umumnya ia batal beramal (Muhmalah) dan wajib diberi Lam Fariqah di Khabarnya agar tidak tertukar dengan إِنْ Nafiyah (QS. Al-Baqarah: 143 «وَإِن كَانَتْ لَكَبِيرَةً»). Adapun أَنْ Mukhaffafah tetap beramal pada Dhamir Sya’n yang dibuang!',
        exampleAr: 'عَلِمَ أَنْ سَيَكُونُ مِنكُم مَّرْضَىٰ (اسمها ضمير الشأن محذوف)',
        tribeOrSource: 'Audah al-Masalik (١/ ٣٥٢) & Syarh Ibn ‘Aqil',
      },
      {
        titleId: 'Pembuangan Nun Mudhari’ «يَكُنْ» Menjadi «يَكُ» & Pembuangan كَانَ Setelah إِنْ/لَوْ',
        detailId: 'Nun pada يَكُنْ Majzum boleh dibuang demi keringanan jika tidak bertemu sukun/dhamir nashab: «وَلَمْ أَكُ بَغِيًّا». Bahkan كَانَ beserta Isimnya sering dibuang setelah إِنْ dan لَوْ: «الْتَمِسْ وَلَوْ خَاتَمًا مِنْ حَدِيدٍ» (= وَلَوْ كَانَ الْمُلْتَمَسُ خَاتَمًا)!',
        exampleAr: 'الْمَرْءُ مَجْزِيٌّ بِعَمَلِهِ إِنْ خَيْرًا فَخَيْرٌ',
        tribeOrSource: 'Audah al-Masalik (١/ ٢٦٥) & Hadits Shahih Bukhari',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'إِنَّ الْمُسْلِمُونَ صَابِرِينَ',
        rightAr: 'إِنَّ الْمُسْلِمِينَ صَابِرُونَ',
        whyId: 'Terbalik! إِنَّ menashabkan Isim (dengan Ya’ untuk Jamak Mudzakkar) dan merafa’kan Khabar (dengan Wawu).',
      },
      {
        wrongAr: 'إِنَّمَا الْمُؤْمِنِينَ إِخْوَةٌ',
        rightAr: 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ',
        whyId: 'Masuknya مَا Kaffah menahan amal إِنَّ (kecuali pada لَيْتَمَا yang boleh beramal atau tidak!).',
      },
    ],
    gundulReadingTipId:
      'Setiap melihat «ان» gundul di kitab kuning: cek kata sebelumnya! Jika sesudah «قال» atau awal kalimat → baca إِنَّ; jika bisa diganti kata «bahwasanya...» setelah Fi’il (عَلِمَ/بَلَغَنِي) → baca أَنَّ; jika diikuti Fi’il Majzum → itu إِنْ Syarthiyyah; jika diikuti Fi’il Mudhari’ Manshub → itu أَنْ Mashdariyyah!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '١/ ٢٩٢',
        url: 'https://shamela.ws/book/11825/292',
        arabicText:
          'باب إنّ وأخواتها: وهي ستة أحرف: إنّ وأنّ للتوكيد، وكأنّ للتشبيه أو الظن، ولكنّ للاستدراك، وليت للتمني، ولعلّ للترجي والإشفاق. وعملها عكس عمل كان، فتنصب المبتدأ ويسمى اسمها، وترفع الخبر ويسمى خبرها.',
        translationId:
          'Bab Inna dan saudara-saudaranya: ada 6 huruf — Inna & Anna untuk penguatan, Ka’anna untuk penyerupaan/dugaan, Lakinna untuk susulan koreksi, Laita untuk angan-angan mustahil, dan La’alla untuk harapan/kekhawatiran. Amalnya kebalikan Kana.',
      },
      {
        bookTitle: 'Syarh Qatr an-Nada',
        pageLabel: 'ص ١٦٠',
        url: 'https://shamela.ws/book/6970/140',
        arabicText:
          'وتُزادُ الباءُ في خبرِ «لَيْسَ» و«مَا» كثيرًا لتأكيد النفي، نحو: ﴿أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ﴾ و﴿وَمَا رَبُّكَ بِظَلَّامٍ لِّلْعَبِيدِ﴾، فيكون الخبر مجرورًا لفظًا منصوبًا محلاًّ.',
        translationId:
          'Huruf Ba’ Za’idah sangat sering ditambahkan pada Khabar Laisa dan Ma untuk menguatkan peniadaan, sehingga Khabarnya Majrur secara lafazh namun tetap Manshub secara mahall.',
      },
    ],
    extraSentences: [
      {
        id: 'l2-nawasikh-q-asr',
        titleId: 'QS. Al-‘Ashr: 2 — Inna + Lam Muzahlaqah & Khabar Syibh Jumlah',
        sourceType: 'quran',
        sourceLabel: 'QS. Al-‘Ashr: 2 (Terverifikasi Tafsir MCP)',
        sourceUrl: 'https://shamela.ws/book/9057/4117',
        fullArabic: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
        translationId: 'Sesungguhnya manusia benar-benar berada dalam kerugian.',
        structureType: 'Jumlah Ismiyyah Mansukhah bi-Inna',
        words: [
          {
            id: 'w1',
            arabic: 'إِنَّ',
            gundul: 'ان',
            transliteration: 'inna',
            meaningId: 'Sesungguhnya',
            wordType: 'harf',
            roleAr: 'حرف توكيد ونصب',
            roleId: 'Huruf Taukid & Nashab (Nasikh)',
            irabCase: 'mabni',
            signAr: 'مبني على الفتح',
            signId: 'Mabni atas Fathah',
            irabFullAr: 'حَرْفُ تَوْكِيدٍ وَنَصْبٍ مَبْنِيٌّ عَلَى الْفَتْحِ لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ',
            explanationId: 'Hamzahnya wajib Kasrah karena berada di awal kalimat.',
          },
          {
            id: 'w2',
            arabic: 'الْإِنسَانَ',
            gundul: 'الانسان',
            transliteration: 'al-insāna',
            meaningId: 'manusia',
            wordType: 'isim',
            roleAr: 'اسم إنّ منصوب',
            roleId: 'Isim Inna (Manshub)',
            irabCase: 'nashab',
            signAr: 'الفتحة الظاهرة',
            signId: 'Fathah Zhahirah',
            amilId: 'w1',
            amilExplanation: 'Dinashabkan oleh إِنَّ',
            irabFullAr: 'اسْمُ إِنَّ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ',
            explanationId: 'Alif-Lam di sini bermakna Istighraq al-Jins (seluruh jenis manusia), dibuktikan dengan istitsna’ pada ayat berikutnya.',
          },
          {
            id: 'w3',
            arabic: 'لَفِي',
            gundul: 'لفي',
            transliteration: 'la-fī',
            meaningId: 'benar-benar di dalam',
            wordType: 'harf',
            roleAr: 'اللام المزحلقة + حرف جر',
            roleId: 'Lam Muzahlaqah + Huruf Jar',
            irabCase: 'mabni',
            signAr: 'اللام للابتداء (مزحلقة)، وفي حرف جر',
            signId: 'Lam Taukid (digeser ke Khabar) + Fi',
            irabFullAr: 'اللَّامُ الْمُزَحْلَقَةُ لِلتَّوْكِيدِ، وَفِي حَرْفُ جَرٍّ مَبْنِيٌّ عَلَى السُّكُونِ',
            explanationId: 'Lam Ibtida’ digeser dari Mubtada’ ke Khabar agar tidak bertumpuk dua penguat (إِنَّ + لَـ) secara langsung.',
          },
          {
            id: 'w4',
            arabic: 'خُسْرٍ',
            gundul: 'خسر',
            transliteration: 'khusrin',
            meaningId: 'kerugian',
            wordType: 'isim',
            roleAr: 'اسم مجرور وشبه الجملة خبر إنّ',
            roleId: 'Majrur & Muta’allaq Khabar Inna',
            irabCase: 'jar',
            signAr: 'الكسرة الظاهرة (والجار والمجرور في محل رفع خبر إنّ)',
            signId: 'Kasrah; Syibh Jumlahnya di posisi Rafa’ Khabar Inna',
            amilId: 'w3',
            amilExplanation: 'Dijarkan oleh فِي; muta’allaq pada Khabar mahdzuf (كَائِنٌ/مُسْتَقِرٌّ)',
            irabFullAr: 'اسْمٌ مَجْرُورٌ بِفِي، وَالْجَارُّ وَالْمَجْرُورُ مُتَعَلِّقَانِ بِخَبَرِ إِنَّ الْمَحْذُوفِ',
            explanationId: 'Contoh klasik Khabar Syibh Jumlah yang muta’allaq dengan kata كَائِنٌ yang dibuang.',
          },
        ],
      },
    ],
    extraHarakat: [
      {
        id: 'h-l2-deep-nawasikh',
        promptId: 'Tentukan harakat kata «ذو» pada ayat dengan Kāna Tāmmah (bermakna "ada/terjadi"): «وَإِن كَانَ ... عُسْرَةٍ فَنَظِرَةٌ»',
        beforeArabic: 'وَإِن كَانَ',
        targetStem: 'ذو',
        targetFullCorrect: 'ذُو',
        afterArabic: 'عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ',
        options: [
          { id: 'a', labelAr: 'ذُو', harakatName: 'Wawu (Marfu’ — Fa’il Kana Tammah)', previewWord: 'ذُو', isCorrect: true },
          { id: 'b', labelAr: 'ذَا', harakatName: 'Alif (Manshub)', previewWord: 'ذَا', isCorrect: false },
          { id: 'c', labelAr: 'ذِي', harakatName: 'Ya’ (Majrur)', previewWord: 'ذِي', isCorrect: false },
        ],
        explanationId: 'Pada QS. Al-Baqarah: 280 ini, كَانَ adalah Kana Tammah (bermakna حَصَلَ/وُجِدَ "jika ada orang yang kesulitan"), sehingga ذُو adalah Fa’il Marfu’ dengan Wawu!',
        ruleAr: 'وَذُو تَمَامٍ مَا بِرَفْعٍ يَكْتَفِي — ألفية ابن مالك',
        citationUrl: 'https://shamela.ws/book/11825/260',
        citationTitle: 'Audah al-Masalik (Kana Tammah)',
      },
    ],
    extraQuiz: [
      {
        id: 'q-l2-deep-nawasikh',
        questionId: 'Mengapa pada ayat «وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ» Hamzah «إِنَّ» dibaca KASRAH padahal sebelumnya ada Fi’il «يَعْلَمُ»?',
        arabicSnippet: 'وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ',
        options: [
          'Karena pada Khabarnya terdapat Lam Muzahlaqah (لَرَسُولُهُ) yang menghalangi peleburan Mashdar',
          'Karena kata يَعْلَمُ selalu diikuti Kasrah',
          'Karena ada Dhamir Kaf',
          'Karena boleh dibaca Fathah maupun Kasrah di sini',
        ],
        correctIndex: 0,
        explanationId: 'Lam Ibtida’/Muzahlaqah memiliki hak Shadarah (berada di awal kalimat) sehingga menutup kerja ‘amil sebelumnya dan mewajibkan Kasrah Hamzah إِنَّ.',
        citationTitle: 'Audah al-Masalik — Bab Kasr Hamzah Inna',
        citationUrl: 'https://shamela.ws/book/11825/292',
      },
    ],
  },

  'l2-manshubat-hal-tamyiz': {
    moduleId: 'l2-manshubat-hal-tamyiz',
    etymologyAndDefinitionId:
      'Bab Manshubat (الْمَنْصُوبَات) adalah 15 posisi kata berstatus Nashab. Empat pilar terpentingnya di Level 2 adalah Maf’ul Bih, Maf’ul Muthlaq (penguat/penjelas jenis & bilangan), Hal (penjelas kondisi pelaku/objek saat perbuatan terjadi), dan Tamyiz (penghilang kesamaran zat/nisbah). Membedakan Hal vs Tamyiz adalah kunci presisi terjemahan kitab!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'الحالُ: وصفٌ فَضْلَةٌ مُنتقِلٌ مُشتقٌّ يُبيِّنُ هيئةَ صاحبِه. والتمييزُ: اسمٌ نكرةٌ جامدٌ متضمِّنٌ معنى «مِنْ» لبيان ما قبله من إجمال.',
        explanationId: 'Perbedaan inti: Hal umumnya Isim Musytaq (sifat) yang menjelaskan keadaan (jawab «كيف؟»), sedangkan Tamyiz umumnya Isim Jamid yang menyimpan makna «مِنْ» (jawab «dari sisi apa?»).',
        url: 'https://shamela.ws/book/11825/600',
      },
      {
        bookName: 'Syarh Qatr an-Nada',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'المفعول المطلق هو المصدر الفضلة المسلط عليه عامل من لفظه أو من معناه، ويأتي مؤكدًا لعامله أو مبينًا لنوعه أو لعدده.',
        explanationId: 'Menjelaskan pula 8 kategori Na’ib ‘an al-Maf’ul al-Muthlaq (pengganti Mashdar) seperti كُلّ، بَعْض، عَدَد، آلَة، dan sifat Mashdar.',
        url: 'https://shamela.ws/book/6970/211',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Perbandingan Tajam: Ḥāl (الحال) vs Tamyīz (التمييز) vs Maf‘ūl Muṭlaq',
      rows: [
        {
          category: 'Ḥāl (الحال)',
          ruleAr: 'وصف نكرة فضلة يبين الهيئة (جواب: كَيْفَ؟)',
          conditionId: 'Hal = Nakirah & Musytaq; Shahibul Hal = Ma’rifah (kecuali ada musawwigh: didahului Hal, ditakhshish sifat/idhafah, atau Nafi).',
          exampleAr: 'فَخَرَجَ مِنْهَا خَائِفًا يَتَرَقَّبُ',
          noteId: 'Hal boleh berupa Jumlah Ismiyyah/Fi’liyyah yang dihubungkan dengan Wawu Hal atau Dhamir (الرَّابِط).',
        },
        {
          category: 'Tamyīz Dzāt / Mufrad',
          ruleAr: 'يزيل إبهام اسم مفرد قبله (مقادير أو أعداد)',
          conditionId: 'Muncul sesudah takaran, timbangan, ukuran luas, atau bilangan 11–99. Menyimpan makna «مِنْ».',
          exampleAr: 'إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا / رِطْلًا زَيْتًا',
          noteId: 'Untuk takaran boleh juga dijarkan dengan Idhafah (رِطْلُ زَيْتٍ) atau مِنْ (رِطْلٌ مِنْ زَيْتٍ).',
        },
        {
          category: 'Tamyīz Nisbah / Jumlah',
          ruleAr: 'يزيل إبهام نسبة في جملة (محول عن فاعل/مفعول/مبتدأ)',
          conditionId: 'Pindahan dari Fa’il («وَاشْتَعَلَ الرَّأْسُ شَيْبًا»), Maf’ul («وَفَجَّرْنَا الْأَرْضَ عُيُونًا»), atau Mubtada’ («أَنَا أَكْثَرُ مِنكَ مَالًا»).',
          exampleAr: 'طَابَ زَيْدٌ نَفْسًا / كَفَىٰ بِاللَّهِ شَهِيدًا',
          noteId: 'Sangat sering muncul setelah Isim Tafdhil (أَكْثَرُ عِلْمًا) dan Fi’il Ta’ajjub (لِلَّهِ دَرُّهُ فَارِسًا!).',
        },
        {
          category: 'Nā’ib ‘an al-Maf‘ūl al-Muṭlaq',
          ruleAr: 'ينوب عن المصدر: كُلّ/بَعْض مضافًا إليه، عدده، صفته، آلته، مرادفه',
          conditionId: 'Kata yang mengambil posisi Nashab Maf’ul Muthlaq meski bukan lafazh Mashdar aslinya.',
          exampleAr: 'فَلَا تَمِيلُوا كُلَّ الْمَيْلِ / فَاجْلِدُوهُمْ ثَمَانِينَ جَلْدَةً / قَعَدْتُ جُلُوسًا',
          noteId: '«جِدًّا» (sangat) dan «سُبْحَانَ اللَّهِ» (Fi’ilnya mahdzuf wajib: أُسَبِّحُ) adalah Maf’ul Muthlaq terkenal!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Kapan Ḥāl Boleh Jamid (Tidak Musytaq)?',
        detailId: 'Hal boleh berupa Isim Jamid bila bisa ditakwil menjadi Musytaq, seperti Tasybih («كَرَّ زَيْدٌ أَسَدًا» = شُجَاعًا), Mufa’alah («بِعْتُهُ يَدًا بِيَدٍ» = مُتَقَابِضَيْنِ), Tartib («ادْخُلُوا رَجُلًا رَجُلًا» = مُرَتَّبِينَ), atau Tas’ir («بِعْتُهُ مُدًّا بِدِرْهَمٍ»).',
        exampleAr: 'فَتَمَثَّلَ لَهَا بَشَرًا سَوِيًّا / كَلَّمْتُهُ فَاهُ إِلَى فِيَّ',
        tribeOrSource: 'Audah al-Masalik (٢/ ٣٢٥) & Syarh Ibn ‘Aqil',
      },
      {
        titleId: 'Ḥāl Mu’akkidah (Penegas) vs Ḥāl Mu’assisah (Pembawa Makna Baru)',
        detailId: 'Hal tidak selalu bermakna keadaan sementara (Muntaqilah); terkadang bersifat tetap (Lazimah) seperti «دَعَوْتُ اللَّهَ سَمِيعًا» atau penguat makna kalimat («وَهُوَ الْحَقُّ مُصَدِّقًا»).',
        exampleAr: 'فَتَبَسَّمَ ضَاحِكًا مِّن قَوْلِهَا (حال مؤكدة لعاملها)',
        tribeOrSource: 'Syarh Syudzur adz-Dzahab & Mughni al-Labib',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'جَاءَ الطَّالِبُ الضَّاحِكَ (menjadikan Hal ber-Alif-Lam)',
        rightAr: 'جَاءَ الطَّالِبُ ضَاحِكًا',
        whyId: 'Hal wajib Nakirah! Jika ber-الـ seperti «الضَّاحِكُ», ia berubah menjadi Na’at (sifat) yang mengikuti Rafa’nya الطَّالِبُ.',
      },
      {
        wrongAr: 'Mengira «عِلْمًا» pada «زَيْدٌ أَكْثَرُ عِلْمًا» adalah Maf’ul Bih',
        rightAr: 'عِلْمًا = Tamyiz Nisbah Manshub (karena Isim Tafdhil tidak menashabkan Maf’ul Bih secara umum!)',
        whyId: 'Isim Nakirah Manshub setelah أَفْعَلُ التفضيل (أَكْثَرُ، أَشَدُّ، أَفْضَلُ) hampir selalu Tamyiz!',
      },
    ],
    gundulReadingTipId:
      'Rumus emas kitab gundul: jika ketemu Isim Nakirah Manshub di ujung kalimat, tanyakan 2 hal — jika bisa diselipkan kata «dalam keadaan...» (وَهُوَ...) → itu ḤĀL; jika bisa diselipkan kata «dari segi / berupa...» (مِنْ جِهَةِ...) → itu TAMYĪZ!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Qatr an-Nada',
        pageLabel: 'ص ٢٣٦',
        url: 'https://shamela.ws/book/6970/211',
        arabicText:
          'الحالُ وصفٌ فضلةٌ يقع في جواب «كيف»، كـ«ضربتُ اللصَّ مكتوفًا»، وشرطها التنكير، وشرط صاحبها التعريف أو التخصيص أو التعميم أو التأخير.',
        translationId:
          'Hal adalah sifat tambahan yang menjawab pertanyaan "bagaimana?", seperti «aku memukul pencuri dalam keadaan terikat». Syarat Hal adalah Nakirah, dan syarat Shahibul Hal adalah Ma’rifah (atau ditakhshish/diakhirkan).',
      },
    ],
    extraHarakat: [
      {
        id: 'h-l2-deep-hal-tamyiz',
        promptId: 'Pilih harakat tepat untuk Tamyiz Nisbah pada firman Allah: «وَاشْتَعَلَ الرَّأْسُ ...»',
        beforeArabic: 'وَاشْتَعَلَ الرَّأْسُ',
        targetStem: 'شيب',
        targetFullCorrect: 'شَيْبًا',
        afterArabic: '',
        options: [
          { id: 'a', labelAr: 'شَيْبًا', harakatName: 'Fathatain (Tamyiz Nisbah Manshub)', previewWord: 'شَيْبًا', isCorrect: true },
          { id: 'b', labelAr: 'شَيْبٌ', harakatName: 'Dhammatain', previewWord: 'شَيْبٌ', isCorrect: false },
          { id: 'c', labelAr: 'شَيْبٍ', harakatName: 'Kasratain', previewWord: 'شَيْبٍ', isCorrect: false },
        ],
        explanationId: 'Asalnya «اشْتَعَلَ شَيْبُ الرَّأْسِ» lalu Fa’il dipindah menjadi Tamyiz Manshub (شَيْبًا) demi efek balaghah yang lebih kuat.',
        ruleAr: 'التمييز المحوّل عن الفاعل واجب النصب',
        citationUrl: 'https://shamela.ws/book/6970/211',
        citationTitle: 'Syarh Qatr an-Nada (Bab Tamyiz)',
      },
    ],
  },

  'l2-majrurat-tawabi': {
    moduleId: 'l2-majrurat-tawabi',
    etymologyAndDefinitionId:
      'Bab Majrurat & Tawabi’ Dasar membahas dua gerbang besar pengikat frasa Arab: kata yang dijarkan (oleh Huruf Jar, Idhafah, atau Tabi’iyyah) serta 4 jenis Pengikut I’rab (التَّوَابِع): Na’at (sifat), ‘Athaf (kata sambung), Taukid (penegas), dan Badal (pengganti). Tanpa menguasai Tawabi’, pembaca kitab gundul akan bingung mengapa sebuah kata tiba-tiba ikut Majrur atau Manshub meski berjarak 5 kata dari ‘amilnya!',
    crossBookDefinitions: [
      {
        bookName: 'Al-Muqaddimah Al-Ajurrumiyyah',
        author: 'Ibnu Ajurrum (w. 723 H)',
        definitionAr: 'فالنعت تابع للمنعوت في رفعه، ونصبه، وخفضه، وتعريفه، وتنكيره... والتوكيد تابع للمؤكَّد في رفعه ونصبه وخفضه وتعريفه.',
        explanationId: 'Menegaskan kaidah keselarasan (Muthabaqah): Na’at Haqiqi mengikuti Man’ut dalam 4 dari 10 perkara!',
        url: 'https://shamela.ws/book/11371/15',
      },
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'التابع هو المشارك لما قبله في إعرابه الحاصل والمتجدد؛ وهو خمسة: النعت، والتوكيد، وعطف البيان، وعطف النسق، والبدل.',
        explanationId: 'Memecah ‘Athaf menjadi dua (Bayan & Nasaq) sehingga jumlah Tawabi’ presisi menjadi 5 jenis.',
        url: 'https://shamela.ws/book/11825/675',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Keselarasan (المطابقة) 4 Tawābi‘ Utama + Aturan Taukīd Ma‘nawi',
      rows: [
        {
          category: 'Na‘at Ḥaqīqī (النعت الحقيقي)',
          ruleAr: 'يتبع منعوته في ٤ من ١٠',
          conditionId: 'Wajib cocok 1 dari (Rafa’/Nashab/Jar), 1 dari (Ma’rifah/Nakirah), 1 dari (Mudzakkar/Mu’annats), 1 dari (Mufrad/Mutsanna/Jamak).',
          exampleAr: 'جَاءَتِ الطَّالِبَتَانِ الْمُجْتَهِدَتَانِ',
          noteId: 'Jumlah (kalimat) setelah Nakirah murni berstatus Na’at: «الجمل بعد النكرات صفات وبعد المعارف أحوال»!',
        },
        {
          category: 'Taukīd Lafẓī & Ma‘nawī',
          ruleAr: 'التوكيد المعنوي: نَفْس، عَيْن، كِلَا، كِلْتَا، كُلّ، جَمِيع، عَامَّة + ضمير عائد',
          conditionId: 'Wajib bersambung dengan Dhamir yang cocok dengan Mu’akkad-nya!',
          exampleAr: 'فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ',
          noteId: 'Untuk Mutsanna & Jamak, نَفْس dan عَيْن dijamakkan pada pola أَفْعُل: «جَاءَ الزَّيْدَانِ أَنْفُسُهُمَا».',
        },
        {
          category: '‘Aṭaf Nasaq (عطف النسق — ٩ حروف)',
          ruleAr: 'وَ، فَ، ثُمَّ، حَتَّى، أَوْ، أَمْ، بَلْ، لَا، لَكِنْ',
          conditionId: 'Menyamakan I’rab Ma’thuf dengan Ma’thuf ‘Alaih (termasuk pada Fi’il!).',
          exampleAr: 'وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ',
          noteId: 'Hati-hati: «وَالطَّالِبُ» bisa ‘Athaf, bisa Wawu Isti’naf (kalimat baru), atau Wawu Ma’iyyah!',
        },
        {
          category: 'Badal (البدل — ٤ أقسام)',
          ruleAr: 'كل من كل، بعض من كل، اشتمال، غلط/إضراب',
          conditionId: 'Badal adalah tujuan utama hukum (المقصود بالحكم); pada Badal Ba’dh & Isytimal wajib ada Dhamir penghubung.',
          exampleAr: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
          noteId: 'Isim ber-الـ setelah Isim Isyarah (هَٰذَا الْكِتَابُ) di-i’rab Badal atau ‘Athaf Bayan!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Qath‘ an-Na‘t (Memutus I’rab Sifat untuk Pujian/Celaan/Kasih Sayang)',
        detailId: 'Sifat boleh diputus dari I’rab Man’ut-nya menjadi Rafa’ (Khabar dari هُوَ mahdzuf) atau Nashab (Maf’ul Bih dari أَمْدَحُ/أَذُمُّ mahdzuf) seperti dalam qira’at «الْحَمْدُ لِلَّهِ رَبِّ / رَبَّ / رَبُّ الْعَالَمِينَ» dan «وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ»!',
        exampleAr: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ (يجوز النصب والرفع على القطع في غير القرآن)',
        tribeOrSource: 'Audah al-Masalik (٣/ ٣١٢) & Ad-Durr al-Mashun',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'جَاءَ الطُّلَّابُ جَمِيعًا (mengira جَمِيعًا Taukid Ma’nawi)',
        rightAr: 'جَمِيعًا (tanpa dhamir) = ḤĀL Manshub! Sedangkan جَمِيعُهُمْ (dengan dhamir) = Taukid Ma’nawi Marfu’.',
        whyId: 'Syarat mutlak Taukid Ma’nawi adalah bersambung dengan Dhamir yang kembali kepada Mu’akkad.',
      },
    ],
    gundulReadingTipId:
      'Hafalkan kaidah emas Al-Qur’an & Kitab Kuning: «الجُمَلُ بَعْدَ النَّكِرَاتِ صِفَاتٌ، وَبَعْدَ الْمَعَارِفِ أَحْوَالٌ». Jika melihat kata Nakirah diikuti Fi’il (mis. «رَجُلٌ يَطْلُبُ الْعِلْمَ»), kalimat يَطْلُبُ الْعِلْمَ otomatis berstatus Na’at!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٣/ ٣',
        url: 'https://shamela.ws/book/11825/675',
        arabicText:
          'هذا باب حروف الجر، وهي عشرون حرفًا؛ ثلاثة مضت في الاستثناء وهي خلا وعدا وحاشا، وثلاثة شاذة وهي متى ولعل وكي، وأربعة عشر مشهورة.',
        translationId:
          'Ini adalah bab Huruf Jar yang berjumlah 20 huruf: 3 telah dibahas pada bab Istitsna’ (Khala, ‘Ada, Hasya), 3 bersifat dialek langka (Mata, La’alla, Kai), dan 14 huruf populer.',
      },
    ],
  },

  'l2-irab-mudhari': {
    moduleId: 'l2-irab-mudhari',
    etymologyAndDefinitionId:
      'Mengapa hanya Fi’il Mudhari’ (di antara 3 jenis Fi’il) yang Mu’rab? Ulama Nahwu (Al-Inshaf Masalah 73, Audah al-Masalik Jilid 4) menerangkan istilah «مُضَارِع» sendiri artinya «serupa» — ia menyerupai Isim Fa’il dalam pola bunyi, makna masa kini/depan, dan menerima Lam Ibtida’ («إِنَّ زَيْدًا لَيَقُومُ» = لَقَائِمٌ), sehingga berhak menerima Rafa’, Nashab, dan Jazm.',
    crossBookDefinitions: [
      {
        bookName: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        author: 'Baha’uddin Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'يرفع الفعل المضارع إذا تجرد عن الناصب والجازم، وينصب بأربعة أحرف (أن، لن، كي، إذن)، ويجزم بلم ولما ولام الأمر ولا الناهية وأدوات الشرط.',
        explanationId: 'Memetakan 3 kondisi I’rab Fi’il Mudhari’ dan menegaskan 2 kondisi Mabninya (Nun Niswah → Sukun; Nun Taukid langsung → Fathah).',
        url: 'https://shamela.ws/book/9904/1110',
      },
      {
        bookName: 'Ta‘jil an-Nada bi-Syarh Qatr an-Nada',
        author: 'Syaikh ‘Abdullah al-Fauzan',
        definitionAr: 'علامة رفع المضارع الضمة أو ثبوت النون، وعلامة نصبه الفتحة أو حذف النون، وعلامة جزمه السكون أو حذف حرف العلة أو حذف النون.',
        explanationId: 'Merangkum 3 tipe ujung Fi’il Mudhari’ (Shahih Akhir, Mu’tall Akhir, dan Af’alul Khamsah) agar tidak keliru menentukan tanda I’rab.',
        url: 'https://shamela.ws/book/2135/294',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap 3 Tipe Fi‘il Muḍāri‘ × 3 Kasus I‘rāb + 2 Kondisi Mabnī',
      rows: [
        {
          category: 'Shahīḥ Ākhir (يَكْتُبُ)',
          ruleAr: 'الرفع: ضمة ظاهرة | النصب: فتحة ظاهرة | الجزم: سكون',
          conditionId: 'Huruf terakhir bukan Alif, Wawu, atau Ya’.',
          exampleAr: 'يَكْتُبُ — لَنْ يَكْتُبَ — لَمْ يَكْتُبْ',
          noteId: 'Jika bertemu Sukun setelahnya saat Majzum, dikasrahkan: «لَمْ يَكْتُبِ الدَّرْسَ».',
        },
        {
          category: 'Mu‘tall Ākhir (يَدْعُو / يَرْمِي / يَخْشَى)',
          ruleAr: 'الرفع: ضمة مقدرة | النصب: فتحة ظاهرة (على الواو والياء!) ومقدرة على الألف | الجزم: حذف حرف العلة',
          conditionId: 'INGAT! Fathah MUNCUL JELAS pada Wawu & Ya’ (لَنْ يَدْعُوَ، لَنْ يَرْمِيَ), hanya tersembunyi pada Alif (لَنْ يَخْشَى)!',
          exampleAr: 'لَنْ يَدْعُوَ / لَنْ يَرْمِيَ / لَمْ يَدْعُ / لَمْ يَرْمِ / لَمْ يَخْشَ',
          noteId: 'Dhammah/Kasrah/Fathah yang tersisa saat Jazm BUKAN tanda I’rab, melainkan penunjuk huruf ‘Illat yang dibuang!',
        },
        {
          category: 'Af‘ālul Khamsah (يَفْعَلَانِ، تَفْعَلَانِ، يَفْعَلُونَ، تَفْعَلُونَ، تَفْعَلِينَ)',
          ruleAr: 'الرفع: ثبوت النون | النصب والجزم: حذف النون',
          conditionId: 'Setiap Mudhari’ bersambung Alif Itsnain, Wawu Jama’ah, atau Ya’ Mukhathabah.',
          exampleAr: 'يُؤْمِنُونَ — لَنْ تَنَالُوا — لَمْ تَفْعَلُوا',
          noteId: 'Wawu/Alif/Ya’ di sini adalah Dhamir Fa’il (Mabni di posisi Rafa’), bukan tanda I’rab!',
        },
        {
          category: '2 Kondisi Mabnī (Kebal Nawāṣib & Jawāzim!)',
          ruleAr: 'مع نون النسوة: مبني على السكون | مع نون التوكيد المباشرة: مبني على الفتح',
          conditionId: 'Jika Nun Taukid terpisah oleh Wawu/Alif/Ya’ (mis. لَتُبْلَوُنَّ), maka Mudhari’ kembali MU’RAB!',
          exampleAr: 'وَالْوَالِدَاتُ يُرْضِعْنَ / لَيُسْجَنَنَّ وَلَيَكُونًا مِّنَ الصَّاغِرِينَ',
          noteId: 'Perhatikan «لَيَكُونًا» (QS. Yusuf: 32) — itu Nun Taukid Khafifah yang ditulis seperti Tanwin saat waqaf!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Amil Rafa’ Fi’il Mudhari’: Tajarrud (Bashrah) vs Hulul Mahall al-Ism (Kufah)?',
        detailId: 'Menurut Jumhur Bashrah (Al-Inshaf Masalah 74), yang merafa’kan Mudhari’ adalah Amil Ma’nawi berupa Tajarrud (kosong dari Nashib/Jazim). Sedangkan Al-Farra’ & Kisa’i berpendapat ia marfu’ karena menempati posisi Isim.',
        exampleAr: 'يَقُومُ زَيْدٌ (= زَيْدٌ قَائِمٌ)',
        tribeOrSource: 'Al-Inshaf (Masalah 74) & Audah al-Masalik',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'لَمْ يَدْعُو / لَمْ يَمْشِي (tidak membuang huruf ‘Illat saat Jazm)',
        rightAr: 'لَمْ يَدْعُ / لَمْ يَمْشِ / لَمْ يَسْعَ',
        whyId: 'Huruf ‘Illat di akhir Fi’il Mudhari’ WAJIB dibuang ketika Majzum!',
      },
      {
        wrongAr: 'لَنْ يَدْعُوْ (mengira Fathah tersembunyi pada Wawu)',
        rightAr: 'لَنْ يَدْعُوَ / لَنْ يَقْضِيَ (Fathah zhahirah karena ringan diucapkan!)',
        whyId: 'Hanya Dhammah & Kasrah yang berat di atas Wawu/Ya’; Fathah sangat ringan sehingga wajib tampak.',
      },
    ],
    gundulReadingTipId:
      'Jika melihat Fi’il Mudhari’ gundul kehilangan huruf terakhirnya (seperti «لم ير» atau «فلا تنس» atau «ولم يؤت»), jangan bingung mencari di kamus! Kembalikan huruf ‘Illat yang terbuang oleh Jazm (رَأَى، نَسِيَ، أُوتِيَ).',
    verbatimPassages: [
      {
        bookTitle: 'Ta‘jil an-Nada bi-Syarh Qatr an-Nada',
        pageLabel: 'ص ٢٩٤',
        url: 'https://shamela.ws/book/2135/294',
        arabicText:
          'يرفع الفعل المضارع لتجرده من الناصب والجازم، وينصب بأربعة أحرف هي: أن، ولن، وكي، وإذن؛ ويجزم بلم، ولما، ولام الأمر، ولا الناهية، وبأدوات الشرط الجازمة لفعلين.',
        translationId:
          'Fi’il Mudhari’ dirafa’kan karena kosong dari penashab dan penjazm, dinashabkan oleh 4 huruf (An, Lan, Kai, Idzan), dan dijazmkan oleh Lam, Lamma, Lam Amr, La Nahiyah, serta perangkat Syarth.',
      },
    ],
  },

  'l2-muqarabah-ma-laisa': {
    moduleId: 'l2-muqarabah-ma-laisa',
    etymologyAndDefinitionId:
      'Dua keluarga khusus yang meniru kerja كَانَ (merafa’kan Isim, menashabkan Khabar): (1) Af‘āl al-Muqārabah, ar-Rajā’, dan asy-Syurū‘ (كَادَ، عَسَى، طَفِقَ...) yang Khabarnya WAJIB berupa Jumlah Fi’liyyah Mudhari’iyyah; serta (2) 4 Huruf Nafi yang diserupakan dengan لَيْسَ (مَا، لَا، لَاتَ، إِنْ) dalam dialek Hijaz!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'باب أفعال المقاربة: تعمل عمل كان، إلا أن خبرها يجب أن يكون جملة فعلية فعلها مضارع رافع لضمير اسمها.',
        explanationId: 'Menjelaskan secara presisi 4 hukum masuknya «أَنْ» pada Khabar Af’al Muqarabah (Wajib, Banyak, Sedikit, Terlarang).',
        url: 'https://shamela.ws/book/11825/270',
      },
      {
        bookName: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        author: 'Baha’uddin Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'إعمال «ما» عمل «ليس» لغة أهل الحجاز، وبها جاء التنزيل: ﴿مَا هَٰذَا بَشَرًا﴾ و﴿مَا هُنَّ أُمَّهَاتِهِمْ﴾، وأما بنو تميم فيهملونها.',
        explanationId: 'Menguraikan 4 syarat beramalnya مَا Hijaziyyah dan 3 syarat khusus لَاتَ (QS. Shad: 3 «وَلَاتَ حِينَ مَنَاصٍ»).',
        url: 'https://shamela.ws/book/9904/280',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Hukum Masuknya «أَنْ» pada Af‘āl Muqārabah + Syarat مَا Ḥijāziyyah & لَاتَ',
      rows: [
        {
          category: 'WAJIB Pakai أَنْ',
          ruleAr: 'حَرَىٰ، اِخْلَوْلَقَ (للرجاء)',
          conditionId: 'Tidak boleh tanpa أَنْ di depan Fi’il Mudhari’nya.',
          exampleAr: 'حَرَى زَيْدٌ أَنْ يَقُومَ / اِخْلَوْلَقَتِ السَّمَاءُ أَنْ تُمْطِرَ',
          noteId: 'Keduanya jarang dipakai di percakapan modern namun sering muncul di kitab klasik.',
        },
        {
          category: 'BANYAK Pakai أَنْ (Lebih Fasih)',
          ruleAr: 'عَسَىٰ، أَوْشَكَ',
          conditionId: 'Mayoritas memakai أَنْ (Al-Qur’an selalu memakai أَنْ untuk عَسَىٰ), namun boleh tanpa أَنْ.',
          exampleAr: 'فَعَسَى اللَّهُ أَنْ يَأْتِيَ بِالْفَتْحِ',
          noteId: 'عَسَىٰ juga bisa Tammah bila langsung diikuti «أَنْ + فعل»: «عَسَىٰ أَنْ تَكْرَهُوا شَيْئًا».',
        },
        {
          category: 'SEDIKIT Pakai أَنْ (Lebih Fasih Tanpa أَنْ)',
          ruleAr: 'كَادَ، كَرَبَ (للمقاربة)',
          conditionId: 'Dalam Al-Qur’an كَادَ selalu tanpa أَنْ («وَمَا كَادُوا يَفْعَلُونَ»).',
          exampleAr: 'يَكَادُ الْبَرْقُ يَخْطَفُ أَبْصَارَهُمْ',
          noteId: 'Masuknya أَنْ pada كَادَ sah dalam hadits/syair («كَادَ الْفَقْرُ أَنْ يَكُونَ كُفْرًا»).',
        },
        {
          category: 'HARAM Pakai أَنْ (Af‘āl asy-Syurū‘)',
          ruleAr: 'شَرَعَ، أَنْشَأَ، طَفِقَ، أَخَذَ، جَعَلَ، بَدَأَ، عَلِقَ، هَبَّ',
          conditionId: 'Karena Syuru’ bermakna «mulai saat ini (حال)», sedangkan أَنْ bermakna masa depan (استقبال) — keduanya kontradiktif!',
          exampleAr: 'وَطَفِقَا يَخْصِفَانِ عَلَيْهِمَا مِن وَرَقِ الْجَنَّةِ',
          noteId: 'Sangat sering ditemui dalam kisah-kisah kitab hadits & tarikh: «فَجَعَلَ يَقُولُ...» (= lalu ia mulai berkata)!',
        },
        {
          category: 'مَا Ḥijāziyyah vs لَاتَ',
          ruleAr: 'شروط «ما»: عدم زيادة «إنْ»، عدم انتقاض النفي بـ«إلّا»، عدم تقدم الخبر | «لات»: معمولاًها اسمَا زمان ويحذف أحدهما',
          conditionId: 'Jika melanggar salah satu syarat مَا (mis. «مَا مُحَمَّدٌ إِلَّا رَسُولٌ»), amalnya langsung batal!',
          exampleAr: 'مَا هَٰذَا بَشَرًا / وَلَاتَ حِينَ مَنَاصٍ (أي: ليس الحينُ حينَ مناص)',
          noteId: 'Pada لَاتَ, umumnya Isimnya dibuang dan Khabarnya yang berharakat Fathah (حِينَ) ditampakkan.',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Dialek Bani Tamim vs Ahlul Hijaz pada «مَا» dan «إِنْ» Nafiyah',
        detailId: 'Bani Tamim tetap menganggap مَا sebagai huruf tak beramal (sehingga mereka membaca «مَا هَٰذَا بَشَرٌ» dengan Rafa’). Adapun Al-Qur’an turun mengikuti dialek fasih Hijaz («مَا هَٰذَا بَشَرًا»).',
        exampleAr: 'إِنِ الْكَافِرُونَ إِلَّا فِي غُرُورٍ / إِنْ أَحَدٌ خَيْرًا مِنْ أَحَدٍ إِلَّا بِالْعَافِيَةِ',
        tribeOrSource: 'Audah al-Masalik (١/ ٢٨٠) & Al-Inshaf (Masalah 19)',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'شَرَعَ الطَّالِبُ أَنْ يَقْرَأَ (memasukkan أَنْ pada Fi’il Syuru’)',
        rightAr: 'شَرَعَ الطَّالِبُ يَقْرَأُ',
        whyId: 'Seluruh Af’al asy-Syuru’ (شَرَعَ، بَدَأَ، أَخَذَ، جَعَلَ، طَفِقَ) dilarang keras memakai أَنْ pada Khabarnya.',
      },
    ],
    gundulReadingTipId:
      'Bila menemukan «جَعَلَ» atau «أَخَذَ» diikuti Fi’il Mudhari’ (contoh: «فَأَخَذَ يَبْكِي» atau «جَعَلَ يُنَادِي»), jangan terjemahkan «mengambil/menjadikan»! Itu adalah Af’al asy-Syuru’ yang artinya «lalu ia mulai menangis / mulai menyeru»!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '١/ ٢٧٠',
        url: 'https://shamela.ws/book/11825/270',
        arabicText:
          'أفعال هذا الباب ثلاثة أقسام: ما يدل على المقاربة وهو كاد وكرب وأوشك، وما يدل على الرجاء وهو عسى وحرى واخلولق، وما يدل على الإنشاء والشروع وهو جعل وطفق وأخذ وعلق وأنشأ.',
        translationId:
          'Fi’il bab ini terbagi tiga: penunjuk kedekatan (Kada, Karaba, Ausyaka), penunjuk harapan (Asa, Hara, Ikhlawlaqa), dan penunjuk permulaan (Ja’ala, Thafiqa, Akhadza, ‘Aliqa, Ansya’a).',
      },
    ],
    extraSentences: [
      {
        id: 'l2-muqarabah-q-yusuf31',
        titleId: 'QS. Yusuf: 31 — Ma Hijaziyyah Beramal Seperti Laisa',
        sourceType: 'quran',
        sourceLabel: 'QS. Yusuf: 31 (Terverifikasi Tafsir MCP)',
        sourceUrl: 'https://shamela.ws/book/11825/280',
        fullArabic: 'مَا هَٰذَا بَشَرًا',
        translationId: 'Bukanlah ini (Nabi Yusuf) seorang manusia biasa!',
        structureType: 'Jumlah Ismiyyah Mansukhah bi-Ma al-Hijaziyyah',
        words: [
          {
            id: 'w1',
            arabic: 'مَا',
            gundul: 'ما',
            transliteration: 'mā',
            meaningId: 'Bukanlah',
            wordType: 'harf',
            roleAr: 'ما النافية العاملة عمل ليس (حجازية)',
            roleId: 'Ma Nafiyah Hijaziyyah (seperti Laisa)',
            irabCase: 'mabni',
            signAr: 'مبني على السكون',
            signId: 'Mabni Sukun',
            irabFullAr: 'حَرْفُ نَفْيٍ يَعْمَلُ عَمَلَ لَيْسَ مَبْنِيٌّ عَلَى السُّكُونِ',
            explanationId: 'Memenuhi 4 syarat Hijaziyyah: tidak ada إِنْ za’idah, tidak dibatalkan إِلَّا, dan Khabar tidak mendahului Isim.',
          },
          {
            id: 'w2',
            arabic: 'هَٰذَا',
            gundul: 'هذا',
            transliteration: 'hādzā',
            meaningId: 'ini',
            wordType: 'isim',
            roleAr: 'اسم إشارة مبني في محل رفع اسم ما',
            roleId: 'Isim Ma (Mahall Rafa’)',
            irabCase: 'rafa',
            signAr: 'مبني على السكون في محل رفع',
            signId: 'Mabni Sukun di posisi Rafa’',
            amilId: 'w1',
            amilExplanation: 'Dirafa’kan mahallnya oleh مَا Hijaziyyah',
            irabFullAr: 'اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى السُّكُونِ فِي مَحَلِّ رَفْعِ اسْمُ مَا',
            explanationId: 'ها للتنبيه، وذا اسم إشارة.',
          },
          {
            id: 'w3',
            arabic: 'بَشَرًا',
            gundul: 'بشرا',
            transliteration: 'basyaran',
            meaningId: 'manusia',
            wordType: 'isim',
            roleAr: 'خبر ما الحجازية منصوب',
            roleId: 'Khabar Ma Hijaziyyah (Manshub)',
            irabCase: 'nashab',
            signAr: 'الفتحة الظاهرة',
            signId: 'Fathah Zhahirah',
            amilId: 'w1',
            amilExplanation: 'Dinashabkan oleh مَا Hijaziyyah',
            irabFullAr: 'خَبَرُ مَا مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ',
            explanationId: 'Bukti paling termasyhur dalam Al-Qur’an atas keabsahan amal مَا Hijaziyyah!',
          },
        ],
      },
    ],
  },

  'l2-la-nafiyah': {
    moduleId: 'l2-la-nafiyah',
    etymologyAndDefinitionId:
      '«لَا النَّافِيَةُ لِلْجِنْسِ» (juga disebut لَا التَّبْرِئَة) adalah huruf Nafi yang meniadakan keseluruhan jenis dari Khabar secara mutlak (نَفْيُ الْجِنْسِ عَلَى سَبِيلِ النَّصِّ), bukan sekadar satu individu! Kalimat «لَا إِلَٰهَ إِلَّا اللَّهُ» dan «لَا رَيْبَ فِيهِ» adalah aplikasi agung bab ini.',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'تعمل «لا» عمل «إنّ» في النكرات بشرط أن تكون نافية للجنس نصًّا، وأن يكون اسمها وخبرها نكرتين، وألا يُفصل بينها وبين اسمها بفاصل، وألا يدخل عليها حرف جر.',
        explanationId: 'Menetapkan 4 syarat ketat agar لَا beramal seperti إِنَّ serta membedakan 3 bentuk Isim لَا (Mufrad Mabni, Mudhaf Mu’rab, Syabih bil-Mudhaf Mu’rab).',
        url: 'https://shamela.ws/book/11825/370',
      },
      {
        bookName: 'Takhlish asy-Syawahid wa Talkhish al-Fawa’id',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'إذا ولي لا النافية للجنس نكرة مفردة — أي غير مضافة ولا مشبهة بالمضاف — بُنيت على ما تنتصب به لو كانت معربة، لتركيبها مع «لا» تركيب خمسة عشر.',
        explanationId: 'Menjelaskan ‘Illat Nahwu mengapa Isim La Mufrad kehilangan Tanwin dan menjadi Mabni atas tanda Nashabnya.',
        url: 'https://shamela.ws/book/17916/352',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 3 Bentuk Isim لَا Nafiyah lil-Jins + 5 Wajah Pengulangan «لَا حَوْلَ وَلَا قُوَّةَ»',
      rows: [
        {
          category: '1. Mufrad (Bukan Mudhaf / Syabih)',
          ruleAr: 'مبني على ما يُنصَب به (بلا تنوين!) في محل نصب',
          conditionId: 'Termasuk Mutsanna & Jamak selama tidak diidhafahkan! Fathah untuk Mufrad/Taksir, Ya’ untuk Mutsanna/Jamak Mudzakkar, Kasrah (atau Fathah) untuk Jamak Mu’annats.',
          exampleAr: 'لَا رَجُلَ / لَا رَجُلَيْنِ / لَا مُسْلِمِينَ / لَا مُسْلِمَاتِ',
          noteId: 'Bandingkan: «لَا رَجُلَ فِي الدَّارِ» (tak ada lelaki sama sekali) vs «لَا رَجُلٌ فِي الدَّارِ» (bukan satu, mungkin dua!).',
        },
        {
          category: '2. Muḍāf (Idhafah ke Nakirah)',
          ruleAr: 'معرب منصوب (بلا تنوين للإضافة)',
          conditionId: 'Mudhaf Ilaih-nya juga wajib Nakirah agar status Nakirahnya terjaga.',
          exampleAr: 'لَا طَالِبَ عِلْمٍ مَذْمُومٌ / لَا ذَا مَالٍ بَخِيلٌ',
          noteId: 'Pada Asma’ al-Khamsah, tampak Alif Nashabnya: «لَا أَبَا لَهُ» atau «لَا ذَا عِلْمٍ».',
        },
        {
          category: '3. Syabīh bil-Muḍāf (Mirip Idhafah)',
          ruleAr: 'معرب منصوب بالتنوين (يتصل به شيء من تمام معناه)',
          conditionId: 'Biasanya Isim Fa’il/Maf’ul/Shifah yang memiliki Ma’mul (Jar-Majrur, Fa’il, Maf’ul) setelahnya.',
          exampleAr: 'لَا طَالِعًا جَبَلًا حَاضِرٌ / لَا خَيْرًا مِنْ زَيْدٍ عِنْدَنَا',
          noteId: 'Cirinya paling gampang: ADA TANWIN Fathatain (طَالِعًا) dan diikuti pelengkap makna!',
        },
        {
          category: '5 Wajah Pengulangan «لَا حَوْلَ وَلَا قُوَّةَ»',
          ruleAr: '١- فتحهما ٢- رفعهما ٣- فتح الأول ونصب الثاني ٤- فتح الأول ورفع الثاني ٥- رفع الأول وفتح الثاني',
          conditionId: 'Jika لَا diulang bersama ‘Athaf, sah dibaca dengan 5 kombinasi harakat (kecuali 1 kombinasi terlarang: رفع الأول ونصب الثاني!).',
          exampleAr: 'لَا حَوْلَ وَلَا قُوَّةَ (أو قُوَّةً، أو قُوَّةٌ) إِلَّا بِاللَّهِ',
          noteId: 'Dalam QS. Al-Baqarah: 254 terdapat dua qira’at sahih: «لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ» dan «لَا بَيْعَ فِيهِ وَلَا خُلَّةَ»!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Khabar «لَا» Sering Dibuang Wajib/Katsir (Bani Tamim vs Hijaz)!',
        detailId: 'Dalam kalimat «لَا إِلَٰهَ إِلَّا اللَّهُ», Khabar لَا dibuang dengan takdir «بِحَقٍّ / مَعْبُودٌ بِحَقٍّ». Ahlul Hijaz masih membolehkan penyebutan Khabar jika sudah jelas («لَا بَأْسَ عَلَيْكَ»), sedangkan Bani Tamim selalu membuangnya bila sudah maklum («لَا بَأْسَ»)!',
        exampleAr: 'قَالُوا لَا ضَيْرَ (= لَا ضَيْرَ عَلَيْنَا) / لَا بُدَّ (= لَا بُدَّ مِنْهُ)',
        tribeOrSource: 'Audah al-Masalik (٢/ ٢١) & Takhlish asy-Syawahid',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'لَا رَجُلًا فِي الدَّارِ (memberi tanwin pada Isim La Mufrad)',
        rightAr: 'لَا رَجُلَ فِي الدَّارِ (Mabni atas Fathah TANPA tanwin!)',
        whyId: 'Tanwin hanya boleh muncul pada Isim La Syabih bil-Mudhaf («لَا طَالِعًا جَبَلًا»).',
      },
      {
        wrongAr: 'لَا الزَّيْدُ حَاضِرٌ (tidak mengulang لَا ketika Isimnya Ma’rifah)',
        rightAr: 'لَا زَيْدٌ فِي الدَّارِ وَلَا عَمْرٌو (wajib Ilgha’ + Tikrar!)',
        whyId: 'Jika Isimnya Ma’rifah atau terpisah oleh Khabar («لَا فِيهَا غَوْلٌ وَلَا هُمْ عَنْهَا يُنزَفُونَ»), amal لَا batal dan WAJIB diulang.',
      },
    ],
    gundulReadingTipId:
      'Saat membaca kitab kuning dan bertemu «لا شك / لا ريب / لا بأس / لا بد / لا محالة», langsung baca Fathah tanpa tanwin (شَكَّ، رَيْبَ، بَأْسَ، بُدَّ) — karena semuanya Isim La Mufrad yang Mabni atas Fathah dan Khabarnya dibuang!',
    verbatimPassages: [
      {
        bookTitle: 'Takhlish asy-Syawahid wa Talkhish al-Fawa’id',
        pageLabel: 'ص ٣٩٥–٣٩٦',
        url: 'https://shamela.ws/book/17916/352',
        arabicText:
          'إذا ولي لا النافية للجنس نكرةٌ مفردةٌ، أي غير مضافة ولا مشبهة بالمضاف، بُنيت على ما تنتصب به لو كانت معربةً، فنقول: لا رجلَ ولا رجالَ بالفتح، ولا رجلين ولا قائمين بالياء، ولا مسلماتِ بالكسر؛ وإنما بني الاسم في ذلك كله لتركيبه مع «لا» تركيب خمسة عشر.',
        translationId:
          'Apabila setelah La Nafiyah lil-Jins terdapat Nakirah Mufradah (bukan Mudhaf dan bukan Syabih bil-Mudhaf), ia dimabnikan atas tanda Nashabnya: Fathah untuk Mufrad/Taksir, Ya’ untuk Mutsanna/Jamak Mudzakkar, dan Kasrah untuk Jamak Mu’annats, karena menyatu dengan «la» seperti gabungan «khamsata ‘asyara».',
      },
    ],
  },

  'l2-zhanna-alam': {
    moduleId: 'l2-zhanna-alam',
    etymologyAndDefinitionId:
      'Bab ظَنَّ وَأَخَوَاتُهَا (Af‘āl al-Qulūb wa at-Taḥwīl) serta أَعْلَمَ وَأَرَى adalah kelompok Fi’il Nasikh yang menashabkan 2 Maf’ul sekaligus (yang asalnya Mubtada’ & Khabar) atau bahkan 3 Maf’ul sekaligus! Bab ini punya dua fenomena super unik dalam tata bahasa Arab: Ilghā’ (pembatalan amal) dan Ta‘līq (penangguhan amal secara lafazh saja).',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'ظن وأخواتها قسمان: أفعال القلوب (تفيد اليقين أو الرجحان) وأفعال التصيير والتحويل (صيّر، ردّ، ترك، تخذ، اتخذ، جعل، وهب).',
        explanationId: 'Membedakan Af’al al-Qulub Mutasharrifah (yang mengalami Ilgha’ & Ta’liq) dari Jamid (هَبْ، تَعَلَّمْ) dan Af’al at-Tahwil (yang tidak mengalami Ilgha’/Ta’liq).',
        url: 'https://shamela.ws/book/11825/395',
      },
      {
        bookName: 'Al-Ushul fi an-Nahw',
        author: 'Ibnu as-Sarraj (w. 316 H)',
        definitionAr: 'وإنما جاز الإلغاء إذا توسط الفعل أو تأخر عن معموليه لضعفه عن العمل فيما تقدمه، وأما التعليق فواجب عند وجود ما له صدر الكلام.',
        explanationId: 'Menjelaskan filosofi Nahwu di balik bolehnya Ilgha’ dan wajibnya Ta’liq.',
        url: 'https://shamela.ws/book/7365/479',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap Pembagian ظَنَّ, Hukum Ilghā’ vs Ta‘līq, & 7 Fi‘il 3 Maf‘ūl',
      rows: [
        {
          category: 'Af‘āl al-Yaqīn (Keyakinan)',
          ruleAr: 'رَأَى (العلمية)، عَلِمَ، وَجَدَ، دَرَى، تَعَلَّمْ (بمعنى اعلم)',
          conditionId: 'Menashabkan 2 Maf’ul yang asalnya Mubtada’-Khabar. (Beda dengan رَأَى البصرية "melihat dengan mata" yang cuma butuh 1 Maf’ul!).',
          exampleAr: 'إِنَّهُمْ يَرَوْنَهُ بَعِيدًا وَنَرَاهُ قَرِيبًا',
          noteId: 'تَعَلَّمْ (ketahuilah) bersifat Jamid Amr — beda dengan تَعَلَّمَ (belajar) yang butuh 1 Maf’ul.',
        },
        {
          category: 'Af‘āl ar-Rujḥān (Dugaan Kuat)',
          ruleAr: 'ظَنَّ، خَالَ، حَسِبَ، زَعَمَ، عَدَّ، حَجَا، جَعَلَ (بمعنى اعتقد)، هَبْ',
          conditionId: 'Menunjukkan dugaan berat (terkadang dipakai untuk yakin seperti «الَّذِينَ يَظُنُّونَ أَنَّهُم مُّلَاقُو رَبِّهِمْ»).',
          exampleAr: 'وَمَا أَظُنُّ السَّاعَةَ قَائِمَةً',
          noteId: 'هَبْ (anggaplah) selalu dalam bentuk Fi’il Amr Jamid.',
        },
        {
          category: 'Af‘āl at-Taḥwīl (Pengubahan)',
          ruleAr: 'صَيَّرَ، جَعَلَ، اِتَّخَذَ، تَخِذَ، تَرَكَ، رَدَّ، وَهَبَ',
          conditionId: 'Bermakna mengubah sesuatu dari satu wujud ke wujud lain; TIDAK boleh di-Ilgha’ atau di-Ta’liq.',
          exampleAr: 'وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا',
          noteId: 'Perhatikan 3 makna جَعَلَ: Tahwil (2 maf’ul), Rujhan (2 maf’ul), Syuru’ (+ Mudhari’).',
        },
        {
          category: 'Ilghā’ (Boleh) vs Ta‘līq (Wajib)',
          ruleAr: 'الإلغاء: إبطال العمل لفظًا ومحلاً لتوسط الفعل أو تأخره | التعليق: إبطال العمل لفظًا لا محلاً لوجود ماله الصدارة',
          conditionId: 'Pemicu Ta’liq: Lam Ibtida’, مَا/لَا/إِنْ Nafiyah, Istifham (أَ/هَلْ/أَيُّ), Qasam, كَمْ Khabariyyah.',
          exampleAr: 'زَيْدٌ ظَنَنْتُ قَائِمٌ (إلغاء) | عَلِمْتُ لَزَيْدٌ قَائِمٌ (تعليق)',
          noteId: 'Saat Ta’liq, seluruh kalimat «لَزَيْدٌ قَائِمٌ» tetap berada «في محل نصب سدّت مسدّ المفعولين»!',
        },
        {
          category: '7 Fi‘il Menashabkan 3 Maf‘ūl',
          ruleAr: 'أَعْلَمَ، أَرَىٰ، أَنْبَأَ، نَبَّأَ، أَخْبَرَ، خَبَّرَ، حَدَّثَ',
          conditionId: 'Hamzah Ta’diyah pada أَعْلَمَ/أَرَى menambah 1 Maf’ul di depan (orang yang diberitahu) + 2 Maf’ul asalnya Mubtada’-Khabar.',
          exampleAr: 'كَذَٰلِكَ يُرِيهِمُ اللَّهُ أَعْمَالَهُمْ حَسَرَاتٍ عَلَيْهِمْ',
          noteId: 'Maf’ul 1 = هُمْ, Maf’ul 2 = أَعْمَالَهُمْ, Maf’ul 3 = حَسَرَاتٍ!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Kapan «أَنَّ» dan Ma’mulnya Menempati Posisi 2 Maf’ul Sekaligus (سَدَّتْ مَسَدَّ الْمَفْعُولَيْنِ)?',
        detailId: 'Jika setelah عَلِمَ atau ظَنَّ masuk أَنَّ + Isim + Khabarnya («وَتَظُنُّونَ أَنَّ اللَّهَ غَافِلٌ» / «عَلِمْتُ أَنَّ زَيْدًا قَائِمٌ»), Mashdar Mu’awwalnya menurut Sibawayh & Jumhur langsung menggantikan posisi 2 Maf’ul sekaligus!',
        exampleAr: 'أَحَسِبَ النَّاسُ أَن يُتْرَكُوا أَن يَقُولُوا آمَنَّا',
        tribeOrSource: 'Audah al-Masalik (٢/ ٥٢) & Al-Kitab Sibawayh',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'عَلِمْتُ لَزَيْدًا قَائِمًا (tetap menashabkan setelah ada Lam Ibtida’)',
        rightAr: 'عَلِمْتُ لَزَيْدٌ قَائِمٌ (wajib Ta’liq — Rafa’ secara lafazh!)',
        whyId: 'Lam Ibtida’ memutus pengaruh lafazh Fi’il Qalbi secara wajib; keduanya dibaca Rafa’ sebagai Mubtada’-Khabar, lalu jumlahnya di posisi Nashab.',
      },
    ],
    gundulReadingTipId:
      'Saat ketemu «علمت أيهم...» atau «لننظر أصدقت أم كنت...» di kitab gundul, jangan mencari Maf’ul Bih tunggal! Karena ada Istifham, Fi’ilnya terkena TA’LIQ — seluruh kalimat tanya setelahnya sekaligus mengisi posisi 2 Maf’ul!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٢/ ٢٨',
        url: 'https://shamela.ws/book/11825/395',
        arabicText:
          'باب ظن وأخواتها: تنصب المبتدأ والخبر مفعولين، ويختص القلبي المتصرف منها بجواز الإلغاء إذا توسط أو تأخر، ووجوب التعليق إذا وقع بعده ما له صدر الكلام.',
        translationId:
          'Bab Zhanna dan saudara-saudaranya menashabkan Mubtada’ dan Khabar sebagai dua Maf’ul. Khusus Fi’il Qalbi yang Mutasharrif boleh di-Ilgha’ bila di tengah/akhir, dan wajib di-Ta’liq bila diikuti kata yang berhak di awal kalimat.',
      },
    ],
  },

  'l2-maful-ajlih-fih-maah': {
    moduleId: 'l2-maful-ajlih-fih-maah',
    etymologyAndDefinitionId:
      'Tiga pelengkap Nashab (المفاعيل الثلاثة المتبقية) yang menyempurnakan peta 5 Maf’ul dalam Nahwu: Maf‘ūl li-Ajlih (motif batin di balik tindakan), Maf‘ūl Fīh / Zharf (wadah waktu & tempat terjadinya perbuatan), dan Maf‘ūl Ma‘ah (sesuatu yang menyertai tanpa ikut menjadi pelaku).',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'المفعول له: المصدر القلبي المفهم تعليلًا، المشارك لعامله في الوقت والفاعل. والمفعول فيه: ما سُلّط عليه عامل على معنى «في» من اسم زمان أو مكان.',
        explanationId: 'Menegaskan 5 syarat ketat Maf’ul li-Ajlih (Mashdar, Qalbi, Ta’lil, satu waktu, satu pelaku) dan beda Zharf Zaman (semua boleh Nashab) vs Zharf Makan (hanya yang Mubham/tak berbatas!).',
        url: 'https://shamela.ws/book/11825/564',
      },
      {
        bookName: 'Syarh Qatr an-Nada',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'المفعول معه: الاسم الفضلة التابع لواو بمعنى «مع» المسبوقة بفعل أو ما فيه حروف الفعل ومعناه.',
        explanationId: 'Memetakan 5 hukum Isim setelah Wawu (Wajib Ma’iyyah, Rajih Ma’iyyah, Rajih ‘Athaf, Wajib ‘Athaf, dan Terlarang keduanya).',
        url: 'https://shamela.ws/book/6970/225',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Syarat Ketat 3 Maf‘ūl (Ajlih, Fīh, Ma‘ah) + Zharf Mutasharrif vs Ghair Mutasharrif',
      rows: [
        {
          category: 'Maf‘ūl li-Ajlih (المفعول لأجله)',
          ruleAr: '٥ شروط: مصدر + قلبي + علة + اتحاد الوقت + اتحاد الفاعل',
          conditionId: 'Jika kehilangan satu syarat (mis. bukan Qalbi seperti «جِئْتُكَ لِلسَّمْنِ» atau beda waktu/pelaku), WAJIB dijarkan dengan لِـ / مِنْ / فِي!',
          exampleAr: 'يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِم مِّنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ',
          noteId: 'Bila ber-الـ («لِلِاحْتِرَامِ») lebih banyak dijarkan; bila Mujarrad («احْتِرَامًا») lebih banyak dinashabkan; bila Mudhaf («حَذَرَ الْمَوْتِ») seimbang!',
        },
        {
          category: 'Maf‘ūl Fīh — Zharf Zamān vs Makān',
          ruleAr: 'كل اسم زمان يقبل النصب على الظرفية | المكان لا ينصب إلا المبهم (الجهات الست، المقادير، ما اشتق من عامله)',
          conditionId: 'Boleh: «صُمْتُ يَوْمَ الْخَمِيسِ» (Zaman Mukhtash); DILARANG: «جَلَسْتُ الْمَسْجِدَ» (Makan Mukhtash wajib pakai فِي: فِي الْمَسْجِدِ!), kecuali setelah دَخَلَ/سَكَنَ/نَزَلَ.',
          exampleAr: 'وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ / قَعَدْتُ مَقْعَدَ زَيْدٍ',
          noteId: 'Zharf Ghair Mutasharrif (قَطُّ، عَوْضُ، بَيْنَا، إِذْ، لَدَى، عِنْدَ) hanya boleh jadi Zharf (atau dijarkan مِنْ pada عِنْدَ/لَدَى).',
        },
        {
          category: 'Maf‘ūl Ma‘ah (المفعول معه)',
          ruleAr: 'واو المصاحبة (بمعنى مع) بعد جملة فيها فعل أو شبهه',
          conditionId: 'WAJIB Nashab Ma’iyyah bila tidak mungkin ikut melakukan perbuatan («سِرْتُ وَالنِّيلَ»); WAJIB ‘Athaf bila Fi’il menuntut dua pelaku («تَشَارَكَ زَيْدٌ وَعَمْرٌو»).',
          exampleAr: 'فَأَجْمِعُوا أَمْرَكُمْ وَشُرَكَاءَكُمْ / مَشَيْتُ وَشَاطِئَ الْبَحْرِ',
          noteId: 'Tidak boleh «كُلُّ رَجُلٍ وَضَيْعَتَهُ» (tanpa Fi’il/Syibh Fi’il) — harus Rafa’ («وَضَيْعَتُهُ» Khabarnya mahdzuf: مُقْتَرِنَانِ).',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Tawassu‘ pada «دَخَلْتُ الدَّارَ» & Kata Pengganti Zharf (Nā’ib ‘an azh-Zharf)',
        detailId: 'Kata «دَخَلْتُ الدَّارَ» (Makan Mukhtash tanpa فِي) terjadi karena perluasan/penghapusan Huruf Jar (منصوب على نزع الخافض) atau muta’addi langsung. Selain itu, كُلّ/بَعْض (سِرْتُ كُلَّ الْيَوْمِ), sifat Zharf (وَقَفْتُ طَوِيلًا), Isim Isyarah (جِئْتُ هَٰذَا الْيَوْمَ), dan bilangan (سَافَرْتُ ثَلَاثَةَ أَيَّامٍ) bisa menjadi Na’ib ‘an azh-Zharf!',
        exampleAr: 'سَبِّحْهُ لَيْلًا طَوِيلًا / نَظَرْتُ بَعْضَ الْيَوْمِ',
        tribeOrSource: 'Audah al-Masalik (٢/ ٢٠٩) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'صَلَّيْتُ الْمَسْجِدَ (menashabkan tempat berbatas sebagai Zharf)',
        rightAr: 'صَلَّيْتُ فِي الْمَسْجِدِ (wajib memakai فِي karena الْمَسْجِد adalah Makan Mukhtash!)',
        whyId: 'Hanya 3 jenis tempat yang boleh dinashabkan langsung sebagai Zharf: 6 arah (أَمَامَ، خَلْفَ، فَوْقَ، تَحْتَ، يَمِينَ، شِمَالَ), ukuran jarak (مِيلًا، فَرْسَخًا), dan yang seakar dengan Fi’ilnya (جَلَسْتُ مَجْلِسَ زَيْدٍ).',
      },
    ],
    gundulReadingTipId:
      'Di kitab kuning, kata «عِنْدَ، قَبْلَ، بَعْدَ، دُونَ، فَوْقَ، أَمَامَ، تِلْقَاءَ، إِزَاءَ، حِذَاءَ» hampir selalu Zharf Manshub (kecuali didahului مِنْ seperti «مِنْ قَبْلِ» atau «مِنْ قَبْلُ» Mabni Dhammah jika Mudhaf Ilaih-nya dibuang secara makna!).',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٢/ ١٩٧',
        url: 'https://shamela.ws/book/11825/564',
        arabicText:
          'باب المفعول له: وهو المصدر المفهم علة، المشارك لعامله في الوقت والفاعل، كـ«قمتُ إجلالًا لك»؛ فإن فُقد شرط من ذلك وجب جرّه بحرف التعليل.',
        translationId:
          'Bab Maf’ul Lah: yaitu Mashdar yang memberi makna alasan, serta berserikat dengan ‘amilnya dalam waktu dan pelakunya, seperti «aku berdiri karena menghormatimu». Jika satu syarat hilang, wajib dijarkan dengan huruf Ta’lil.',
      },
    ],
  },

  'l2-istitsna': {
    moduleId: 'l2-istitsna',
    etymologyAndDefinitionId:
      'Istitsnā’ (الِاسْتِثْنَاء) adalah pengecualian sebagian anggota dari hukum keseluruhan dengan 8 perangkat pengecualian: 2 Huruf (إِلَّا، حَاشَا menurut Sibawayh), 2 Fi’il (لَيْسَ، لَا يَكُونُ), 2 Ganda Fi’il/Huruf (خَلَا، عَدَا), dan 2 Isim (غَيْرُ، سِوَى). Penguasaan 3 pola kalimat إِلَّا adalah syarat mutlak agar tidak salah mem-fathahkan atau me-rafakan Mustatsna!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'للاستثناء أدوات ثمانٍ: حرفان وهما «إلا» عند الجميع و«حاشا» عند سيبويه، وفعلان وهما «ليس» و«لا يكون»، ومترددان بين الفعلية والحرفية وهما «خلا» و«عدا»، واسمان وهما «غير» و«سوى» بلغاتها الأربع.',
        explanationId: 'Klasifikasi paling lengkap dan autentik langsung dari teks Audah al-Masalik Jilid 2 halaman 220–221.',
        url: 'https://shamela.ws/book/11825/587',
      },
      {
        bookName: 'Al-Musa‘id ‘ala Tashil al-Fawa’id',
        author: 'Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'في «سِوَى» أربع لغات: سِوًى كرِضًى، وسُوًى كهُدًى، وسَوَاء كسَماء، وسِواء كبِناء وهي أغربها.',
        explanationId: 'Merinci 4 dialek lafazh «Siwa» sekaligus hukum «لَيْسَ غَيْرُ / غَيْرَ» yang sering muncul di akhir catatan kitab fikih!',
        url: 'https://shamela.ws/book/133358/596',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 3 Rumus Emas «إِلَّا» + Hukum غَيْر/سِوَى & خَلَا/عَدَا/حَاشَا',
      rows: [
        {
          category: '1. Tāmm Mūjab (Lengkap + Positif)',
          ruleAr: 'وَاجِبُ النَّصْبِ على الاستثناء',
          conditionId: 'Mustatsna Minhu disebut + kalimat positif (tanpa Nafi/Nahyi/Istifham Inkari).',
          exampleAr: 'فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِّنْهُمْ',
          noteId: 'Berlaku juga jika Mustatsna didahulukan atas Mustatsna Minhu («مَا قَامَ إِلَّا زَيْدًا أَحَدٌ») atau Munqathi’ menurut Hijaz!',
        },
        {
          category: '2. Tāmm Manfī Muttaṣil (Lengkap + Negatif + Sejenis)',
          ruleAr: 'جواز وجهين: ١- البدل (الأرجح!) ٢- النصب على الاستثناء',
          conditionId: 'Mustatsna Minhu disebut + ada Nafi/Nahyi/Istifham + Mustatsna sejenis.',
          exampleAr: 'مَا فَعَلُوهُ إِلَّا قَلِيلٌ مِّنْهُمْ (بدل مرفوع) / أو إِلَّا قَلِيلًا (قراءة سبعية!)',
          noteId: 'Kedua bacaan (قَلِيلٌ dan قَلِيلًا) hadir dalam Qira’at Sab’ah pada QS. An-Nisa’: 66!',
        },
        {
          category: '3. Nāqiṣ Manfī / Mufarragh (Kosong Mustatsna Minhu)',
          ruleAr: 'يُعرَب حسب موقعه في الجملة (كأن «إلّا» غير موجودة!)',
          conditionId: 'Mustatsna Minhu tidak disebut + kalimat negatif; إِلَّا berfungsi sebagai Adat Hashr (pembatas).',
          exampleAr: 'وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ (خبر) / لَا إِلَٰهَ إِلَّا اللَّهُ (بدل من محل اسم لا)',
          noteId: 'Cara uji cepat: tutup «مَا» dan «إِلَّا», lalu i’rab sisanya secara normal!',
        },
        {
          category: 'غَيْرُ & سِوَى (Isim Pengecualian)',
          ruleAr: 'المستثنى بعدهما مجرور بالإضافة دائمًا؛ وتأخذ «غير/سوى» إعراب المستثنى بإلّا!',
          conditionId: 'غَيْرُ menerima harakat tampak (غَيْرَ/غَيْرُ/غَيْرِ) persis sesuai 3 rumus إِلَّا; سِوَى dengan harakat Muqaddarah (Ta’adzdzur).',
          exampleAr: 'قَامَ الْقَوْمُ غَيْرَ زَيْدٍ / مَا قَامَ غَيْرُ زَيْدٍ',
          noteId: 'Di kitab fikih: «لَا غَيْرُ» = Mabni Dhammah (seperti قَبْلُ/بَعْدُ) karena Mudhaf Ilaih-nya dibuang secara makna.',
        },
        {
          category: 'خَلَا، عَدَا، حَاشَا vs مَا خَلَا، مَا عَدَا',
          ruleAr: 'بدون «ما»: يجوز النصب (فعل) أو الجر (حرف) | مع «ما» المصدرية: وجب النصب فقط!',
          conditionId: 'Karena مَا Mashdariyyah hanya masuk ke Fi’il, maka setelah «مَا خَلَا / مَا عَدَا» WAJIB Nashab sebagai Maf’ul Bih!',
          exampleAr: 'أَلَا كُلُّ شَيْءٍ مَا خَلَا اللَّهَ بَاطِلُ / قَامَ الْقَوْمُ عَدَا زَيْدًا أو زَيْدٍ',
          noteId: 'Untuk لَيْسَ dan لَا يَكُونُ, kata setelahnya WAJIB Nashab sebagai Khabarnya (Isimnya dhamir mustatir).',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Istitsnā’ Munqaṭi‘ (Beda Jenis): Hijaz Wajib Nashab vs Bani Tamim Boleh Badal',
        detailId: 'Jika Mustatsna bukan bagian dari jenis Mustatsna Minhu (seperti «مَا لَهُم بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ» dan «فَسَجَدَ الْمَلَائِكَةُ إِلَّا إِبْلِيسَ»), Ahlul Hijaz mewajibkan Nashab (bahkan pada kalimat negatif!), sedangkan Bani Tamim membolehkan Badal jika sah menggantikan tempatnya.',
        exampleAr: 'مَا زَادَهُمْ إِلَّا إِيمَانًا / مَا جَاءَ الْقَوْمُ إِلَّا حِمَارًا',
        tribeOrSource: 'Audah al-Masalik (٢/ ٢٢٩) & Al-Inshaf (Masalah 35)',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'مَا حَضَرَ إِلَّا زَيْدًا (menashabkan pada Istitsna’ Mufarragh!)',
        rightAr: 'مَا حَضَرَ إِلَّا زَيْدٌ (Fa’il Marfu’!)',
        whyId: 'Mustatsna Minhu tidak ada; jika مَا dan إِلَّا ditutup, tersisa «حَضَرَ زَيْدٌ» — jelas Fa’il Marfu’.',
      },
    ],
    gundulReadingTipId:
      'Setiap melihat «إلّا» dalam kitab gundul, langsung jalankan tes 2 detik: (1) Ada Nafi di depan? (2) Ada Mustatsna Minhu? Kalau Positif+Lengkap → pasti Fathah; kalau Negatif+Tak Lengkap → tutup Nafi & Illa lalu i’rab biasa!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٢/ ٢٢٠–٢٢١',
        url: 'https://shamela.ws/book/11825/587',
        arabicText:
          'للاستثناء أدوات ثمانٍ: حرفان وهما: «إلا» عند الجميع و«حاشا» عند سيبويه؛ وفعلان وهما: «ليس» و«لا يكون»؛ ومترددان بين الفعلية والحرفية وهما: «خلا» عند الجميع و«عدا» عند غير سيبويه؛ واسمان وهما: «غير» و«سوى» بلغاتها.',
        translationId:
          'Perangkat Istitsna’ ada delapan: 2 huruf (Illa menurut semua, Hasya menurut Sibawayh), 2 fi’il (Laisa, La Yakunu), 2 yang bolak-balik antara fi’il dan huruf (Khala dan ‘Ada), serta 2 isim (Ghair dan Siwa dengan variasi dialeknya).',
      },
    ],
  },

  'l2-adad-kam': {
    moduleId: 'l2-adad-kam',
    etymologyAndDefinitionId:
      'Bab ‘Adad (الْعَدَد) dan Kināyāt al-‘Adad (كَمْ، كَأَيِّنْ، كَذَا) adalah bab yang paling sering membuat penulis & pembaca kitab gundul terpeleset! Rumus besarnya mencakup 3 sumbu: (1) Kesesuaian/kebalikan gender (Mudzakkar-Mu’annats) dengan melihat bentuk MUFRAD Ma’dud, (2) Bentuk Tamyiz/Ma’dud (Jamak Majrur, Mufrad Manshub, atau Mufrad Majrur), dan (3) Mabni vs Mu’rabnya bilangan.',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'ثلاثةٌ بالتاءِ قُل للعَشَرة في عَدِّ ما آحادُه مُذكَّرَة، وفي الضِّدِّ جَرِّدْ... وميّز العشرين للتسعينا بواحدٍ كأربعين حينا.',
        explanationId: 'Merumuskan aturan lengkap bilangan 1 sampai 1000+, bilangan bertingkat (فَاعِل seperti ثَانِي عَشَرَ), serta kaidah Syin pada عَشْر/عَشْرَة.',
        url: 'https://shamela.ws/book/11825/1280',
      },
      {
        bookName: 'Syarh at-Tashrih ‘ala at-Taudhih',
        author: 'Khalid al-Azhari (w. 905 H)',
        definitionAr: 'كم نوعان: استفهامية تمييزها مفرد منصوب، وخبرية للتكثير تمييزها مجرور مفردًا أو جمعًا بإضافتها إليه أو بـ«مِنْ».',
        explanationId: 'Membedakan secara tajam antara كَمِ الاستفهامية (bertanya jumlah) dan كَمِ الخبرية ("betapa banyaknya!").',
        url: 'https://shamela.ws/book/9985/1522',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap Bilangan Arab (1–1000+) & Kināyāt al-‘Adad (كَمْ، كَأَيِّنْ، كَذَا)',
      rows: [
        {
          category: '1–2 (وَاحِد، اِثْنَانِ)',
          ruleAr: 'يوافقان المعدود تذكيرًا وتأنيثًا (يعربان نعتًا بعده)',
          conditionId: 'Tidak butuh Tamyiz; langsung sebut bendanya atau jadikan Na’at.',
          exampleAr: 'إِلَٰهٌ وَاحِدٌ / اِمْرَأَتَانِ اثْنَتَانِ',
          noteId: 'اِثْنَانِ/اِثْنَتَانِ selalu Mu’rab seperti Mutsanna (dengan Alif saat Rafa’, Ya’ saat Nashab/Jar), bahkan di dalam ١٢!',
        },
        {
          category: '3–10 (ثَلَاثَة — عَشَرَة)',
          ruleAr: 'تخالف المعدود (بحسب مفرده!) + التمييز جمع مجرور بالإضافة',
          conditionId: 'PENTING: Tentukan gender dari MUFRAD-nya! «جُنَيْهَات» mufradnya جُنَيْه (Mudzakkar) → ثَلَاثَةُ جُنَيْهَاتٍ!',
          exampleAr: 'سَخَّرَهَا عَلَيْهِمْ سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ حُسُومًا',
          noteId: 'لَيَالٍ mufradnya لَيْلَة (Mu’annats) → سَبْعَ (tanpa ة); أَيَّامٍ mufradnya يَوْم (Mudzakkar) → ثَمَانِيَةَ (pakai ة)!',
        },
        {
          category: '11–12 (أَحَدَ عَشَرَ، اِثْنَا عَشَرَ)',
          ruleAr: 'الجزآن يوافقان المعدود + التمييز مفرد منصوب',
          conditionId: '11 Mabni atas Fathah kedua bagiannya (أَحَدَ عَشَرَ / إِحْدَى عَشْرَةَ); 12 bagian pertama Mu’rab Mutsanna (اِثْنَا/اِثْنَيْ) dan bagian kedua Mabni Fathah!',
          exampleAr: 'أَحَدَ عَشَرَ كَوْكَبًا / اثْنَتَا عَشْرَةَ عَيْنًا',
          noteId: 'Huruf ش pada عَشَرَ difathah untuk Mudzakkar dan disukun (عَشْرَةَ) untuk Mu’annats (dialek Hijaz).',
        },
        {
          category: '13–19 (ثَلَاثَةَ عَشَرَ — تِسْعَةَ عَشَرَ)',
          ruleAr: 'الجزء الأول يخالف، والثاني (عشر) يوافق + مبني على فتح الجزأين + مفرد منصوب',
          conditionId: 'Satuan berkebalikan dengan Ma’dud, puluhan (عشر) selaras dengan Ma’dud.',
          exampleAr: 'خَمْسَةَ عَشَرَ كِتَابًا / خَمْسَ عَشْرَةَ رِسَالَةً',
          noteId: 'Semua 13–19 Mabni atas Fathah kedua bagiannya di posisi Rafa’, Nashab, maupun Jar!',
        },
        {
          category: '20–99 (ألفاظ العقود والمعطوف) & 100 / 1000',
          ruleAr: '٢٠–٩٠ تلزم صورة واحدة (إعراب جمع المذكر) + مفرد منصوب | ١٠٠ و ١٠٠٠ + مفرد مجرور',
          conditionId: 'Pada 23–99, satuan ikut aturan 3–9 (berkebalikan), lalu و + ‘Uqud. Pada 100/1000 Tamyiznya Mufrad Majrur!',
          exampleAr: 'تِسْعٌ وَتِسْعُونَ نَعْجَةً / مِائَةُ جَلْدَةٍ / أَلْفِ شَهْرٍ',
          noteId: 'بِضْعُ/بِضْعَةُ (3 sampai 9) mengikuti persis aturan 3–9: «بِضْعَ سِنِينَ» (سَنَة Mu’annats → tanpa ة).',
        },
        {
          category: 'كَمْ الاستفهامية vs كَمْ الخبرية vs كَأَيِّنْ',
          ruleAr: 'كم الاستفهامية: مفرد منصوب (ويجوز جره إن سُبقت بحرف جر) | كم الخبرية: مفرد أو جمع مجرور | كأيّن: مجرور بـ«من»',
          conditionId: '«بِكَمْ دِرْهَمًا / دِرْهَمٍ اشْتَرَيْتَ؟» boleh keduanya! Sedangkan «كَمْ مِّن فِئَةٍ قَلِيلَةٍ» adalah Khabariyyah.',
          exampleAr: 'كَمْ كِتَابًا قَرَأْتَ؟ (استفهام) | كَمْ كِتَابٍ / كُتُبٍ قَرَأْتُ! (خبرية) | وَكَأَيِّن مِّن نَّبِيٍّ',
          noteId: 'كَمْ selalu memiliki Shadarah (di awal kalimat) dan I’rabnya mengikuti jawabannya!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Hukum Khusus Kata «ثَمَانِي» (Isim Manqush pada Bilangan 8 & 18)',
        detailId: 'Ketika dipakai untuk Mu’annats tanpa Idhafah («ثَمَانٍ»), Ya’-nya dibuang saat Rafa’ & Jar seperti قَاضٍ («مِنْ ثَمَانٍ / جَاءَتْ ثَمَانٍ»), namun muncul saat Nashab («رَأَيْتُ ثَمَانِيًا») dan saat Idhafah («ثَمَانِيَ بَنَاتٍ»).',
        exampleAr: 'حَضَرَتْ ثَمَانٍ مِنَ الطَّالِبَاتِ / ثَمَانِيَ عَشْرَةَ طَالِبَةً',
        tribeOrSource: 'Audah al-Masalik (٤/ ٢٦٠) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'ثَلَاثُ حَمَّامَاتٍ (tertipu akhiran ات lalu mengira Mu’annats!)',
        rightAr: 'ثَلَاثَةُ حَمَّامَاتٍ (karena Mufradnya حَمَّام = Mudzakkar!)',
        whyId: 'Aturan emas bilangan 3–10 & 13–19: SELALU kembalikan Ma’dud ke bentuk MUFRAD-nya dulu sebelum menentukan gender bilangan!',
      },
    ],
    gundulReadingTipId:
      'Saat membaca nomor halaman atau jilid/hadits di kitab gundul («في خمسة عشر موضعا» atau «كم من عالم»), cek 3 hal: angka 3–10 pasti diikuti Jamak Majrur, 11–99 pasti Mufrad Manshub, dan 100/1000 pasti Mufrad Majrur!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        pageLabel: '٤/ ٦١',
        url: 'https://shamela.ws/book/9904/1220',
        arabicText:
          'تثبت التاء في «ثلاثة» وما بعدها إلى «عشرة» إن كان المعدود بها مذكرًا، وتسقط إن كان مؤنثًا، والعبرة في التذكير والتأنيث بالمفرد لا بالجمع.',
        translationId:
          'Huruf Ta’ ditetapkan pada bilangan 3 hingga 10 jika bendanya Mudzakkar, dan digugurkan jika Mu’annats — dan patokan Mudzakkar-Mu’annatsnya adalah bentuk MUFRAD, bukan jamaknya.',
      },
    ],
  },

  'l2-tawabi-lanjut': {
    moduleId: 'l2-tawabi-lanjut',
    etymologyAndDefinitionId:
      'Pendalaman Tawabi’ Lanjutan (Na‘at Sababī, ‘Aṭaf Bayān, dan Rincian 4 Badal + I‘rab Halus) membedah konstruksi yang sangat sering muncul dalam teks tafsir dan kitab fikih klasik — seperti «مَرَرْتُ بِرَجُلٍ كَرِيمٍ أَبُوهُ» yang sepintas terlihat janggal karena sifatnya Mufrad meski Man’utnya Jamak!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'النعت السببي يرفع اسمًا ظاهرًا مشتملًا على ضمير المنعوت، فيتبع منعوته في الإعراب والتعريف والتنكير (٢ من ٥)، ويلزم الإفراد، ويطابق ما بعده تذكيرًا وتأنيثًا.',
        explanationId: 'Rumus paling penting di bab Na’at: Na’at Sababi selalu MUFRAD (seperti Fi’il di awal kalimat), ikut depan dalam I’rab & Ma’rifah/Nakirah, tapi ikut BELAKANG dalam gender!',
        url: 'https://shamela.ws/book/11825/940',
      },
      {
        bookName: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        author: 'Baha’uddin Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'كل ما جاز أن يكون عطف بيان جاز أن يكون بدلًا، إلا في مسألتين: نحو «يا غلامُ يَعْمُرُ» و«أنا الضاربُ الرجلِ زيدٍ».',
        explanationId: 'Menjelaskan 2 kasus langka di mana sebuah kata WAJIB di-i’rab ‘Athaf Bayan dan tidak sah jadi Badal!',
        url: 'https://shamela.ws/book/9904/900',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Na‘at Sababī vs ‘Aṭaf Bayān vs Badal + Kaidah Pengulangan ‘Āmil',
      rows: [
        {
          category: 'Na‘at Sababī (النعت السببي)',
          ruleAr: 'يتبع ما قبله في الإعراب والتعريف/التنكير | يلزم الإفراد | يتبع ما بعده في التذكير والتأنيث',
          conditionId: 'Kata setelahnya menjadi Fa’il/Na’ib Fa’il dari sifat tersebut dan wajib memuat Dhamir kembali ke Man’ut.',
          exampleAr: 'رَبَّنَا أَخْرِجْنَا مِنْ هَٰذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا',
          noteId: 'Perhatikan QS. An-Nisa’: 75! «الْقَرْيَةِ» Mu’annats, tapi sifatnya «الظَّالِمِ» Mudzakkar Mufrad karena ikut «أَهْلُهَا» (Mudzakkar)!',
        },
        {
          category: '‘Aṭaf Bayān vs Badal Kull min Kull',
          ruleAr: 'عطف البيان: جامد أشهر من متبوعه يوضحه (لا يقدر بتكرار العامل) | البدل: على نية تكرار العامل',
          conditionId: 'Wajib ‘Athaf Bayan (bukan Badal) pada «أَنَا الضَّارِبُ الرَّجُلِ زَيْدٍ» karena tidak boleh «أَنَا الضَّارِبُ زَيْدٍ» (Idhafah sifat ber-الـ ke alam tanpa الـ dilarang!).',
          exampleAr: 'أَقْسَمَ بِاللَّهِ أَبُو حَفْصٍ عُمَرُ / جَاءَ أَخُوكَ مُحَمَّدٌ',
          noteId: 'Di luar 2 pengecualian Ibnu Malik, keduanya boleh di-i’rab ‘Athaf Bayan atau Badal Muthabiq.',
        },
        {
          category: 'Badal dari Fi‘il & Badal dari Jumlah',
          ruleAr: 'يبدل الفعل من الفعل، والجملة من الجملة!',
          conditionId: 'Badal tidak terbatas pada Isim! Fi’il Majzum bisa jadi Badal dari Fi’il Majzum lainnya (QS. Al-Furqan: 68–69).',
          exampleAr: 'وَمَن يَفْعَلْ ذَٰلِكَ يَلْقَ أَثَامًا ۝ يُضَاعَفْ لَهُ الْعَذَابُ',
          noteId: 'يُضَاعَفْ adalah Badal Isytimal dari يَلْقَ sehingga ikut Majzum!',
        },
        {
          category: '‘Aṭaf pada Ḍamīr Marfū‘ Muttashil & Majrūr',
          ruleAr: 'العطف على ضمير الرفع المتصل يحسن فصله بضمير منفصل (أو فاصل) | العطف على المجرور يفضل إعادة الجار (بصريون)',
          conditionId: 'Contoh Al-Qur’an: «اسْكُنْ أَنتَ وَزَوْجُكَ الْجَنَّةَ» (أَنتَ adalah Taukid Lafzhi pemisah agar عطف زَوْجُكَ fasih!).',
          exampleAr: 'لَقَدْ كُنتُمْ أَنتُمْ وَآبَاؤُكُمْ فِي ضَلَالٍ مُّبِينٍ / فَقَالَ لَهَا وَلِلْأَرْضِ',
          noteId: 'Kufah & Ibnu Malik membolehkan ‘Athaf pada Dhamir Majrur tanpa mengulang Huruf Jar berdasarkan qira’at Hamzah: «وَالْأَرْحَامِ»!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Bolehkah Na‘at Sababī Dijamakkan Taksir Bila Fa’ilnya Jamak?',
        detailId: 'Jika Fa’il setelahnya Jamak («رِجَالٌ»), tetap Mufrad lebih fasih («مَرَرْتُ بِرَجُلٍ قَاعِدٍ غِلْمَانُهُ»), tetapi Jamak Taksir («قُعُودٍ غِلْمَانُهُ») juga fasih! Yang lemah hanyalah Jamak Salim («قَاعِدِينَ غِلْمَانُهُ» — dialek أَكَلُونِي الْبَرَاغِيثُ).',
        exampleAr: 'مَرَرْتُ بِرَجُلٍ كِرَامٍ آبَاؤُهُ (أو كَرِيمٍ آبَاؤُهُ)',
        tribeOrSource: 'Audah al-Masalik (٣/ ٣٠١) & Syarh al-Asymuni',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'هَٰذِهِ الْقَرْيَةُ الظَّالِمَةُ أَهْلُهَا (menyamakan gender Na’at Sababi dengan kata sebelumnya!)',
        rightAr: 'هَٰذِهِ الْقَرْيَةُ الظَّالِمُ أَهْلُهَا',
        whyId: 'Pada Na’at Sababi, gender mengikuti Fa’il di belakangnya (أَهْلُهَا = Mudzakkar), bukan Man’ut di depannya!',
      },
    ],
    gundulReadingTipId:
      'Jika di kitab tafsir/fikih menemukan kata sifat ber-الـ setelah kata Mu’annats tapi sifatnya Mudzakkar (seperti «المسألة المذكور حكمها»), itu PASTI Na’at Sababi! Kata «حُكْمُهَا» di belakangnya dibaca Rafa’ sebagai Na’ib Fa’il dari الْمَذْكُورِ!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٣/ ٣٠٠',
        url: 'https://shamela.ws/book/11825/940',
        arabicText:
          'النعت ضربان: حقيقي وهو الرافع لضمير المنعوت المستتر، وسببي وهو الرافع لظاهر مضاف إلى ضمير المنعوت؛ وحكم السببي أن يعطى حكم الفعل فيلزم الإفراد ويطابق مرفوعه تذكيرًا وتأنيثًا.',
        translationId:
          'Na’at ada dua: Haqiqi (merafa’kan dhamir mustatir Man’ut) dan Sababi (merafa’kan Isim Zhahir yang bersambung dhamir Man’ut). Hukum Sababi diperlakukan seperti Fi’il: selalu Mufrad dan menyesuaikan gender marfu’-nya.',
      },
    ],
  },

  'l2-nawashib-mudhmarah': {
    moduleId: 'l2-nawashib-mudhmarah',
    etymologyAndDefinitionId:
      'Salah satu rahasia terbesar perbedaan mazhab Bashrah vs Kufah dalam Fi’il Mudhari’ adalah penashaban oleh «أَنْ مُضْمَرَة» (An yang disembunyikan)! Menurut Bashrah, yang menashabkan setelah حَتَّى، لَامُ الْجُحُودِ، أَوْ، فَاءُ السَّبَبِيَّةِ، وَاوُ الْمَعِيَّةِ bukanlah huruf-huruf itu sendiri, melainkan «أَنْ» tersembunyi di belakangnya!',
    crossBookDefinitions: [
      {
        bookName: 'Syarh Qatr an-Nada',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'تُضمر «أنْ» وجوبًا في خمسة مواضع: بعد لام الجحود، وبعد «أو» بمعنى إلى أو إلّا، وبعد «حتى» الجارة، وبعد فاء السببية، وبعد واو المعية المسبوقتين بنفي محض أو طلب محض.',
        explanationId: 'Menghafal 5 tempat Wajib Idhmar An + 1 tempat Ja’iz Idhmar (setelah Lam Ta’lil & ‘Athaf pada Isim Khalish) menyelesaikan seluruh misteri Nashab Mudhari’!',
        url: 'https://shamela.ws/book/6970/65',
      },
      {
        bookName: 'Al-Inshaf fi Masa’il al-Khilaf',
        author: 'Ibnu al-Anbari (w. 577 H)',
        definitionAr: 'ذهب البصريون إلى أن النصب بعد فاء السببية وواو المعية بـ«أنْ» مضمرة وجوبًا، وذهب الكوفيون إلى أن النصب بالخلاف (الصرف)!',
        explanationId: 'Memperlihatkan perbedaan menarik Masalah 77–80: Kufah menyebutnya «Nashab bil-Khilaf» tanpa perlu menakdirkan أَنْ.',
        url: 'https://shamela.ws/book/7362/540',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap 5 Tempat Wajib Iḍmār «أَنْ» + 3 Syarat Ketat «إِذَنْ» + 8 Jenis Ṭalab',
      rows: [
        {
          category: '1. Lām al-Juḥūd (لام الجحود)',
          ruleAr: 'تُسبَق بـ «ما كانَ» أو «لم يَكُنْ» (كون منفي)',
          conditionId: 'Fungsinya menguatkan peniadaan secara ekstrem; Khabar Kana dibuang (تقديره: مُرِيدًا).',
          exampleAr: 'وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ وَأَنتَ فِيهِمْ',
          noteId: 'Beda dengan Lam Ta’lil (جِئْتُ لِأَتَعَلَّمَ / لِأَنْ أَتَعَلَّمَ) yang BOLEH menampakkan أَنْ!',
        },
        {
          category: '2. Ḥattā (حَتَّى بمعنى إِلَى أَنْ أو كَيْ)',
          ruleAr: 'تنصب بـ«أنْ» مضمرة وجوبًا بشرط أن يكون الفعل مستقبَلًا بالنسبة لما قبله',
          conditionId: 'Jika perbuatan terjadi saat sekarang (الحال) atau hikayat masa lalu, Mudhari’ setelah حَتَّى dibaca RAFA’ («مَرِضَ زَيْدٌ حَتَّى لَا يَرْجُونَهُ»)!',
          exampleAr: 'لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ',
          noteId: 'Pada QS. Al-Baqarah: 214 terdapat 2 qira’at: «حَتَّىٰ يَقُولَ» (Nashab: masa depan dari guncangan) dan «يَقُولُ» (Rafa’: hikayat hal)!',
        },
        {
          category: '3. Aw (أَوْ بمعنى إِلَى أَنْ atau إِلَّا أَنْ)',
          ruleAr: 'بمعنى «إلى أن» إن كان ما قبلها ينقضي شيئًا فشيئًا، وبمعنى «إلا أن» إن انقضى دفعةً',
          conditionId: 'Tidak bisa diganti «atau» biasa melainkan «sampai» atau «kecuali jika».',
          exampleAr: 'لَأَسْتَسْهِلَنَّ الصَّعْبَ أَوْ أُدْرِكَ الْمُنَى / يُقْتَلُ الْكَافِرُ أَوْ يُسْلِمَ',
          noteId: 'Bait syair paling terkenal di seluruh kitab Nahwu tentang أَوْ!',
        },
        {
          category: '4 & 5. Fā’ Sababiyyah & Wāw Ma‘iyyah',
          ruleAr: 'بشرط أن تُسبَقَا بنفي محض أو طلب محض (٨ أنواع: أمر، نهي، دعاء، استفهام، عرض، تحضيض، تمنّي، ترجّي)',
          conditionId: 'Nafi harus murni (tidak batal oleh إِلَّا); Thalab harus dengan lafazh Fi’il/huruf (bukan Isim Fi’il seperti صَهْ menurut mayoritas Bashrah).',
          exampleAr: 'لَا يُقْضَىٰ عَلَيْهِمْ فَيَمُوتُوا / لَا تَنْهَ عَنْ خُلُقٍ وَتَأْتِيَ مِثْلَهُ',
          noteId: 'Hafalkan bait 8 Thalab: «مُرْ وَادْعُ وَانْهَ وَسَلْ وَاعْرِضْ لِحَضِّهِمِ ۞ تَمَنَّ وَارْجُ كَذَاكَ النَّفْيُ قَدْ كَمَلَا»!',
        },
        {
          category: '3 Syarat Ketat «إِذَنْ» (Jika Terpenuhi → Nashab)',
          ruleAr: '١- مصدرة في صدر الجواب ٢- الفعل بعدها مستقبل ٣- لا فاصل بينهما (إلا القسم أو لا النافية)',
          conditionId: 'Contoh: «سَأَزُورُكَ» → jawab: «إِذَنْ أُكْرِمَكَ» (Nashab!). Jika di tengah («أَنَا إِذَنْ أُكْرِمُكَ») → wajib Rafa’!',
          exampleAr: 'إِذَنْ وَاللَّهِ نَرْمِيَهُمْ بِحَرْبٍ (القسم لا يضر!)',
          noteId: 'Jika ada yang berkata «أُحِبُّكَ», lalu dijawab «إِذَنْ أَظُنُّكَ صَادِقًا» → wajib RAFA’ karena bermakna sekarang (الحال), bukan masa depan!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Wajib Menampakkan «أَنْ» (إظهار أن وجوبًا) Setelah «لِـ + لَا النافية»!',
        detailId: 'Setelah Lam Ta’lil, menampakkan أَنْ hukumnya Ja’iz («لِأَعْلَمَ» / «لِأَنْ أَعْلَمَ»). TETAPI jika bertemu لَا Nafiyah di belakangnya, WAJIB ditampakkan lalu di-idghamkan menjadi «لِئَلَّا» (لِـ + أَنْ + لَا)!',
        exampleAr: 'لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ',
        tribeOrSource: 'Audah al-Masalik (٤/ ١٧٢) & Ta‘jil an-Nada',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'مَا تَأْتِينَا إِلَّا فَتُحَدِّثَنَا (menashabkan padahal Nafi sudah dibatalkan إِلَّا!)',
        rightAr: 'مَا تَأْتِينَا فَتُحَدِّثَنَا (Nafi Mahdh — Nashab) atau مَا تَأْتِينَا إِلَّا فَتُحَدِّثُنَا (Rafa’)',
        whyId: 'Syarat Fa’ Sababiyyah adalah Nafi Mahdh (peniadaan murni yang tidak dibatalkan oleh إِلَّا).',
      },
    ],
    gundulReadingTipId:
      'Hafalkan sinyal visual kitab gundul: ketemu «ما كان ... لـ + مضارع» atau «لم يكن ... لـ + مضارع» → 100% Lam Juhud (wajib Fathah / hapus Nun)! Ketemu «لا تفعل ... فـ + مضارع» → cek apakah sebab-akibat (Fa’ Sababiyyah → Nashab)!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Qatr an-Nada',
        pageLabel: 'ص ٧٢',
        url: 'https://shamela.ws/book/6970/65',
        arabicText:
          'وإنما وجب إضمار «أنْ» بعد لام الجحود وحتى والفاء والواو وأو لأنهم أجروا هذه الحروف مجرى العوض، ولا يُجمع بين العوض والمعوَّض منه.',
        translationId:
          'Alasan wajibnya menyembunyikan «an» setelah Lam Juhud, Hatta, Fa’, Wawu, dan Aw adalah karena orang Arab menjadikan huruf-huruf itu sebagai pengganti, sementara pengganti dan yang diganti tidak boleh dikumpulkan bersamaan.',
      },
    ],
    extraSentences: [
      {
        id: 'l2-nawashib-q-anfal33',
        titleId: 'QS. Al-Anfal: 33 — Lam al-Juhud Menashabkan Mudhari’ dengan An Mudhmarah',
        sourceType: 'quran',
        sourceLabel: 'QS. Al-Anfal: 33 (Terverifikasi Tafsir MCP)',
        sourceUrl: 'https://shamela.ws/book/6970/65',
        fullArabic: 'وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ وَأَنتَ فِيهِمْ',
        translationId: 'Dan Allah sekali-kali tidak akan mengazab mereka, sedang engkau berada di antara mereka.',
        structureType: 'Kaun Manfi + Lam al-Juhud + Jumlah Haliyyah',
        words: [
          {
            id: 'w1',
            arabic: 'وَمَا',
            gundul: 'وما',
            transliteration: 'wa mā',
            meaningId: 'Dan tidaklah',
            wordType: 'harf',
            roleAr: 'واو الاستئناف/العطف + ما النافية',
            roleId: 'Huruf Nafi (Pembentuk Kaun Manfi)',
            irabCase: 'mabni',
            signAr: 'مبني على السكون',
            signId: 'Mabni Sukun',
            irabFullAr: 'الْوَاوُ حَرْفُ عَطْفٍ، وَمَا حَرْفُ نَفْيٍ مَبْنِيٌّ عَلَى السُّكُونِ',
            explanationId: 'Bersama كَانَ membentuk Kaun Manfi sebagai syarat mutlak Lam al-Juhud.',
          },
          {
            id: 'w2',
            arabic: 'كَانَ',
            gundul: 'كان',
            transliteration: 'kāna',
            meaningId: 'adalah',
            wordType: 'fiil',
            roleAr: 'فعل ماض ناقص',
            roleId: 'Fi’il Madhi Naqish',
            irabCase: 'mabni',
            signAr: 'مبني على الفتح',
            signId: 'Mabni Fathah',
            irabFullAr: 'فِعْلٌ مَاضٍ نَاقِصٌ مَبْنِيٌّ عَلَى الْفَتْحِ',
            explanationId: 'Merafa’kan Lafzhul Jalalah dan Khabarnya dibuang (تقديره: مُرِيدًا).',
          },
          {
            id: 'w3',
            arabic: 'اللَّهُ',
            gundul: 'الله',
            transliteration: 'Allāhu',
            meaningId: 'Allah',
            wordType: 'isim',
            roleAr: 'لفظ الجلالة اسم كان مرفوع',
            roleId: 'Isim Kana (Marfu’)',
            irabCase: 'rafa',
            signAr: 'الضمة الظاهرة',
            signId: 'Dhammah Zhahirah',
            amilId: 'w2',
            amilExplanation: 'Dirafa’kan oleh كَانَ',
            irabFullAr: 'لَفْظُ الْجَلَالَةِ اسْمُ كَانَ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ',
            explanationId: 'Subjek dari kalimat Kaun Manfi.',
          },
          {
            id: 'w4',
            arabic: 'لِيُعَذِّبَهُمْ',
            gundul: 'ليعذبهم',
            transliteration: 'li-yu‘adzdzibahum',
            meaningId: 'untuk mengazab mereka',
            wordType: 'fiil',
            roleAr: 'لام الجحود + فعل مضارع منصوب بأن مضمرة وجوبًا',
            roleId: 'Lam Juhud + Mudhari’ Manshub (An Mudhmarah)',
            irabCase: 'nashab',
            signAr: 'الفتحة الظاهرة (على الباء)',
            signId: 'Fathah Zhahirah karena An Mudhmarah Wajib',
            amilId: 'w4',
            amilExplanation: 'Dinashabkan oleh أَنْ tersembunyi wajib setelah Lam Juhud',
            irabFullAr: 'اللَّامُ لَامُ الْجُحُودِ، وَيُعَذِّبَ فِعْلٌ مُضَارِعٌ مَنْصُوبٌ بِأَنْ مُضْمَرَةٍ وُجُوبًا، وَهُمْ مَفْعُولٌ بِهِ',
            explanationId: 'Jar-Majrur dari Mashdar Mu’awwal (لِلتَّعْذِيبِ) muta’allaq pada Khabar Kana yang dibuang (مُرِيدًا).',
          },
          {
            id: 'w5',
            arabic: 'وَأَنتَ',
            gundul: 'وانت',
            transliteration: 'wa anta',
            meaningId: 'sedangkan engkau',
            wordType: 'isim',
            roleAr: 'واو الحال + ضمير مبتدأ',
            roleId: 'Wawu Hal + Mubtada’',
            irabCase: 'rafa',
            signAr: 'مبني على الفتح في محل رفع',
            signId: 'Mabni Fathah di posisi Rafa’',
            irabFullAr: 'الْوَاوُ حَالِيَّةٌ، وَأَنْتَ ضَمِيرٌ مُنْفَصِلٌ مَبْنِيٌّ فِي مَحَلِّ رَفْعِ مُبْتَدَأٍ',
            explanationId: 'Membuka Jumlah Haliyyah yang menjelaskan kondisi keamanan umat saat Nabi masih berada di tengah mereka.',
          },
          {
            id: 'w6',
            arabic: 'فِيهِمْ',
            gundul: 'فيهم',
            transliteration: 'fīhim',
            meaningId: 'di tengah mereka',
            wordType: 'harf',
            roleAr: 'جار ومجرور خبر المبتدأ',
            roleId: 'Syibh Jumlah Khabar (Jumlahnya di posisi Nashab Hal)',
            irabCase: 'jar',
            signAr: 'شبه الجملة في محل رفع خبر، وجملة (وأنت فيهم) في محل نصب حال',
            signId: 'Khabar dari أَنْتَ; seluruh jumlahnya Hal',
            irabFullAr: 'فِي حَرْفُ جَرٍّ، وَهُمْ ضَمِيرٌ فِي مَحَلِّ جَرٍّ، وَشِبْهُ الْجُمْلَةِ خَبَرٌ، وَالْجُمْلَةُ فِي مَحَلِّ نَصْبِ حَالٍ',
            explanationId: 'Satu ayat pendek memuat sekaligus Kaun Manfi, Lam Juhud, An Mudhmarah, dan Jumlah Haliyyah!',
          },
        ],
      },
    ],
  },

  'l2-syarth-fa-jaza': {
    moduleId: 'l2-syarth-fa-jaza',
    etymologyAndDefinitionId:
      'Bab Syarṭ & Jawāb Syarṭ (أَدَوَاتُ الشَّرْطِ الْجَازِمَةُ وَاقْتِرَانُ الْجَوَابِ بِالْفَاءِ) adalah arsitektur kalimat bersyarat («jika A, maka B») dalam bahasa Arab. Meliputi 12 Adawat Jazimah (2 Huruf + 10 Isim), 7 kondisi Wajib Fa’ Jaza’ (atau Idza Fuja’iyyah!), Jazm Jawab Thalab, serta hukum ‘Athaf pada Jawab Syarth.',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'أدوات الشرط الجازمة لفعلين إحدى عشرة (أو اثنتا عشرة بإذما): حرفان (إنْ، إذما على الصحيح) والباقي أسماء (مَنْ، ما، مهما، متى، أيان، أين، أنى، حيثما، كيفما عند الكوفيين، أيّ).',
        explanationId: 'Menegaskan bahwa seluruh Isim Syarth Mabni KECUALI «أَيٌّ» yang Mu’rab dan selalu Mudhaf!',
        url: 'https://shamela.ws/book/11825/1200',
      },
      {
        bookName: 'Syarh at-Tashrih ‘ala at-Taudhih',
        author: 'Khalid al-Azhari (w. 905 H)',
        definitionAr: 'إذا الفجائية قد تقع في المجازاة سادةً مسدّ الفاء في الجملة الاسمية المثبتة، كقوله تعالى: ﴿وَإِن تُصِبْهُمْ سَيِّئَةٌ بِمَا قَدَّمَتْ أَيْدِيهِمْ إِذَا هُمْ يَقْنَطُونَ﴾.',
        explanationId: 'Menjelaskan peran «إِذَا الفجائية» sebagai pengganti sah Fa’ Jaza’ khusus pada Jumlah Ismiyyah positif!',
        url: 'https://shamela.ws/book/9985/1161',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 7 Kondisi Wajib Fā’ Jazā’ (Bait Emas!) + I‘rāb Jawāb Ṭalab & ‘Aṭaf pada Jawab',
      rows: [
        {
          category: 'Bait Hafalan 7 Wajib Fā’ Jazā’',
          ruleAr: 'اسْمِيَّةٌ طَلَبِيَّةٌ وَبِجَامِدٍ ۞ وَبِمَا وَلَنْ وَبِقَدْ وَبِالتَّسْوِيفِ',
          conditionId: 'Jika Jawab Syarth tidak layak dijadikan Fi’il Syarth — yaitu salah satu dari 7 hal ini — WAJIB ditempeli Fa’ Jaza’ (dan seluruh jumlahnya «في محل جزم»)!',
          exampleAr: 'إِن يَمسَسْكَ بِخَيْرٍ فَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
          noteId: '7 kondisi: (1) Ismiyyah, (2) Thalabiyyah (Amr/Nahyi/Istifham), (3) Fi’il Jamid (عسى/ليس/نعم/بئس), (4) مَا, (5) لَنْ, (6) قَدْ, (7) سَـ / سَوْفَ.',
        },
        {
          category: 'Pengganti Fā’ Jazā’: إِذَا الْفُجَائِيَّة',
          ruleAr: 'تخلف الفاء في الجملة الاسمية المثبتة غير الطلبية',
          conditionId: 'Hanya boleh menggantikan Fa’ bila Jawabnya Jumlah Ismiyyah yang positif dan bukan doa/perintah.',
          exampleAr: 'وَإِن تُصِبْهُمْ سَيِّئَةٌ... إِذَا هُمْ يَقْنَطُونَ',
          noteId: 'Di QS. Al-Anbiya’: 97 keduanya digabung «فَإِذَا هِيَ شَاخِصَةٌ» untuk penguatan ganda (Az-Zamakhsyari).',
        },
        {
          category: 'Jazm Jawāb aṭ-Ṭalab (tanpa Adat Syarth!)',
          ruleAr: 'فعل مضارع مجزوم في جواب الأمر/النهي بشرط قصد الجزاء وصحة تقدير «إنْ»',
          conditionId: 'Khusus setelah Nahyi («لَا تَدْنُ مِنَ الْأَسَدِ تَسْلَمْ» — Jazm!), syarat Bashrah: harus bermakna hal baik yang masuk akal bila ditakdirkan «إِلَّا تَفْعَلْ» (sehingga «لَا تَدْنُ مِنَ الْأَسَدِ يَأْكُلُكَ» wajib RAFA’, bukan Jazm!).',
          exampleAr: 'قُلْ تَعَالَوْا أَتْلُ مَا حَرَّمَ رَبُّكُمْ (أَتْلُ: مجزوم بحذف الواو!)',
          noteId: 'Perhatikan «أَتْلُ» (QS. Al-An’am: 151) dan «ادْعُونِي أَسْتَجِبْ لَكُمْ» (QS. Ghafir: 60)!',
        },
        {
          category: '‘Aṭaf Fi‘il Muḍāri‘ di Tengah / Akhir Syarṭ',
          ruleAr: 'بعد تمام الجواب: يجوز الجزم والرفع والنصب! | بين الشرط والجواب: الجزم أو النصب فقط!',
          conditionId: 'Contoh terkenal QS. Al-Baqarah: 284 «وَإِن تُبْدُوا مَا فِي أَنفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُم بِهِ اللَّهُ فَيَغْفِرُ / فَيَغْفِرْ» (qira’at Rafa’ & Jazm, bahkan Ibnu ‘Abbas membaca Nashab فَيَغْفِرَ!).',
          exampleAr: 'إِن تَجْتَهِدْ تَنْجَحْ وَتُكَرَّمْ / وَتُكَرَّمُ / وَتُكَرَّمَ',
          noteId: 'Pengetahuan ini langsung memecahkan teka-teki perbedaan harakat dalam berbagai Qira’at Al-Qur’an!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Berkumpulnya Sumpah (القَسَم) dan Syarṭ (الشَّرْط) dalam Satu Kalimat!',
        detailId: 'Kaidah emas Audah al-Masalik: «الْجَوَابُ لِلسَّابِقِ مِنْهُمَا!» (Jawab milik siapa yang datang LEBIH DULU), KECUALI jika didahului sesuatu yang butuh Khabar (seperti Mubtada’/Inna), maka Syarth selalu diutamakan! Contoh: «وَاللَّهِ إِنْ قُمْتَ لَأَقُومَنَّ» (Qasam dulu → Jawab Qasam!); «إِنْ قُمْتَ وَاللَّهِ أَقُمْ» (Syarth dulu → Jawab Syarth!).',
        exampleAr: 'لَئِنْ أُخْرِجُوا لَا يَخْرُجُونَ مَعَهُمْ (اللام موطئة للقسم فالجواب للقسم!)',
        tribeOrSource: 'Audah al-Masalik (٤/ ٢١٨) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'مَنْ يَجْتَهِدْ فَسَيَنْجَحْ (menjazmkan Fi’il setelah Fa’ + Sin!)',
        rightAr: 'مَنْ يَجْتَهِدْ فَسَيَنْجَحُ (يَنْجَحُ Marfu’! Yang Majzum adalah MAHALL seluruh jumlahnya!)',
        whyId: 'Huruf سَـ / سَوْفَ mencegah Jazm masuk ke lafazh Fi’il; Fi’ilnya tetap Marfu’ dengan Dhammah, sementara jumlah «فَسَيَنْجَحُ» secara utuh «في محل جزم جواب الشرط».',
      },
    ],
    gundulReadingTipId:
      'Setiap melihat kalimat «إن ... فـ ...» atau «من ... فـ ...» di kitab kuning, langsung cek apakah setelah Fa’ ada قَدْ/سَـ/لَنْ/Jumlah Ismiyyah: jika iya, JANGAN baca Sukun Fi’il di belakangnya — baca Marfu’ (atau Manshub setelah لَنْ) karena yang Majzum hanyalah mahall kalimatnya!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh at-Tashrih ‘ala at-Taudhih',
        pageLabel: '٢/ ٤٠٧',
        url: 'https://shamela.ws/book/9985/1161',
        arabicText:
          'قال الزمخشري في قوله تعالى ﴿فَإِذَا هِيَ شَاخِصَةٌ أَبْصَارُ الَّذِينَ كَفَرُوا﴾: «إذا» هذه هي الفجائية، وقد تقع في المجازاة سادةً مسدّ الفاء، فإذا جاءت الفاء معها تعاونتا على وصل الجزاء فيتأكد.',
        translationId:
          'Az-Zamakhsyari berkata tentang QS. Al-Anbiya’: 97: «Idza» ini adalah Fuja’iyyah, ia bisa menempati posisi Fa’ pada kalimat Syarth; dan bila keduanya bergabung bersama, keduanya saling menguatkan sambungan Jawab.',
      },
    ],
  },
};
