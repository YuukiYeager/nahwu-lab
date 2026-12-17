import type { ModuleDeepStudy } from '../types/nahwu';

export const DEEP_LEVEL_3: Record<string, ModuleDeepStudy> = {
  'l3-isytighal-tanazu': {
    moduleId: 'l3-isytighal-tanazu',
    etymologyAndDefinitionId:
      'Dua bab paling strategis di tingkat lanjut Audah al-Masalik Jilid 2: (1) Isytighāl (الِاشْتِغَال) — ketika sebuah Isim maju di depan, lalu Fi’il di belakangnya «sibuk» menashabkan Dhamir yang kembali kepada Isim tadi (mis. «زَيْدًا ضَرَبْتُهُ»); dan (2) Tanāzu‘ (التَّنَازُعُ فِي الْعَمَلِ) — ketika dua Fi’il/Syibh Fi’il saling «berebut» satu Ma’mul di belakangnya (mis. «آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا»)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'باب التنازع في العمل: حقيقته أن يتقدم فعلان متصرفان أو اسمان يشبهانهما أو مختلفان، ويتأخر عنهما معمول غير سببي مرفوع، وهو مطلوب لكل منهما من حيث المعنى.',
        explanationId: 'Mendefinisikan hakikat Tanazu’ secara teliti serta mencontohkan langsung dari Al-Qur’an: QS. Al-Kahfi: 96 dan QS. Al-Haqqah: 19 («هَاؤُمُ اقْرَءُوا كِتَابِيَهْ»).',
        url: 'https://shamela.ws/book/11825/534',
      },
      {
        bookName: 'Syarh al-Kafiyah asy-Syafiyah',
        author: 'Imam Ibnu Malik (w. 672 H)',
        definitionAr: 'وإن تلا السابق ما بالابتدا يختص فالرفع التزمه أبدا، كذا إذا الفعل تلا ما لا يرد ما قبل معمولًا لما بعد وجد.',
        explanationId: 'Merumuskan 5 hukum Isim Masghul ‘Anhu: Wajib Nashab, Wajib Rafa’, Rajih Nashab, Rajih Rafa’, dan Sama Kuat (Istiwa’).',
        url: 'https://shamela.ws/book/12024/619',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 5 Hukum I‘rāb Isytighāl + Mekanisme Tanāzu‘ (Bashrah vs Kufah)',
      rows: [
        {
          category: '1. Wajib Nashab (Isytighāl)',
          ruleAr: 'إذا وقع الاسم بعد أداة تختص بالفعل (أدوات الشرط، التحضيض هَلَّا/لَوْلَا، الاستفهام بغير الهمزة)',
          conditionId: 'Isim tidak boleh menjadi Mubtada’ setelah إِنْ/هَلَّا, maka wajib dinashabkan oleh Fi’il mahdzuf yang ditafsirkan Fi’il sesudahnya!',
          exampleAr: 'إِنْ زَيْدًا لَقِيتَهُ فَأَكْرِمْهُ / هَلَّا عِلْمًا طَلَبْتَهُ',
          noteId: 'Fi’il yang tampak (لَقِيتَهُ) berstatus Jumlah Mufassirah (لا محل لها من الإعراب)!',
        },
        {
          category: '2. Wajib Rafa‘ (Isytighāl)',
          ruleAr: 'بعد «إذا» الفجائية، أو إذا فَصَل بين الاسم والفعل ما له الصدارة (استفهام، شرط، ما النافية، ليتما...)',
          conditionId: 'Penghalang (حاجز الصدارة) mencegah Fi’il di belakang menafsirkan penashab di depan, sehingga Isim wajib Marfu’ sebagai Mubtada’!',
          exampleAr: 'خَرَجْتُ فَإِذَا زَيْدٌ يَضْرِبُهُ عَمْرٌو / زَيْدٌ هَلْ أَكْرَمْتَهُ؟',
          noteId: 'Diringkas Ibnu Malik: «مَا لَا يَرِدْ مَا قَبْلُ مَعْمُولًا لِمَا بَعْدُ».',
        },
        {
          category: '3. Rājiḥ Nashab (Lebih Unggul Nashab)',
          ruleAr: 'قبل فعل طلب (أمر/نهي/دعاء)، أو بعد همزة الاستفهام/نفي/عطف على فعلية، أو «حَيْثُ»',
          conditionId: 'Dalam QS. Al-Qamar: 49 «إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ» dan «وَالسَّارِقُ وَالسَّارِقَةُ» — bandingkan bacaan Nashab vs Rafa’!',
          exampleAr: 'زَيْدًا أَكْرِمْهُ / أَزَيْدًا ضَرَبْتَهُ؟ / وَالْقَمَرَ قَدَّرْنَاهُ مَنَازِلَ',
          noteId: 'Pada QS. Yasin: 39 ada 2 Qira’at mutawatir: «وَالْقَمَرَ» (Nashab Isytighal — jumhur) dan «وَالْقَمَرُ» (Rafa’ Mubtada’ — Nafi’/Ibnu Katsir/Abu ‘Amr)!',
        },
        {
          category: '4 & 5. Rājiḥ Rafa‘ vs Istiwā’',
          ruleAr: 'الراجح الرفع: إذا تجرد الاسم من أي مرجح للنصب | الاستواء: إذا عُطف على جملة ذات وجهين (اسمية خبرها فعلية)',
          conditionId: 'Contoh Rajih Rafa’: «زَيْدٌ ضَرَبْتُهُ». Contoh Istiwa’: «زَيْدٌ قَامَ وَعَمْرٌو/عَمْرًا أَكْرَمْتُهُ».',
          exampleAr: 'جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا (رفع) / جَنَّاتِ عَدْنٍ (قراءة شاذة بالنصب)',
          noteId: 'Ini menjelaskan rahasia perbedaan harakat di puluhan ayat Al-Qur’an!',
        },
        {
          category: 'Tanāzu‘: Bashrah (Amil 2) vs Kufah (Amil 1)',
          ruleAr: 'البصريون يختارون إعمال الثاني لقربه | الكوفيون يختارون إعمال الأول لسبقه',
          conditionId: 'Amil yang tidak beramal pada Isim Zhahir (المُهمَل) tetap butuh Dhamir (jika ‘Umdah/Fa’il) sesuai aturan Idhmar Qabla dz-Dzikr!',
          exampleAr: 'آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا (إعمال الثاني: قِطْرًا مفعول أُفْرِغْ، وحُذف مفعول آتُونِي)',
          noteId: 'Jika yang diabaikan adalah Amil ke-1 dan butuh Fa’il, Dhamirnya wajib dimunculkan: «يُحْسِنَانِ وَيُسِيءُ ابْنَاكَ»!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Hukum Khusus Isytighāl dengan Sababi («زَيْدًا ضَرَبْتُ أَخَاهُ»)',
        detailId: 'Isytighal tetap berlaku meskipun Dhamirnya tidak langsung menjadi Maf’ul, melainkan menempel pada kata lain (Sababi) atau Huruf Jar («زَيْدًا مَرَرْتُ بِهِ» → تقديره: جَاوَزْتُ زَيْدًا مَرَرْتُ بِهِ)!',
        exampleAr: 'زَيْدًا مَرَرْتُ بِغُلَامِهِ (= أَهَنْتُ/لَابَسْتُ زَيْدًا مَرَرْتُ بِغُلَامِهِ)',
        tribeOrSource: 'Audah al-Masalik (٢/ ١٤١) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira «زَيْدًا» pada «زَيْدًا ضَرَبْتُهُ» adalah Maf’ul Muqaddam dari ضَرَبْتُ',
        rightAr: 'ضَرَبْتُ sudah sibuk dengan هُ! Maka زَيْدًا dinashabkan oleh Fi’il tersembunyi (ضَرَبْتُ زَيْدًا ضَرَبْتُهُ).',
        whyId: 'Satu Fi’il muta’addi ke satu objek tidak boleh menashabkan dua objek (زَيْدًا dan هُ) sekaligus!',
      },
    ],
    gundulReadingTipId:
      'Setiap melihat Isim di awal ayat/kalimat diikuti Fi’il yang punya Dhamir kembali padanya (contoh: «وَأَمَّا ثَمُودُ فَهَدَيْنَاهُمْ» vs qira’at «ثَمُودَ»), langsung aktifkan radar ISYTIGHAL — ini kunci memahami 100+ qira’at dan ibarat kitab tafsir!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٢/ ١٦٧–١٦٨',
        url: 'https://shamela.ws/book/11825/534',
        arabicText:
          'هذا باب التنازع في العمل، ويسمى أيضا باب الإعمال؛ وحقيقته: أن يتقدم فعلان متصرفان أو اسمان يشبهانهما أو فعل متصرف واسم يشبهه، ويتأخر عنهما معمول غير سببي مرفوع، وهو مطلوب لكل منهما من حيث المعنى؛ مثال الفعلين ﴿آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا﴾ ومثال المختلفين ﴿هَاؤُمُ اقْرَءُوا كِتَابِيَهْ﴾.',
        translationId:
          'Bab Tanazu’ (disebut juga bab I’mal): hakikatnya didahului dua fi’il mutasharrif, atau dua isim serupa fi’il, atau campuran keduanya, lalu diakhirkan satu ma’mul yang dituntut keduanya dari sisi makna — seperti QS. Al-Kahfi: 96 dan Al-Haqqah: 19.',
      },
    ],
  },

  'l3-mamnu-sharf': {
    moduleId: 'l3-mamnu-sharf',
    etymologyAndDefinitionId:
      'Al-Mamnū‘ min aṣ-Ṣarf (الْمَمْنُوعُ مِنَ الصَّرْفِ / غير المنصرف) adalah Isim Mu’rab yang dilarang menerima Tanwin dan dijarkan dengan Fathah karena menyerupai Fi’il (memiliki 2 ‘Illat cabang — satu lafazh & satu makna — atau 1 ‘Illat kuat yang menduduki tempat 2 ‘Illat)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'الصرفُ تنوينٌ أتى مبينًا معنى به يكون الاسم أمكنا؛ ويُمنع الاسم من الصرف لعلة واحدة تقوم مقام علتين (ألف التأنيث، صيغة منتهى الجموع) أو لعلتين (العلمية + ٦، أو الوصفية + ٣).',
        explanationId: 'Mengelompokkan 9 ‘Illat terkenal dalam bait: «اِجْمَعْ وَزِنْ عَادِلًا أَنِّثْ بِمَعْرِفَةٍ ۞ رَكِّبْ وَزِدْ عُجْمَةً فَالْوَصْفُ قَدْ كَمُلَا»!',
        url: 'https://shamela.ws/book/11825/1140',
      },
      {
        bookName: 'Al-Inshaf fi Masa’il al-Khilaf',
        author: 'Ibnu al-Anbari (w. 577 H)',
        definitionAr: 'ذهب البصريون إلى أنه لا يجوز صرف «أفعل منك» في الضرورة إلا للضرورة الشعرية، وخالفهم الكوفيون في جواز صرف ما لا ينصرف مطلقًا للضرورة وبعضهم في السعة.',
        explanationId: 'Membahas batas-batas diperbolehkannya mentanwin Isim Mamnu’ min ash-Sharf dalam syair (seperti qira’at «سَلَاسِلَا وَأَغْلَالًا»).',
        url: 'https://shamela.ws/book/7362/340',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Komplet 9 ‘Illat Mamnū‘ min aṣ-Ṣarf (1 ‘Illat Kuat vs 2 ‘Illat) + 2 Syarat Batalnya',
      rows: [
        {
          category: '1 ‘Illat = 2 ‘Illat (Cukup Sendirian!)',
          ruleAr: '١- ألف التأنيث المقصورة (سَلْمَى، ذِكْرَى، مَرْضَى) أو الممدودة (صَحْرَاء، عُلَمَاء) | ٢- صيغة منتهى الجموع (مَفَاعِل / مَفَاعِيل)',
          conditionId: 'Shighah Muntaha al-Jumu’: setiap Jamak Taksir yang setelah Alif-nya ada 2 huruf (مَسَاجِد) atau 3 huruf dengan tengahnya Ya’ sukun (مَصَابِيح)! Jika tengahnya berharakat (فَلَاسِفَة، صَيَاقِلَة) → MUNSHARIF!',
          exampleAr: 'مَسَاجِدَ، مَفَاتِيحَ، صَحْرَاءَ، بُشْرَىٰ، عُلَمَاءُ',
          noteId: 'Khusus Manqush pada Muntaha Jumu’ (جَوَارٍ، غَوَاشٍ): di Rafa’ & Jar ditanwin ‘Iwadh (جَوَارٍ) tapi Nashab tetap tanpa tanwin (جَوَارِيَ)!',
        },
        {
          category: '‘Alamiyyah (Nama) + 6 ‘Illat Cabang',
          ruleAr: 'التأنيث (فَاطِمَة، حَمْزَة، زَيْنَب) | العُجمة فوق ٣ أحرف (إِبْرَاهِيم) | التركيب المزجي (بَعْلَبَكّ) | زيادة الألف والنون (عُثْمَان) | وزن الفعل (أَحْمَد، يَزِيد) | العدل (عُمَر، زُفَر)',
          conditionId: 'PERHATIAN ‘Ujmah & Ta’nits 3 huruf tengah sukun! Nama nabi 3 huruf tengah sukun (نُوحٌ، لُوطٌ، هُودٌ) MUNSHARIF! Nama wanita 3 huruf tengah sukun (هِنْدٌ / هِنْدُ، مِصْرُ / مِصْرٌ) BOLEH dua wajah!',
          exampleAr: 'إِبْرَاهِيمَ، إِسْمَاعِيلَ، يَعْقُوبَ، عُمَرَ، حَضْرَمَوْتَ، أَحْمَدَ',
          noteId: '6 nama Nabi yang Munsharif (dirangkai «صِنْ شَمْلَهُ»): صَالِح، نُوح، شُعَيْب، مُحَمَّد، لُوط، هُود!',
        },
        {
          category: 'Waṣfiyyah (Sifat) + 3 ‘Illat Cabang',
          ruleAr: 'وزن أَفْعَل (مؤنثه فَعْلَاء أو فُعْلَى لا بالتاء!) | زيادة الألف والنون (فَعْلَان مؤنثه فَعْلَى: عَطْشَان/عَطْشَى) | العدل (مَثْنَى، ثُلَاث، رُبَاع، أُخَر)',
          conditionId: 'Sifat «أَرْمَل» (duda) karena Mu’annatsnya pakai ة (أَرْمَلَة) → tetap MUNSHARIF! Sifat «سَيْفَان» (tinggi kurus) Mu’annatsnya سَيْفَانَة → tetap MUNSHARIF!',
          exampleAr: 'أَحْسَنَ، أَخْضَرَ، غَضْبَانَ، مَثْنَىٰ وَثُلَاثَ وَرُبَاعَ، أَيَّامٍ أُخَرَ',
          noteId: '«أُخَرَ» adalah jamak dari أُخْرَى (Mu’annats dari آخَر) — Mamnu’ karena Washfiyyah + ‘Adl (dari الْأُخَر)!',
        },
        {
          category: '2 Kondisi Batalnya Jar Fathah (Kembali Kasrah!)',
          ruleAr: 'إذا اقترن بـ«ألـ» أو أُضيفَ → يُجَرّ بالكسرة الظاهرة!',
          conditionId: 'Begitu diberi الـ atau menjadi Mudhaf, kemiripan dengan Fi’il gugur total!',
          exampleAr: 'وَأَنتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ / لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ',
          noteId: 'Lihat QS. At-Tin: 4: «أَحْسَنِ» pakai Kasrah karena Mudhaf ke «تَقْوِيمٍ»! Bandingkan QS. An-Nisa’: 86: «بِأَحْسَنَ مِنْهَا» (Fathah!).',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Kapan «أَشْيَاءُ» Mamnū‘ min aṣ-Ṣarf? (3 Pendapat Besar: Sibawayh vs Al-Akhfasy vs Al-Farra’)',
        detailId: 'Mengapa «لَا تَسْأَلُوا عَنْ أَشْيَاءَ» dibaca Fathah padahal terlihat seperti أَفْعَال («أَبْنَاءٍ»)? Sibawayh menjelaskan asalnya «شَيْئَاءُ» (pola فَعْلَاء dengan Alif Ta’nits Mamdudah) lalu Hamzah pertama dipindah ke depan (Qalb Makani) menjadi أَشْيَاءُ (pola لَفْعَاءُ)!',
        exampleAr: 'لَا تَسْأَلُوا عَنْ أَشْيَاءَ إِن تُبْدَ لَكُمْ تَسُؤْكُمْ',
        tribeOrSource: 'Al-Kitab Sibawayh & Al-Inshaf (Masalah 114)',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'مَرَرْتُ بِأَحْمَدٍ / فِي مَسَاجِدٍ كَثِيرَةٍ',
        rightAr: 'مَرَرْتُ بِأَحْمَدَ / فِي مَسَاجِدَ كَثِيرَةٍ',
        whyId: 'أَحْمَدَ (‘Alamiyyah + Wazn Fi’il) dan مَسَاجِدَ (Shighah Muntaha al-Jumu’) dilarang tanwin dan dijarkan dengan Fathah!',
      },
      {
        wrongAr: 'فِي أَفْضَلَ حَالٍ (memfathahkan padahal Mudhaf!)',
        rightAr: 'فِي أَفْضَلِ حَالٍ (wajib Kasrah karena di-idhafahkan!)',
        whyId: 'Idhafah membatalkan hukum Jar Fathah pada semua Isim Mamnu’ min ash-Sharf.',
      },
    ],
    gundulReadingTipId:
      'Setiap kali membaca sanad hadits gundul («عن عمر عن عائشة عن إبراهيم عن يزيد عن عثمان عن إسحاق عن طلحة عن حمزة») — hampir seluruh nama itu Mamnu’ min ash-Sharf! Jangan pernah bunyikan kasrah atau tanwin di ujungnya: baca «عَنْ عُمَرَ... عَنْ عَائِشَةَ... عَنْ إِبْرَاهِيمَ»!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        pageLabel: '٣/ ٣٢٢',
        url: 'https://shamela.ws/book/9904/992',
        arabicText:
          'وجُرَّ بالفتحة ما لا ينصرفْ ... ما لم يُضَفْ أو يَكُ بعد «ألْ» رَدِفْ؛ فإذا أُضيف أو دخلت عليه «أل» جُرّ بالكسرة كـ«مررت بأحمدكم» و«بالمساجدِ».',
        translationId:
          'Isim yang tidak menerima tanwin dijarkan dengan Fathah selama tidak diidhafahkan dan tidak dimasuki Alif-Lam; apabila diidhafahkan atau ber-Alif-Lam, ia kembali dijarkan dengan Kasrah.',
      },
    ],
  },

  'l3-jumal-mughni': {
    moduleId: 'l3-jumal-mughni',
    etymologyAndDefinitionId:
      'Bab ke-2, ke-5, dan ke-7 dari mahakarya Ibnu Hisyam «مُغْنِي اللَّبِيبِ عَنْ كُتُبِ الْأَعَارِيبِ» — puncak metodologi I’rab kalimat utuh (إِعْرَابُ الْجُمَلِ) dan etika seorang Mu’rib! Bukan lagi meng-i’rab kata per kata, melainkan menentukan apakah satu KALIMAT UTUH menempati posisi I’rab (7 Jumlah) atau tidak (7 Jumlah)!',
    crossBookDefinitions: [
      {
        bookName: 'Mughni al-Labib ‘an Kutub al-A‘arib',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'الضابط في الجملة التي لها محل من الإعراب: أنها كل جملة حلّت محل المفرد؛ وهي سبع. والتي لا محل لها: ما لم تحل محل المفرد، وذلك هو الأصل في الجمل، وهي سبع.',
        explanationId: 'Kaidah kunci langsung dari Mughni al-Labib (ص ٥٠٠): uji apakah kalimat itu bisa diganti 1 kata tunggal (Mufrad)!',
        url: 'https://shamela.ws/book/6972/488',
      },
      {
        bookName: 'Qawa‘id al-I‘rab (Mushil ath-Thullab)',
        author: 'Ibnu Hisyam & Syarah Khalid al-Azhari',
        definitionAr: 'ينبغي للمعرب أن يتخير من العبارات أوجزها وأجمعها للمعنى المراد، ولا يقول في نحو «ضُرِبَ»: مبني لما لم يسمّ فاعله لطوله، بل يقول: فعل ماض لم يسمّ فاعله.',
        explanationId: 'Khatimah emas Mughni al-Labib (ص ٨٧١–٨٧٢) tentang adab teknis dan kejelasan terminologi I’rab!',
        url: 'https://shamela.ws/book/6972/859',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap 7 Jumlah Punya Maḥall vs 7 Jumlah Tanpa Maḥall (Mughni al-Labib)',
      rows: [
        {
          category: '7 Jumlah PUNYA Maḥall I‘rāb',
          ruleAr: '١- الخبرية (رفع/نصب) ٢- الحالية (نصب) ٣- المفعولية (نصب بعد القول/التعليق) ٤- المضاف إليها (جر بعد إذ/إذا/حيث) ٥- جواب الشرط الجازم المقترن بالفاء/إذا (جزم) ٦- التابعة لمفرد (نعت/بدل) ٧- التابعة لجملة لها محل',
          conditionId: 'Ciri utamanya: bisa digantikan oleh satu kata Mufrad (mis. «زَيْدٌ يَقُومُ» = قَائِمٌ; «قَالَ إِنِّي عَبْدُ اللَّهِ» = هَٰذَا الْقَوْلَ)!',
          exampleAr: 'يَوْمَ يَنفَعُ الصَّادِقِينَ صِدْقُهُمْ (في محل جر مضاف إليه!)',
          noteId: 'Hati-hati: Jumlah setelah إِذْ، إِذَا، حَيْثُ، يَوْمَ، حِينَ SELALU «في محل جر مضاف إليه»!',
        },
        {
          category: '7 Jumlah TIDAK PUNYA Maḥall I‘rāb',
          ruleAr: '١- الابتدائية/الاستئنافية ٢- الاعتراضية (صلى الله عليه وسلم!) ٣- التفسيرية (بعد أيْ/أنْ/الاشتغال) ٤- جواب القسم ٥- جواب الشرط غير الجازم أو الجازم بلا فاء ٦- صلة الموصول ٧- التابعة لجملة لا محل لها',
          conditionId: 'Tidak bisa digantikan 1 kata Mufrad. Shilah Maushul tidak pernah punya mahall meski Isim Maushulnya sendiri punya mahall!',
          exampleAr: 'وَاللَّهِ لَأَجْتَهِدَنَّ (جواب القسم: لا محل لها) / جَاءَ الَّذِي أَكْرَمَنِي (صلة: لا محل لها)',
          noteId: 'Jumlah I’tiradhiyyah (sisipan di tengah dua rukun, seperti «قَالَ رَسُولُ اللَّهِ — صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ — كَذَا») selalu tanpa mahall!',
        },
        {
          category: 'Kaidah Jumlah Kubrā, Ṣughrā, & Dzāt Wajhain',
          ruleAr: 'الكبرى: اسمية خبرها جملة | الصغرى: الجملة الواقعة خبرًا | ذات الوجهين: اسمية الصدر فعلية العجز (زَيْدٌ يَقُومُ أَبُوهُ)',
          conditionId: 'Memahami hierarki Kubra-Shughra mencegah kekacauan I’rab pada kalimat berlapis di kitab tafsir dan Al-Qur’an.',
          exampleAr: 'زَيْدٌ أَبُوهُ غُلَامُهُ مُنْطَلِقٌ (جملة كبرى تحتوي جملتين صغريين!)',
          noteId: 'Dibahas verbatim di Mughni al-Labib ص ٥٠٠!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Adab al-Mu‘rib (Bab 7 Mughni al-Labib): Cara Menyebut Huruf Tunggal Saat Meng-I’rab',
        detailId: 'Ibnu Hisyam mengingatkan kesalahan populer pelajar: untuk huruf tunggal seperti «بِـ» atau «لِـ», sebut dengan namanya («الباء حرف جر»، «اللام للابتداء»), BUKAN diucapkan bunyinya saja; adapun jika 2 huruf ke atas («مِنْ»، «قَدْ») baru diucapkan lafazhnya! Selain itu, pahami dulu MAKNA kalimat sebelum meng-i’rab («الإعراب فرع المعنى»).',
        exampleAr: 'يُقال في «بِزَيْدٍ»: الباءُ حرفُ جرٍّ (لا يُقال: «بِ» حرف جر!)',
        tribeOrSource: 'Mughni al-Labib (ص ٨٧١–٨٧٢)',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengatakan Jumlah setelah إِذَا («إِذَا جَاءَ نَصْرُ اللَّهِ») tidak punya mahall I’rab',
        rightAr: 'جملة «جَاءَ نَصْرُ اللَّهِ» berada «فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ» karena إِذَا adalah Zharf Zaman yang selalu Mudhaf ke Jumlah!',
        whyId: 'Yang tidak punya mahall adalah Jawab dari إِذَا («فَسَبِّحْ...»), bukan Jumlah Syarth-nya!',
      },
    ],
    gundulReadingTipId:
      'Setiap kali menemui tanda koma/parentesis panjang di kitab klasik (mis. doa «رحمه الله تعالى» atau «أعني كذا»), segera tandai sebagai Jumlah I’tiradhiyyah / Tafsiriyyah (tanpa mahall), lalu lompati sementara untuk menyambungkan Mubtada’ awal ke Khabarnya yang jauh di belakang!',
    verbatimPassages: [
      {
        bookTitle: 'Mughni al-Labib ‘an Kutub al-A‘arib',
        pageLabel: 'ص ٥٠٠',
        url: 'https://shamela.ws/book/6972/488',
        arabicText:
          'الجمل التي لا محل لها من الإعراب وهي سبع، وبدأنا بها لأنها لم تحل محل المفرد وذلك هو الأصل في الجمل... وذات الوجهين نحو «زيدٌ يقوم أبوه».',
        translationId:
          'Jumlah yang tidak memiliki mahall I’rab ada tujuh; kami memulainya lebih dulu karena ia tidak menempati posisi kata tunggal, dan itulah hukum asal suatu kalimat... sedangkan kalimat bermuka dua contohnya «Zaid berdiri ayahnya».',
      },
      {
        bookTitle: 'Mughni al-Labib ‘an Kutub al-A‘arib',
        pageLabel: 'ص ٨٧١–٨٧٢',
        url: 'https://shamela.ws/book/6972/859',
        arabicText:
          'خاتمة: ينبغي للمعرب أن يتخير من العبارات أوجزها وأجمعها للمعنى المراد... اعلم أن اللفظ المعبَّر عنه إن كان حرفًا واحدًا عُبِّر عنه باسمه الخاص به.',
        translationId:
          'Penutup: hendaknya seorang peng-i’rab memilih ungkapan yang paling ringkas dan padat makna... ketahuilah bahwa kata yang di-i’rab bila hanya terdiri dari satu huruf, diungkapkan dengan nama hurufnya.',
      },
    ],
  },

  'l3-khilaf-sibawayh': {
    moduleId: 'l3-khilaf-sibawayh',
    etymologyAndDefinitionId:
      'Metodologi Induk (Uṣūl an-Naḥw) & Manhaj «الْكِتَاب» Imam Sibawayh (w. 180 H) adalah fondasi epistemologi seluruh gramatika Arab. Di sini dipelajari 4 sumber dalil Nahwu (Sama’, Ijma’, Qiyas, Istishhab al-Hal), hierarki para penutur asli (Thabaqat asy-Syahid), serta peta 5 aliran besar Nahwu (Bashrah, Kufah, Baghdad, Andalus, Mesir)!',
    crossBookDefinitions: [
      {
        bookName: 'Al-Kitab (Imam Sibawayh)',
        author: '‘Amr bin ‘Utsman Sibawayh (w. 180 H)',
        definitionAr: 'هذا باب علم ما الكلم من العربية؛ فالكلم اسم وفعل وحرف جاء لمعنى ليس باسم ولا فعل.',
        explanationId: 'Kalimat pembuka paling ikonik dalam sejarah linguistik Arab abad ke-2 H — darinya seluruh generasi ulama Nahwu menimba kaidah.',
        url: 'https://shamela.ws/book/23018/11',
      },
      {
        bookName: 'Al-Khasha’ish & Al-Iqtirah fi Ushul an-Nahw',
        author: 'Ibnu Jinni (w. 392 H) & As-Suyuthi (w. 911 H)',
        definitionAr: 'حدّ النحو: هو انتحاء سمت كلام العرب في تصرفه من إعراب وغيره... وأصوله أربعة: السماع، والإجماع، والقياس، واستصحاب الحال.',
        explanationId: 'Menjadikan ilmu Nahwu berdiri sejajar dengan Ushul Fikih dalam ketajaman metode penyimpulan kaidah.',
        url: 'https://shamela.ws/book/9986/807',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 4 Sumber Dalil Uṣūl an-Naḥw & 5 Mazhab Besar Sejarah Nahwu',
      rows: [
        {
          category: '1. As-Samā‘ (التوثيق اللغوي)',
          ruleAr: 'القرآن (وقراءاته المتواترة والشاذة) ← الحديث (بشروط) ← كلام العرب الفصحاء حتى منتصف ق ٢ هـ في الحضر وق ٤ هـ في البادية',
          conditionId: 'Syair dibagi 4 thabaqat: Jahiliyyun (Imru’ul Qais), Mukhadhramun (Hassan/Labid), Islamiyyun (Jarir/Farazdaq — semuanya Hujjah!), dan Muwalladun (Abu Nuwas/Mutanabbi — umumnya tidak dijadikan Hujjah Nahwu!).',
          exampleAr: 'شاهد سيبويه يبلغ نحو ١٠٥٠ بيتًا من الشعر العربي الفصيح!',
          noteId: '6 kabilah paling fasih rujukan Nahwu: Qais, Tamim, Asad, Hudzail, sebagian Kinanah, dan sebagian Thayyi’.',
        },
        {
          category: '2. Al-Qiyās an-Naḥwī (القياس)',
          ruleAr: 'أركانه ٤: المقيس عليه (الأصل)، المقيس (الفرع)، الحكم، والعلة الجامعة',
          conditionId: 'Bashrah mensyaratkan pola banyak (Muththarid) sebelum diqiyaskan; Kufah berani mengqiyaskan bahkan dari 1–2 bait syair langka!',
          exampleAr: 'قياس «إنّ» على الفعل المتعدي في النصب، وقياس «لا» على «إنّ»',
          noteId: 'Ibnu Jinni membagi kaidah atas 4 poros: Muththarid Qiyas & Isti’mal (puncak), Syadz Qiyas tapi Fasih Isti’mal, dst.',
        },
        {
          category: '3. Peta 5 Mazhab Nahwu',
          ruleAr: 'البصريون (الخليل، سيبويه، المبرد) | الكوفيون (الكسائي، الفراء، ثعلب) | البغداديون (أبو علي الفارسي، ابن جني) | الأندلسيون (ابن مالك، أبو حيان) | المصريون (ابن هشام، السيوطي)',
          conditionId: 'Mazhab Baghdad, Andalus, dan Mesir bersifat eklektik (Tarjih): memilih dalil terkuat antara Bashrah dan Kufah!',
          exampleAr: 'ابن مالك في الألفية مال كثيرًا إلى الكوفيين في مسائل السماع والحديث!',
          noteId: 'Imam Ibnu Malik & Ibnu Hisyam juga berhujjah kuat dengan Hadits Nabawi (berbeda dari sebagian ulama awal yang berhati-hati karena riwayat bil-ma’na).',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Kapan Terjadi «السَّمَاعُ مُقَدَّمٌ عَلَى الْقِيَاسِ» (Riwayat Mengalahkan Qiyas)?',
        detailId: 'Jika sebuah Qira’at Al-Qur’an Mutawatirah menyelisihi qiyas Bashrah (seperti bacaan Hamzah «وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامِ» dengan Jar tanpa ulang huruf jar, atau qira’at Ibnu ‘Amir «قَتْلُ أَوْلَادَهُمْ شُرَكَائِهِمْ»), kaidah Ushul an-Nahw yang benar (Ibnu Malik, Abu Hayyan, Ibnu Hisyam) adalah tunduk pada Al-Qur’an dan merevisi kaidah Qiyas — BUKAN menyalahkan qira’at mutawatir!',
        exampleAr: 'القراءة سنة متبعة ولا يُردّ المتواتر بالقياس النحوي!',
        tribeOrSource: 'Al-Bahr al-Muhith (Abu Hayyan) & Syarh Ibn Malik',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Menganggap Bashrah selalu benar dan Kufah selalu salah',
        rightAr: 'Di sejumlah masalah (seperti «كَيفَمَا» Jāzimah, bolehnya ‘Athaf pada Dhamir Majrur, dan «رُبَّ» sebagai Isim/Huruf), banyak ulama muta’akhkhirin merajihkan Kufah!',
        whyId: 'Keduanya mazhab ilmiah yang kaya data; memahami dalil keduanya membuat analisis Nahwu jauh lebih objektif.',
      },
    ],
    gundulReadingTipId:
      'Ketika menemukan istilah «البصريون / سيبويه / الفراء / الأخفش / المصنف / الشارح» di catatan kaki kitab tafsir atau hasyiyah, kini Anda bisa langsung tahu siapa merujuk mazhab mana — termasuk bahwa «الإمام / الكتاب» tanpa embel-embel dalam ilmu Nahwu selalu berarti Imam Sibawayh!',
    verbatimPassages: [
      {
        bookTitle: 'Al-Kitab (Imam Sibawayh)',
        pageLabel: '١/ ١٢',
        url: 'https://shamela.ws/book/23018/11',
        arabicText:
          'هذا باب علم ما الكلم من العربية: فالكلم اسم وفعل وحرف جاء لمعنى ليس باسم ولا فعل؛ فالاسم رجل وفرس وحائط، وأما الفعل فأمثلة أُخذت من لفظ أحداث الأسماء وبُنيت لما مضى ولما يكون ولم يقع وما هو كائن لم ينقطع.',
        translationId:
          'Ini bab pengetahuan tentang jenis kata bahasa Arab: kata terbagi menjadi Isim, Fi’il, dan Harf bermakna yang bukan Isim maupun Fi’il. Adapun Fi’il adalah bentuk-bentuk yang diambil dari lafazh kejadian Isim (Mashdar), dibangun untuk masa lampau, masa depan, dan masa kini.',
      },
    ],
  },

  'l3-amal-musytaqqat': {
    moduleId: 'l3-amal-musytaqqat',
    etymologyAndDefinitionId:
      'Bab I‘māl al-Maṣdar, Ism al-Fā‘il, Ṣiyagh al-Mubālaghah, dan Ism al-Maf‘ūl (Audah al-Masalik Jilid 3) mengungkap rahasia mengapa sebuah ISIM bisa bekerja layaknya FI’IL — merafa’kan Fa’il dan menashabkan Maf’ul Bih! Ini salah satu bab yang paling sering muncul di halaman-halaman kitab tafsir dan fikih.',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'يعمل اسم الفاعل عمل فعله مطلقًا إن اقترن بـ«أل» الموصولة، فإن تجرد منها اشترط لعمله النصبَ أمران: أن يكون للحال أو الاستقبال، وأن يعتمد على نفي أو استفهام أو مبتدأ أو موصوف أو ذي حال.',
        explanationId: 'Memisahkan secara jernih Isim Fa’il ber-الـ (bekerja tanpa syarat waktu!) vs tanpa الـ (wajib 2 syarat!).',
        url: 'https://shamela.ws/book/11825/853',
      },
      {
        bookName: 'Irtisyaf adh-Dharab min Lisan al-‘Arab',
        author: 'Abu Hayyan al-Andalusi (w. 745 H)',
        definitionAr: 'المصدر يعمل عمل فعله بشرط أن يصح حلول «أنْ» والفعل أو «ما» والفعل محله، وأكثر إعماله مضافًا (كـ﴿وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ﴾)، ثم منونًا، وأقلّه محلى بـ«أل».',
        explanationId: 'Merinci 3 wujud Mashdar yang beramal dan status ‘Amal Isim Mashdar (seperti عَطَاءٌ، قُبْلَةٌ، كَلَامٌ).',
        url: 'https://shamela.ws/book/16595/2241',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Syarat ‘Amal 4 Musytaqqāt + Maṣdar (Wajib Hafal untuk Baca Kitab Kuning!)',
      rows: [
        {
          category: 'Maṣdar ‘Āmil (المصدر العامل)',
          ruleAr: 'يصح تقديره بـ «أنْ + فعل» أو «ما + فعل»؛ يضاف لفاعله وينصب مفعوله (أكثر!) أو العكس',
          conditionId: 'Terbanyak dalam bentuk Mudhaf ke Fa’il (Fa’ilnya Majrur Lafazh, Marfu’ Mahall!), lalu Munawwan («أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ يَتِيمًا»).',
          exampleAr: 'وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ (اللَّهِ: مضاف إليه مجرور لفظًا مرفوع محلاً فاعل؛ النَّاسَ: مفعول به للمصدر!)',
          noteId: 'Lihat QS. Al-Balad: 14–15: «يَتِيمًا» dinashabkan oleh Mashdar «إِطْعَامٌ»!',
        },
        {
          category: 'Ism al-Fā‘il (اسم الفاعل) & Ṣiyagh al-Mubālaghah',
          ruleAr: 'بـ«أل»: يعمل بلا شروط (ماضيًا/حاضرًا/مستقبلًا) | بلا «أل»: شرطان (الحال/الاستقبال + الاعتماد على ٥ أشياء)',
          conditionId: '5 Sandaran (I’timad): Nafi, Istifham, Mubtada’/Nasikh, Maushuf (Na’at), atau Shahibul Hal (atau Nida’). 5 wazan Mubalaghah: فَعَّال، مِفْعَال، فَعُول، فَعِيل، فَعِل.',
          exampleAr: 'وَضَائِقٌ بِهِ صَدْرُكَ / أَضَارِبٌ زَيْدٌ عَمْرًا؟ / وَكَلْبُهُم بَاسِطٌ ذِرَاعَيْهِ',
          noteId: 'Jika bermakna MASA LALU tanpa الـ («هَٰذَا ضَارِبُ زَيْدٍ أَمْسِ»), WAJIB Idhafah — tidak boleh menashabkan! (QS. Al-Kahfi: 18 «بَاسِطٌ ذِرَاعَيْهِ» adalah Hikayat Hal Madhi!).',
        },
        {
          category: 'Ism al-Maf‘ūl (اسم المفعول)',
          ruleAr: 'يعمل عمل فعله المبني للمجهول (يرفع نائب فاعل!) بنفس شروط اسم الفاعل',
          conditionId: 'Jika berasal dari Fi’il yang punya 2 Maf’ul (seperti أَعْطَى / ظَنَّ), ia merafa’kan Na’ib Fa’il sekaligus menashabkan Maf’ul kedua!',
          exampleAr: 'ذَٰلِكَ يَوْمٌ مَّجْمُوعٌ لَّهُ النَّاسُ / أَمُعْطًى زَيْدٌ دِرْهَمًا؟',
          noteId: 'Pada «مَجْمُوعٌ لَّهُ النَّاسُ», kata «النَّاسُ» adalah Na’ib Fa’il dari Isim Maf’ul مَجْمُوعٌ!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Bolehnya Dua Wajah I‘rāb pada Tabi‘ dari Mudhaf Ilaih Mashdar / Isim Fa’il!',
        detailId: 'Pada kalimat «أَعْجَبَنِي ضَرْبُ زَيْدٍ الظَّرِيفِ / الظَّرِيفُ» atau «هَٰذَا ضَارِبُ زَيْدٍ وَعَمْرٍو / وَعَمْرًا», kata kedua boleh ikut Jar (mura’at al-lafzh) atau ikut Rafa’/Nashab (mura’at al-mahall)!',
        exampleAr: 'مُخْتَلِفٌ أَلْوَانُهُ / هَٰذَا ضَارِبُ زَيْدٍ وَعَمْرًا (نصب على المحل!)',
        tribeOrSource: 'Audah al-Masalik (٣/ ١٩٢) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'هَٰذَا كَاتِبٌ الدَّرْسَ أَمْسِ (menashabkan Isim Fa’il tanpa الـ dengan keterangan أَمْسِ)',
        rightAr: 'هَٰذَا كَاتِبُ الدَّرْسِ أَمْسِ (wajib Idhafah karena masa lampau!) atau هَٰذَا الْكَاتِبُ الدَّرْسَ أَمْسِ',
        whyId: 'Tanpa الـ, Isim Fa’il tidak boleh menashabkan Maf’ul jika waktunya lampau (أَمْسِ) menurut Jumhur (kecuali Al-Kisa’i!).',
      },
    ],
    gundulReadingTipId:
      'Setiap melihat Isim Fa’il bertanwin («مُخْرِجٌ»، «جَاعِلٌ»، «فَاعِلٌ») atau Isim Maf’ul («مَذْكُورٌ»، «مَعْلُومٌ») di kitab kuning, langsung bersiap mencari Fa’il/Na’ib Fa’il Marfu’ atau Maf’ul Manshub tepat di belakangnya!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٣/ ١٨١',
        url: 'https://shamela.ws/book/11825/853',
        arabicText:
          'باب إعمال اسم الفاعل: لا يخلو إما أن يكون مقترنًا بـ«أل» أو مجردًا منها؛ فإن كان بـ«أل» عمل مطلقًا ماضيًا كان أو حالًا أو استقبالًا، وإن كان مجردًا عمل بشرطين: أن يكون للحال أو الاستقبال وأن يعتمد.',
        translationId:
          'Bab pengamalan Isim Fa’il: adakalanya ia disertai Alif-Lam atau kosong darinya. Bila disertai Alif-Lam ia beramal secara mutlak (lampau/kini/depan), dan bila kosong darinya ia beramal dengan 2 syarat: bermakna kini/depan dan bersandar pada penopang.',
      },
    ],
  },

  'l3-taajjub-madh': {
    moduleId: 'l3-taajjub-madh',
    etymologyAndDefinitionId:
      'Dua bab ekspresi rasa & penilaian tertinggi dalam Nahwu: (1) At-Ta‘ajjub (التَّعَجُّبُ — ungkapan kekaguman lewat 2 pola qiyasi «مَا أَفْعَلَهُ!» dan «أَفْعِلْ بِهِ!» beserta 8 syarat ketatnya), serta (2) Af‘āl al-Madḥ wa adz-Dzamm (نِعْمَ، بِئْسَ، حَبَّذَا، لَا حَبَّذَا، سَاءَ) beserta rincian Fa’il & Makhshush bil-Madh!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'للتعجب صيغتان: «ما أفعله» و«أفعل به»، ويُشترط في الفعل المصاغ منه ثمانية شروط: أن يكون ثلاثيًا، متصرفًا، قابلًا للتفاوت، تامًا، مثبتًا، مبنيًا للفاعل، ليس الوصف منه على أفعل الذي مؤنثه فعلاء، غير جامد.',
        explanationId: 'Jika satu dari 8 syarat gagal (mis. warna أَحْمَر atau fi’il >3 huruf seperti اسْتَخْرَجَ), gunakan Fi’il Bantu («مَا أَشَدَّ حُمْرَتَهُ!» / «مَا أَعْظَمَ اسْتِخْرَاجَهُ!»).',
        url: 'https://shamela.ws/book/11825/900',
      },
      {
        bookName: 'Al-Inshaf fi Masa’il al-Khilaf',
        author: 'Ibnu al-Anbari (w. 577 H)',
        definitionAr: 'اختلفوا في «نِعْمَ» و«بِئْسَ»: فذهب البصريون إلى أنهما فعلان ماضيان جامدان لدخول تاء التأنيث الساكنة عليهما، وذهب الكوفيون إلى أنهما اسمان لدخول حرف الجر عليهما سماعًا.',
        explanationId: 'Merupakan Masalah ke-14 paling masyhur dalam Al-Inshaf — lengkap dengan hadits «مَنْ تَوَضَّأَ يَوْمَ الْجُمُعَةِ فَبِهَا وَنِعْمَتْ» sebagai dalil kuat Bashrah!',
        url: 'https://shamela.ws/book/7362/77',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 2 Pola Ta‘ajjub (I‘rāb + 8 Syarat) & 4 Jenis Fā‘il نِعْمَ / بِئْسَ + حَبَّذَا',
      rows: [
        {
          category: 'Pola 1 Ta‘ajjub: مَا أَفْعَلَهُ!',
          ruleAr: 'مَا: نكرة تامة مبتدأ | أَفْعَلَ: فعل ماضٍ جامد وفاعله ضمير مستتر | الـمُتعجَّب منه: مفعول به منصوب!',
          conditionId: 'Seluruh jumlah «أَفْعَلَهُ» berada «في محل رفع خبر المبتدأ (ما)». (Kufah menganggap أَفْعَلَ adalah Isim Khabar!)',
          exampleAr: 'فَمَا أَصْبَرَهُمْ عَلَى النَّارِ / قُتِلَ الْإِنسَانُ مَا أَكْفَرَهُ',
          noteId: 'Dilarang memisahkan antara Fi’il Ta’ajjub dan Mut’ajjab Minhu kecuali dengan Zharf/Jar-Majrur yang muta’allaq padanya!',
        },
        {
          category: 'Pola 2 Ta‘ajjub: أَفْعِلْ بِهِ!',
          ruleAr: 'أَفْعِلْ: فعل ماض جاء على صورة الأمر | الباء: حرف جر زائد | الـمُتعجَّب منه: فاعل مجرور لفظًا مرفوع محلاً!',
          conditionId: 'Hati-hati! «أَكْرِمْ بِزَيْدٍ» bukan perintah biasa — Ba’ di sini WAJIB ada sebagai pengikat Fa’il!',
          exampleAr: 'أَسْمِعْ بِهِمْ وَأَبْصِرْ يَوْمَ يَأْتُونَنَا (QS. Maryam: 38!)',
          noteId: 'Bandingkan dengan QS. Al-Kahfi: 26 «أَبْصِرْ بِهِ وَأَسْمِعْ» (Ba’ & Fa’il pada أَسْمِعْ dibuang karena sudah jelas dari sebelumnya!).',
        },
        {
          category: '4 Jenis Fā‘il نِعْمَ & بِئْسَ',
          ruleAr: '١- مقترن بـ«أل» الجنسية (نِعْمَ الْعَبْدُ) ٢- مضاف لمقترن بـ«أل» (وَلَنِعْمَ دَارُ الْمُتَّقِينَ) ٣- ضمير مستتر مفسَّر بتمييز نكرة (بِئْسَ لِلظَّالِمِينَ بَدَلًا) ٤- كلمة «مَا» (فَنِعِمَّا هِيَ)',
          conditionId: 'Makhshush bil-Madh (yang dipuji, mis. زَيْدٌ pada «نِعْمَ الرَّجُلُ زَيْدٌ») punya 2 I’rab: (1) Mubtada’ Mu’akhkhar (jumlah نِعْمَ الرَّجُلُ Khabar Muqaddam), atau (2) Khabar dari Mubtada’ mahdzuf (هُوَ)!',
          exampleAr: 'نِعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ (المخصوص محذوف: أَيُّوبُ!)',
          noteId: 'Bila Makhshush dipindah ke depan («زَيْدٌ نِعْمَ الرَّجُلُ»), I’rabnya hanya 1: Mubtada’!',
        },
        {
          category: 'حَبَّذَا & لَا حَبَّذَا',
          ruleAr: 'حَبَّ: فعل ماض جامد | ذَا: اسم إشارة فاعل | المخصوص بعدها: مبتدأ مؤخر دائمًا!',
          conditionId: 'Tidak berubah untuk Mu’annats/Mutsanna/Jamak (tetap «حَبَّذَا هِنْدُ» dan «حَبَّذَا الزَّيْدَانِ»)! Makhshush-nya TIDAK boleh maju ke depan حَبَّذَا!',
          exampleAr: 'حَبَّذَا الصِّدْقُ / لَا حَبَّذَا الْكَسَلُ',
          noteId: 'Sangat ringkas dan sering digunakan penyair serta ulama dalam memuji sebuah pendapat!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Bolehkah Menggabung Fā‘il Zhāhir + Tamyīz pada نِعْمَ («نِعْمَ الرَّجُلُ رَجُلًا زَيْدٌ»)?',
        detailId: 'Ulama berselisih: Sibawayh & Al-Mubarrad melarangnya karena Fa’ilnya sudah jelas, sedangkan mayoritas (termasuk Ibnu Malik & Ibnu ‘Ushfur) membolehkannya sebagai penguat (Taukid) berdasarkan syair-syair fasih Arab!',
        exampleAr: 'تَزَوَّدْ مِثْلَ زَادِ أَبِيكَ فِينَا ۞ فَنِعْمَ الزَّادُ زَادُ أَبِيكَ زَادَا',
        tribeOrSource: 'Audah al-Masalik (٣/ ٢٦٤) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'مَا أَحْمَرَ الْوَرْدَ! (membentuk Ta’ajjub langsung dari warna)',
        rightAr: 'مَا أَشَدَّ حُمْرَةَ الْوَرْدِ! (pakai Fi’il Bantu أَشَدَّ + Mashdar!)',
        whyId: 'Warna & cacat fisik (pola أَفْعَلُ — فَعْلَاءُ) dilarang dibentuk Ta’ajjub secara langsung.',
      },
    ],
    gundulReadingTipId:
      'Saat melihat kata «ما أفعل» gundul (seperti «ما أحسن زيد»!), cek konteks & harakat ujungnya: «مَا أَحْسَنَ زَيْدًا!» (Ta’ajjub), «مَا أَحْسَنُ زَيْدٍ؟» (Istifham: apa hal terbaik pada Zaid?), dan «مَا أَحْسَنَ زَيْدٌ» (Nafi: Zaid tidak berbuat baik)!',
    verbatimPassages: [
      {
        bookTitle: 'Al-Inshaf fi Masa’il al-Khilaf',
        pageLabel: '١/ ٩٧',
        url: 'https://shamela.ws/book/7362/77',
        arabicText:
          'ذهب الكوفيون إلى أن «نعم» و«بئس» اسمان، وذهب البصريون إلى أنهما فعلان ماضيان لا يتصرفان، والدليل على فعليتهما اتصال تاء التأنيث الساكنة بهما كقوله عليه الصلاة والسلام: «من توضأ يوم الجمعة فبها ونعمت».',
        translationId:
          'Ulama Kufah berpendapat Ni’ma dan Bi’sa adalah Isim, sedangkan Bashrah berpendapat keduanya Fi’il Madhi Jamid, dengan bukti masuknya Ta’ Ta’nits Sakinah seperti sabda Nabi ﷺ: «fa-biha wa ni’mat».',
      },
    ],
  },

  'l3-nida-tarkhim': {
    moduleId: 'l3-nida-tarkhim',
    etymologyAndDefinitionId:
      'Bab an-Nidā’ (النِّدَاء), Istighātsah, Nudbah, dan at-Tarkhīm (التَّرْخِيمُ — pemangkasan huruf akhir nama panggilan demi kelembutan/peringanan seperti «يَا فَاطِمُ» atau «يَا مَالِ» pada QS. Az-Zukhruf: 77!) adalah salah satu bab terbesar di Audah al-Masalik Jilid 4!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'المنادى خمسة أنواع: اثنان يُبنيان على ما يرفعان به (المفرد العلم، والنكرة المقصودة)، وثلاثة تُنصب (المضاف، والشبيه بالمضاف، والنكرة غير المقصودة).',
        explanationId: 'Mengunci rumus 2 Mabni + 3 Manshub sekaligus merinci syarat Istighatsah («يَا لَلَّهِ لِلْمُسْلِمِينَ!»), Nudbah («وَامُعْتَصِمَاهْ!»), dan Tarkhim.',
        url: 'https://shamela.ws/book/11825/1048',
      },
      {
        bookName: 'Audah al-Masalik — Bab at-Tarkhim',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'يجوز ترخيم المنادى أي حذف آخره تخفيفًا، وذلك بشرط كونه معرفة، غير مستغاث، ولا مندوب، ولا ذي إضافة، ولا ذي إسناد.',
        explanationId: 'Menjelaskan 2 dialek saat melakukan Tarkhim: Lughat Man Yantazhir («يَا حَارِ» / «يَا مَالِ») vs Lughat Man La Yantazhir («يَا حَارُ» / «يَا مَالُ»)!',
        url: 'https://shamela.ws/book/11825/1096',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 5 Hukum Munādā + Istighātsah / Nudbah + 2 Dialek Tarkhīm',
      rows: [
        {
          category: '2 Munādā Mabnī (على ما يرفع به في محل نصب)',
          ruleAr: '١- المفرد العلم (يَا نُوحُ، يَا مُحَمَّدَانِ، يَا زَيْدُونَ) ٢- النكرة المقصودة (يَا أَرْضُ ابْلَعِي، يَا طَالِبُ)',
          conditionId: 'Mabni atas Dhammah (tanpa tanwin!), Alif (Mutsanna), atau Wawu (Jamak Mudzakkar) — berada «في محل نصب» karena hakikatnya Maf’ul dari «أَدْعُو»!',
          exampleAr: 'يَا جِبَالُ أَوِّبِي مَعَهُ / يَا إِبْرَاهِيمُ قَدْ صَدَّقْتَ الرُّؤْيَا',
          noteId: 'Untuk memanggil kata ber-الـ gunakan «أَيُّهَا / أَيَّتُهَا» («يَا أَيُّهَا النَّاسُ») — KECUALI Lafzhul Jalalah («يَا أَللَّهُ» atau «اللَّهُمَّ»)!',
        },
        {
          category: '3 Munādā Mu‘rab Manṣūb',
          ruleAr: '١- المضاف (يَا عَبْدَ اللَّهِ، يَا رَبَّنَا) ٢- الشبيه بالمضاف (يَا طَالِعًا جَبَلًا) ٣- النكرة غير المقصودة (يَا غَافِلًا تَنَبَّهْ)',
          conditionId: 'Hafalkan perbedaan: «يَا رَجُلُ» (memanggil 1 orang di depan kita → Mabni) vs «يَا رَجُلًا خُذْ بِيَدِي» (ucapan orang buta kepada siapa saja → Manshub)!',
          exampleAr: 'يَا أَهْلَ الْكِتَابِ / يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ',
          noteId: 'Pada Munada Mudhaf ke Ya’ Mutakallim («يَا عِبَادِي»): ada 6 bacaan sahih («يَا عِبَادِ، يَا عِبَادِي، يَا عِبَادِيَ، يَا عِبَادَا، يَا عِبَادَ، يَا عِبَادِيْ»)!',
        },
        {
          category: 'At-Tarkhīm (التَّرْخِيمُ — 2 Dialek)',
          ruleAr: 'لغة من ينتظر المحذوف: يبقي الحرف قبل الأخير على حركته (يَا مَالِ، يَا حَارِ، يَا جَعْفَ) | لغة من لا ينتظر: يضمه ككلمة كاملة (يَا مَالُ، يَا حَارُ، يَا جَعْفُ)',
          conditionId: 'Syaratnya: Ma’rifah + jika berakhir ة boleh <4 huruf («يَا ثُبَ» dari ثُبَة), jika tanpa ة wajib ‘Alam & ≥4 huruf («يَا مَالِ» dari مَالِك)!',
          exampleAr: 'وَنَادَوْا يَا مَالِ لِيَقْضِ عَلَيْنَا رَبُّكَ (QS. Az-Zukhruf: 77 — قراءة ابن مسعود!)',
          noteId: 'Jika sebelum huruf terakhir ada huruf Madd za’idah di posisi ke-4 (مَنْصُور، عُثْمَان، مِسْكِين), KEDUA huruf akhir dibuang: «يَا مَنْصُ / يَا عُثْمُ»!',
        },
        {
          category: 'Istighātsah & Nudbah',
          ruleAr: 'الاستغاثة: يَا لَـ(ـلمستغاث به مفتوحة!) لِـ(ـلمستغاث له مكسورة!) | الندبة: وَا...اهْ (للمتفجَّع عليه أو المتوجَّع منه)',
          conditionId: 'Lam pertama difathah karena seperti Dhamir; Lam kedua dikasrah.',
          exampleAr: 'يَا لَلَّهِ لِلْمَظْلُومِينَ! / وَا رَأْسَاهْ! / وَا إِسْلَامَاهْ!',
          noteId: 'Hanya huruf «يَا» yang boleh untuk Istighatsah, dan «وَا» (atau يَا saat aman dari salah paham) untuk Nudbah!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Munādā Khusus «يَا أَبَتِ / يَا أُمَّتِ» & Penggabungan «يَا + اللَّهُمَّ»',
        detailId: 'Pada «يَا أَبَتِ» (QS. Yusuf: 4), huruf Ta’ menggantikan Ya’ Mutakallim sehingga haram menggabungkan keduanya («يَا أَبَتِي» hanya syadz dalam syair). Begitu pula «اللَّهُمَّ» — huruf Mim bertasydid menggantikan «يَا», maka dilarang «يَا اللَّهُمَّ» dalam prosa!',
        exampleAr: 'يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا / قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ',
        tribeOrSource: 'Audah al-Masalik (٤/ ٢٨) & Al-Inshaf (Masalah 47)',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'يَا عَبْدُ اللَّهِ (me-dhammahkan Munada Mudhaf!)',
        rightAr: 'يَا عَبْدَ اللَّهِ (wajib Fathah karena Munada Mudhaf!)',
        whyId: 'Nama majemuk Idhafah seperti عَبْدَ اللَّهِ، أَبَا بَكْرٍ، صَلَاحَ الدِّينِ selalu Manshub saat dipanggil!',
      },
    ],
    gundulReadingTipId:
      'Dalam kitab hadits dan sirah, huruf «يا» sering dibuang («رَبَّنَا آتِنَا»، «يُوسُفُ أَعْرِضْ عَنْ هَٰذَا»، «بَنِي إِسْرَائِيلَ»)! Bila melihat kata di awal dialog tanpa ‘amil dan berharakat Fathah Mudhaf atau Dhammah tanpa tanwin, itu Munada yang huruf يَا-nya mahdzuf!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٤/ ٥١–٥٢',
        url: 'https://shamela.ws/book/11825/1096',
        arabicText:
          'باب الترخيم: يجوز ترخيم المنادى أي حذف آخره تخفيفًا، وذلك بشرط كونه معرفة، غير مستغاث، ولا مندوب، ولا ذي إضافة، ولا ذي إسناد... وعن الكوفيين إجازة ترخيم ذي الإضافة بحذف عجز المضاف إليه.',
        translationId:
          'Bab Tarkhim: boleh memangkas akhir Munada demi keringanan dengan syarat ia Ma’rifah, bukan Mustaghats, bukan Mandub, bukan Mudhaf, dan bukan Murakkab Isnadi — sementara Kufah membolehkan Tarkhim pada Mudhaf dengan membuang ujung Mudhaf Ilaihnya.',
      },
    ],
    extraSentences: [
      {
        id: 'l3-nida-q-luqman13',
        titleId: 'QS. Luqman: 13 — Munada Mudhaf (يَا بُنَيَّ) + La Nahiyah Jazimah',
        sourceType: 'quran',
        sourceLabel: 'QS. Luqman: 13 (Terverifikasi Tafsir MCP)',
        sourceUrl: 'https://shamela.ws/book/11825/1048',
        fullArabic: 'يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ',
        translationId: 'Wahai anakku sayang, janganlah engkau mempersekutukan Allah!',
        structureType: 'Nida’ Mudhaf + Jumlah Nahyi Jazimah',
        words: [
          {
            id: 'w1',
            arabic: 'يَا',
            gundul: 'يا',
            transliteration: 'yā',
            meaningId: 'Wahai',
            wordType: 'harf',
            roleAr: 'حرف نداء',
            roleId: 'Huruf Nida’',
            irabCase: 'mabni',
            signAr: 'مبني على السكون',
            signId: 'Mabni Sukun',
            irabFullAr: 'حَرْفُ نِدَاءٍ مَبْنِيٌّ عَلَى السُّكُونِ لَا مَحَلَّ لَهُ مِنَ الْإِعْرَابِ',
            explanationId: 'Digunakan baik untuk dekat maupun jauh sebagai simbol kasih sayang yang mendalam.',
          },
          {
            id: 'w2',
            arabic: 'بُنَيَّ',
            gundul: 'بني',
            transliteration: 'bunayya',
            meaningId: 'anakku tersayang (Tashghir dari ابن)',
            wordType: 'isim',
            roleAr: 'منادى مضاف منصوب + ياء المتكلم مضاف إليه',
            roleId: 'Munada Mudhaf (Manshub Muqaddar) + Ya’ Mutakallim',
            irabCase: 'nashab',
            signAr: 'الفتحة المقدرة على ما قبل ياء المتكلم (المدغمة في ياء التصغير)',
            signId: 'Fathah Muqaddarah (karena Mudhaf ke Ya’ Mutakallim)',
            amilId: 'w1',
            amilExplanation: 'Dinashabkan karena Munada Mudhaf (مفعول لفعل النداء المحذوف)',
            irabFullAr: 'مُنَادًى مَنْصُوبٌ لِأَنَّهُ مُضَافٌ، وَعَلَامَةُ نَصْبِهِ فَتْحَةٌ مُقَدَّرَةٌ، وَالْيَاءُ ضَمِيرٌ فِي مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ',
            explanationId: 'Bentuk Tashghir (بُنَيّ) di sini bertujuan menunjukkan rasa sayang (التحبب والتلطف), bukan mengecilkan fisik!',
          },
          {
            id: 'w3',
            arabic: 'لَا',
            gundul: 'لا',
            transliteration: 'lā',
            meaningId: 'janganlah',
            wordType: 'harf',
            roleAr: 'لا الناهية الجازمة',
            roleId: 'La Nahiyah (Penjazm)',
            irabCase: 'jazm',
            signAr: 'حرف نهي وجزم مبني على السكون',
            signId: 'Huruf Nahyi & Jazm',
            irabFullAr: 'حَرْفُ نَهْيٍ وَجَزْمٍ مَبْنِيٌّ عَلَى السُّكُونِ',
            explanationId: 'Menjazmkan Fi’il Mudhari’ sesudahnya.',
          },
          {
            id: 'w4',
            arabic: 'تُشْرِكْ',
            gundul: 'تشرك',
            transliteration: 'tusyrik',
            meaningId: 'engkau menyekutukan',
            wordType: 'fiil',
            roleAr: 'فعل مضارع مجزوم بـ«لا» الناهية',
            roleId: 'Fi’il Mudhari’ Majzum',
            irabCase: 'jazm',
            signAr: 'السكون الظاهر',
            signId: 'Sukun Zhahir',
            amilId: 'w3',
            amilExplanation: 'Dijazmkan oleh لَا Nahiyah',
            irabFullAr: 'فِعْلٌ مُضَارِعٌ مَجْزُومٌ بِلَا النَّاهِيَةِ وَعَلَامَةُ جَزْمِهِ السُّكُونُ، وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ أَنْتَ',
            explanationId: 'Kalimat larangan ini menjadi Jawab an-Nida’ (tidak punya mahall I’rab).',
          },
          {
            id: 'w5',
            arabic: 'بِاللَّهِ',
            gundul: 'بالله',
            transliteration: 'billāhi',
            meaningId: 'kepada Allah',
            wordType: 'isim',
            roleAr: 'جار ومجرور متعلق بـ«تشرك»',
            roleId: 'Jar & Majrur (Muta’allaq)',
            irabCase: 'jar',
            signAr: 'الكسرة الظاهرة',
            signId: 'Kasrah Zhahirah',
            irabFullAr: 'الْبَاءُ حَرْفُ جَرٍّ، وَلَفْظُ الْجَلَالَةِ اسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الْكَسْرَةُ الظَّاهِرَةُ',
            explanationId: 'Berkaitan erat dengan makna Fi’il تُشْرِكْ.',
          },
        ],
      },
    ],
  },

  'l3-ikhtishash-tahdzir': {
    moduleId: 'l3-ikhtishash-tahdzir',
    etymologyAndDefinitionId:
      'Tiga gaya retorika elit bahasa Arab yang semuanya menashabkan Isim dengan FI’IL YANG WAJIB DIBUANG: (1) Al-Ikhtiṣāṣ (الِاخْتِصَاصُ — penegasan identitas pembicara sesudah Dhamir Mutakallim seperti «نَحْنُ مَعَاشِرَ الْأَنْبِيَاءِ لَا نُورَثُ»), (2) At-Taḥdzīr (التَّحْذِيرُ — peringatan bahaya seperti «إِيَّاكَ وَالْكَذِبَ» / «نَاقَةَ اللَّهِ وَسُقْيَاهَا»), dan (3) Al-Ighrā’ (الْإِغْرَاءُ — dorongan kuat seperti «الصِّدْقَ الصِّدْقَ»)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'الاختصاص: قصرُ حكمٍ أسند لضمير على اسم ظاهر معرفة يذكر بعده، معمولًا لـ«أخصّ» واجب الحذف؛ ويخالف النداء في أربعة أمور.',
        explanationId: 'Membedakan Ikhtishash secara tegas dari Nida’: tidak pakai يَا, wajib didahului sesuatu (Dhamir), boleh ber-الـ («نَحْنُ الْعَرَبَ»), dan umumnya ber-الـ atau Mudhaf!',
        url: 'https://shamela.ws/book/11825/1115',
      },
      {
        bookName: 'Syarh at-Tashrih ‘ala at-Taudhih',
        author: 'Khalid al-Azhari (w. 905 H)',
        definitionAr: 'التحذير تنبيه المخاطب على أمر مكروه ليجتنبه (بعامل: احذر/أحذّرك)، والإغراء حثه على أمر محمود ليلزمه (بعامل: الزمْ)، ويجب إضمار العامل مع «إياك» ومع التكرار والعطف.',
        explanationId: 'Kaidah kunci kapan Fi’ilnya WAJIB dibuang (dengan إِيَّاكَ, pengulangan, atau ‘Athaf) vs BOLEH ditampakkan (Ifrad tanpa إِيَّاكَ)!',
        url: 'https://shamela.ws/book/9985/1522',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap 3 Gaya Maf‘ūl Bih Maḥdzūf al-‘Āmil (Ikhtiṣāṣ, Taḥdzīr, Ighrā’)',
      rows: [
        {
          category: 'Al-Ikhtiṣāṣ (الاختصاص)',
          ruleAr: 'ضمير متكلم (نحن/أنا/لنا) + اسم ظاهر معرف بـ«أل» أو مضاف (منصوب بفعل «أخصّ» وجوبًا) + الخبر',
          conditionId: 'Hati-hati! «نَحْنُ الْعَرَبَ أَقْرَى النَّاسِ» → الْعَرَبَ (Manshub: Ikhtishash) & أَقْرَى (Khabar dari نَحْنُ)! Beda dengan «نَحْنُ الْعَرَبُ» (tanpa Khabar lain → الْعَرَبُ adalah Khabar Marfu’)!',
          exampleAr: 'نَحْنُ مَعَاشِرَ الْأَنْبِيَاءِ لَا نُورَثُ / أَنَا — أَيُّهَا الْعَبْدُ — فَقِيرٌ إِلَى رَبِّي',
          noteId: 'Termasuk pula «بِكُمُ اللَّهَ نَرْجُو الْفَضْلَ» dan «اللَّهُمَّ اغْفِرْ لَنَا أَيَّتُهَا الْعِصَابَةُ» (أَيّ Mabni Dhammah di posisi Nashab Ikhtishash)!',
        },
        {
          category: 'At-Taḥdzīr dengan «إِيَّاكَ» (Wajib Buang Fi‘il!)',
          ruleAr: '٤ صور: إِيَّاكَ وَالْكَسَلَ | إِيَّاكَ مِنَ الْكَسَلِ | إِيَّاكَ أَنْ تَكْسَلَ | إِيَّاكَ الْكَسَلَ (شاذ عند بعضهم)',
          conditionId: 'Pada «إِيَّاكَ وَالْكَسَلَ»: إِيَّاكَ Maf’ul dari «أُحَذِّرُكَ» mahdzuf wajib, dan وَالْكَسَلَ Maf’ul dari «احْذَرْ» mahdzuf wajib (atau ‘Athaf jumlah ke jumlah)!',
          exampleAr: 'إِيَّاكُمْ وَمُحْدَثَاتِ الْأُمُورِ / إِيَّاكَ وَالْأَسَدَ',
          noteId: 'Hadits Nabi ﷺ yang sangat masyhur! «مُحْدَثَاتِ» dibaca Kasrah karena Jamak Mu’annats Salim Manshub!',
        },
        {
          category: 'At-Taḥdzīr Tanpa إِيَّاكَ & Al-Ighrā’',
          ruleAr: 'الإفراد: يجوز ذكر العامل أو حذفه (الْأَسَدَ / الصِّدْقَ) | التكرار (الصِّدْقَ الصِّدْقَ) والعطف (نَاقَةَ اللَّهِ وَسُقْيَاهَا): يجب الحذف!',
          conditionId: 'Pengulangan & ‘Athaf menggantikan posisi Fi’il yang dibuang (لا يُجمع بين العوض والمعوض منه!).',
          exampleAr: 'فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا (QS. Asy-Syams: 13!)',
          noteId: 'Pada QS. Asy-Syams: 13, «نَاقَةَ» Manshub Tahdzir (تقديره: احْذَرُوا نَاقَةَ اللَّهِ)!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Bolehkah Tahdzīr dengan Dhamir Mutakallim («إِيَّايَ وَالشَّرَّ») atau Gha’ib?',
        detailId: 'Menurut Ibnu Malik (mengikuti sebagian syair & atsar ‘Umar radhiyallahu ‘anhu: «لِتَذْكُ لَكُمُ الْأَسَلُ وَإِيَّايَ وَأَنْ يَحْذِفَ أَحَدُكُمُ الْأَرْنَبَ»), Tahdzir dengan Mutakallim (إِيَّايَ) langka namun sah sastranya, sedangkan untuk Gha’ib (إِيَّاهُ) lebih langka lagi (Syadz).',
        exampleAr: 'إِيَّايَ وَأَنْ أَتَكَاسَلَ عَنْ طَلَبِ الْعِلْمِ',
        tribeOrSource: 'Audah al-Masalik (٤/ ٧٦) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'نَحْنُ طُلَّابُ الْعِلْمِ نُحِبُّ النَّحْوَ (dibaca Rafa’ padahal sudah ada Khabar نُحِبُّ!)',
        rightAr: 'نَحْنُ طُلَّابَ الْعِلْمِ نُحِبُّ النَّحْوَ (Manshub atas Ikhtishash!)',
        whyId: 'Karena Khabarnya sudah ada (نُحِبُّ النَّحْوَ), maka «طُلَّابَ الْعِلْمِ» adalah sisipan penjelas Dhamir (Ikhtishash) yang wajib Manshub!',
      },
    ],
    gundulReadingTipId:
      'Setiap membaca kitab kuning atau khutbah dan bertemu «نحن معاشر...» atau «إياك و...» atau dua kata identik di awal kalimat («الصلاةَ الصلاةَ!»، «اللهَ اللهَ في أصحابي!»), langsung baca FATHAH (Nashab) — jangan sekali-kali dibaca Mubtada’ Marfu’!',
    verbatimPassages: [
      {
        bookTitle: 'Irtisyaf adh-Dharab min Lisan al-‘Arab',
        pageLabel: '٥/ ٢٢٥١',
        url: 'https://shamela.ws/book/16595/2240',
        arabicText:
          'باب التحذير والإغراء: تقدّم الكلام فيه في باب المفعول به، وهو معمول لعامل محذوف وجوبًا مع «إياك» أو العطف أو التكرار، وجوازًا مع الإفراد.',
        translationId:
          'Bab Tahdzir dan Ighra’: ia merupakan Maf’ul Bih dari ‘amil yang wajib dibuang bersama «iyyaka», ‘athaf, atau pengulangan, dan boleh ditampakkan saat tunggal.',
      },
    ],
  },

  'l3-shifah-tafdhil': {
    moduleId: 'l3-shifah-tafdhil',
    etymologyAndDefinitionId:
      'Dua kata sifat musytaq kelas tinggi dalam Audah al-Masalik Jilid 3: (1) Aṣ-Ṣifah al-Musyabbahah (الصِّفَةُ الْمُشَبَّهَةُ بِاسْمِ الْفَاعِلِ — sifat tetap yang dibentuk dari Fi’il Lazim seperti حَسَنٌ، كَرِيمٌ، شُجَاعٌ) dengan 3 wajah I’rab Ma’mulnya, serta (2) Af‘al at-Tafḍīl (أَفْعَلُ التَّفْضِيلِ) dengan 4 pola pemakaian dan «Masalah al-Kuhl» yang legendaris!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'الصفة المشبهة: صفة مصوغة لغير تفضيل لإفادة الثبوت؛ ويأتي معمولها على ثلاثة أوجه: الرفع على الفاعلية، والنصب على التشبيه بالمفعول به (إن كان معرفة) أو التمييز (إن كان نكرة)، والجر بالإضافة.',
        explanationId: 'Bandingkan langsung: «زَيْدٌ حَسَنٌ وَجْهُهُ» (Fa’il), «حَسَنٌ الْوَجْهَ» (Syabih bil-Maf’ul), «حَسَنٌ وَجْهًا» (Tamyiz), dan «حَسَنُ الْوَجْهِ» (Mudhaf Ilaih)!',
        url: 'https://shamela.ws/book/11825/882',
      },
      {
        bookName: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        author: 'Baha’uddin Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'أفعل التفضيل لا يرفع الاسم الظاهر إلا في مسألة الكحل: أن يقع بعد نفي أو شبهه، ويكون مرفوعه أجنبيًا مفضلًا على نفسه باعتبارين!',
        explanationId: 'Memecahkan teka-teki terkenal: «مَا رَأَيْتُ رَجُلًا أَحْسَنَ فِي عَيْنِهِ الْكُحْلُ مِنْهُ فِي عَيْنِ زَيْدٍ»!',
        url: 'https://shamela.ws/book/9904/800',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 4 Pola Pemakaian Af‘al at-Tafḍīl + 3 Wajah Ma‘mūl Ṣifah Musyabbahah',
      rows: [
        {
          category: 'Tafḍīl 1: Tanpa الـ & Tanpa Idhafah (أَفْعَلُ مِنْ...)',
          ruleAr: 'يلزم الإفراد والتذكير دائمًا + يتصل به «مِنْ» (ظاهرة أو مقدرة)',
          conditionId: 'Berlaku sama untuk laki-laki, perempuan, dua, maupun jamak!',
          exampleAr: 'هِنْدٌ أَفْضَلُ مِنْ زَيْنَبَ / الرِّجَالُ أَكْثَرُ مِنْ ذَٰلِكَ',
          noteId: 'DILARANG berkata «هِنْدٌ فُضْلَى مِنْ زَيْنَبَ» — wajib tetap أَفْضَلُ!',
        },
        {
          category: 'Tafḍīl 2: Ber-Alif-Lam (الْأَفْعَلُ / الْفُضْلَى)',
          ruleAr: 'يجب مطابقته لما قبله (إفرادًا وتثنية وجمعًا وتذكيرًا وتأنيثًا) + يمنع دخول «مِنْ»!',
          conditionId: 'Tidak boleh ada «مِنْ» pembanding di belakangnya.',
          exampleAr: 'هُوَ الْأَفْضَلُ / هِيَ الْفُضْلَى / هُمَا الْأَفْضَلَانِ / هُمُ الْأَفَاضِلُ (الْأَفْضَلُونَ)',
          noteId: 'Kesalahan umum di berita Arab modern: «هو الأفضل من غيره» — secara Nahwu klasik itu keliru karena menggabung الـ dan مِنْ!',
        },
        {
          category: 'Tafḍīl 3 & 4: Muḍāf ke Nakirah vs Muḍāf ke Ma‘rifah',
          ruleAr: 'مضاف لنكرة: يلزم الإفراد والتذكير (هِنْدٌ أَفْضَلُ امْرَأَةٍ) | مضاف لمعرفة: يجوز الوجهان — الإفراد (الأكثر!) أو المطابقة!',
          conditionId: 'Kedua wajah hadir dalam Al-Qur’an: «أَكْبَرَ مُجْرِمِيهَا» (Mufrad) vs «أَكَابِرَ مُجْرِمِيهَا» (Jamak Muthabiq)!',
          exampleAr: 'وَلَتَجِدَنَّهُمْ أَحْرَصَ النَّاسِ (إفراد) / وَكَذَٰلِكَ جَعَلْنَا فِي كُلِّ قَرْيَةٍ أَكَابِرَ مُجْرِمِيهَا (مطابقة!)',
          noteId: 'Jika Mudhaf ke Ma’rifah dan tidak bermakna pembandingan sejati (mis. «أَصْغَرُ أَبْنَائِهِ»), maka wajib Muthabaqah!',
        },
        {
          category: '3 Wajah Ma‘mūl Ṣifah Musyabbahah + 1 Kasus Terlarang!',
          ruleAr: 'الرفع (فاعل) | النصب (مشبه بالمفعول / تمييز) | الجر (إضافة) — وتمنع الإضافة فقط في حالة واحدة: الصفة بـ«أل» والمعمول مجرد من «أل» (الحَسَنُ وجهٍ ✗!)',
          conditionId: 'Boleh «الْحَسَنُ الْوَجْهِ» (keduanya ber-الـ), «الْحَسَنُ وَجْهِ الْأَبِ» (Mudhaf ke ber-الـ), tapi DILARANG «الْحَسَنُ وَجْهٍ» atau «الْحَسَنُ وَجْهِهِ»!',
          exampleAr: 'زَيْدٌ حَسَنٌ وَجْهُهُ (رفع) / حَسَنٌ وَجْهًا (تمييز) / حَسَنُ الْوَجْهِ (جر)',
          noteId: 'Inilah ringkasan 36 kombinasi (6×6) terkenal yang dipelajari santri tingkat Alfiyyah!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Masalah al-Kuḥl (مسألة الكحل) — Kapan Isim Tafdhil Merafa’kan Isim Zhahir?',
        detailId: 'Asalnya Isim Tafdhil hanya merafa’kan Dhamir Mustatir (TIDAK boleh «مَرَرْتُ بِرَجُلٍ أَفْضَلَ مِنْهُ أَبُوهُ» menurut Jumhur). Satu-satunya pengecualian qiyasi adalah Masalah al-Kuhl: (1) didahului Nafi/Nahyi/Istifham, (2) Isim Zhahirnya bukan milik langsung (Ajnabi), dan (3) dibandingkan terhadap dirinya sendiri pada dua wadah berbeda: «مَا رَأَيْتُ رَجُلًا أَحْسَنَ فِي عَيْنِهِ الْكُحْلُ مِنْهُ فِي عَيْنِ زَيْدٍ» (الْكُحْلُ = Fa’il dari أَحْسَنَ)!',
        exampleAr: 'مَا مِنْ أَيَّامٍ أَحَبُّ إِلَى اللَّهِ فِيهَا الصَّوْمُ مِنْهُ فِي عَشْرِ ذِي الْحِجَّةِ',
        tribeOrSource: 'Audah al-Masalik (٣/ ٢٨١) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'هَٰذِهِ الْمَسْأَلَةُ هِيَ الْأَهَمُّ مِنْ غَيْرِهَا (menggabung الـ dengan مِنْ pada Tafdhil)',
        rightAr: 'هَٰذِهِ الْمَسْأَلَةُ أَهَمُّ مِنْ غَيْرِهَا atau هَٰذِهِ الْمَسْأَلَةُ هِيَ الْأَهَمُّ (atau الْعُظْمَى)',
        whyId: 'Dalam kaidah Nahwu fushha, الـ dan مِنْ tidak boleh bertemu pada satu Isim Tafdhil.',
      },
    ],
    gundulReadingTipId:
      'Ingat bahwa kata «خَيْرٌ» dan «شَرٌّ» (serta «حَبَّ» dalam syair) adalah Isim Tafdhil yang Hamzahnya dibuang karena sangat sering dipakai (asalnya أَخْيَرُ dan أَشَرُّ)! Maka hukumnya sama persis: «الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ»!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٣/ ٢٨١',
        url: 'https://shamela.ws/book/11825/920',
        arabicText:
          'لا يرفع أفعل التفضيل الظاهر قياسًا إلا إذا صح وقوع فعل بمعناه موقعه، وذلك بأن يقع صفة لنكرة مسبوقة بنفي أو شبهه، ويكون مرفوعه أجنبيًا مفضلًا على نفسه باعتبارين كمسألة الكحل.',
        translationId:
          'Af’al at-Tafdhil tidak merafa’kan Isim Zhahir secara qiyasi kecuali bila layak digantikan Fi’il semakna, yakni menjadi sifat bagi Nakirah setelah Nafi/sesamanya dan marfu’-nya berupa benda ajnabi yang dibandingkan dengan dirinya sendiri dalam dua kondisi seperti Masalah al-Kuhl.',
      },
    ],
  },

  'l3-asma-afal-nun': {
    moduleId: 'l3-asma-afal-nun',
    etymologyAndDefinitionId:
      'Dua bab morfologi-sintaksis unik di Audah al-Masalik Jilid 4: (1) Asmā’ al-Af‘āl wa al-Aṣwāt (أَسْمَاءُ الْأَفْعَالِ — kata berstatus Isim Mabni tetapi bermakna & beramal seperti Fi’il, seperti هَيْهَاتَ، شَتَّانَ، أُفٍّ، صَهْ، آمِينَ، عَلَيْكُمْ، هَاتِ), dan (2) Nūnā at-Taukīd (نُونَا التَّوْكِيدِ الثَّقِيلَةُ وَالْخَفِيفَةُ) dengan 4 syarat wajibnya serta perubahan akhir Fi’il ketika ditempeli Nun Taukid!',
    crossBookDefinitions: [
      {
        bookName: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        author: 'Baha’uddin Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'أسماء الأفعال ألفاظ تقوم مقام الأفعال في الدلالة على معناها وفي عملها؛ وتكون بمعنى الأمر وهو الكثير (مه، آمين، صه)، وبمعنى الماضي (هيهات، شتان)، وبمعنى المضارع (أوّه، وي، أفّ).',
        explanationId: 'Menegaskan juga satu pola Qiyasi dari semua Fi’il Tsulatsi Muta’addi: «فَعَالِ» Mabni Kasrah seperti نَزَالِ (= انزل)، تَرَاكِ (= اترك)، حَذَارِ (= احذر)!',
        url: 'https://shamela.ws/book/9904/972',
      },
      {
        bookName: 'Syarh al-Kafiyah asy-Syafiyah',
        author: 'Imam Ibnu Malik (w. 672 H)',
        definitionAr: 'واحكم بتنكير الذي ينوّن منها، وتعريف سواه بيّن... وليس منها ما يرى محتملًا ضمير رفع بارزًا متصلًا.',
        explanationId: 'Kunci emas perbedaan Tanwin pada Isim Fi’il: «صَهْ» (tanpa tanwin = diamlah dari topik INI — Ma’rifah) vs «صَهٍ» (bertanwin = diamlah dari SEMUA pembicaraan — Nakirah)!',
        url: 'https://shamela.ws/book/12024/1388',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 3 Jenis Ism Fi‘il + 4 Syarat Wajib Nūn Taukīd & Aturan Penempelannya',
      rows: [
        {
          category: 'Ism Fi‘il Māḍī (بمعنى الماضي)',
          ruleAr: 'هَيْهَاتَ (بَعُدَ)، شَتَّانَ (افْتَرَقَ)، سُرْعَانَ (سَرُعَ)',
          conditionId: 'Merafa’kan Fa’il tepat setelahnya (dan Ma’mulnya tidak boleh mendahului Isim Fi’il!).',
          exampleAr: 'هَيْهَاتَ هَيْهَاتَ لِمَا تُوعَدُونَ (مَا: فاعل واللام زائدة عند البصريين)',
          noteId: 'Beda dengan Fi’il: Isim Fi’il tidak pernah menerima tanda Fi’il (تْ، ي، نّ) dan tidak menjazmkan Mudhari’ setelah Fa’ (kecuali Rafa’!).',
        },
        {
          category: 'Ism Fi‘il Muḍāri‘ (بمعنى المضارع)',
          ruleAr: 'أُفٍّ (أَتَضَجَّرُ)، وَيْ (أَعْجَبُ)، آهٍ / أَوَّهْ (أَتَوَجَّعُ)، قَطْ (يَكْفِي)',
          conditionId: 'Fa’ilnya umumnya Dhamir Mustatir (أَنَا).',
          exampleAr: 'فَلَا تَقُل لَّهُمَا أُفٍّ / وَيْكَأَنَّهُ لَا يُفْلِحُ الْكَافِرُونَ',
          noteId: 'Dalam QS. Al-Qashash: 82 «وَيْكَأَنَّهُ», menurut Al-Khalil & Sibawayh tersusun dari وَيْ (Isim Fi’il) + كَأَنَّهُ!',
        },
        {
          category: 'Ism Fi‘il Amr (Murtajal, Manqul, Ma‘dul)',
          ruleAr: 'مرتجل: صَهْ، مَهْ، آمِينَ، حَيَّ، هَلُمَّ (حجازي!) | منقول عن جار/ظرف/مصدر: عَلَيْكُمْ، إِلَيْكَ، دُونَكَ، مَكَانَكَ، رُوَيْدَ | معدول: نَزَالِ، حَذَارِ',
          conditionId: 'Dialek Hijaz memakai هَلُمَّ sebagai Isim Fi’il (1 bentuk untuk semua: «هَلُمَّ إِلَيْنَا» — QS. Al-Ahzab: 18), sedangkan Bani Tamim menjadikannya Fi’il Amr (هَلُمُّوا، هَلُمِّي)!',
          exampleAr: 'عَلَيْكُمْ أَنفُسَكُمْ (أَنفُسَكُمْ: مفعول به لاسم الفعل عَلَيْكُمْ!)',
          noteId: 'Lihat QS. Al-Ma’idah: 105! «أَنفُسَكُمْ» Manshub sebagai Maf’ul Bih dari «عَلَيْكُمْ» (= الْزَمُوا أَنفُسَكُمْ)!',
        },
        {
          category: '4 Syarat WAJIB Nūn Taukīd pada Muḍāri‘',
          ruleAr: '١- جواب لقسم ٢- مثبت ٣- دال على الاستقبال ٤- متصل بلام القسم بلا فاصل!',
          conditionId: 'Jika ada pemisah («وَلَسَوْفَ يُعْطِيكَ»), atau Nafi («تَاللَّهِ تَفْتَأُ»), atau bermakna sekarang («وَاللَّهِ لَأَقُومُ الْآنَ») → HARAM Nun Taukid! Setelah Thalab (Amr/Nahyi/Istifham) → JA’IZ; setelah «إِمَّا» → BANYAK!',
          exampleAr: 'وَتَاللَّهِ لَأَكِيدَنَّ أَصْنَامَكُم / فَلَا تَحْسَبَنَّ اللَّهَ مُخْلِفَ وَعْدِهِ',
          noteId: 'Ketika Nun Taukid masuk ke Jamak «تَكْتُبُونَ» → Nun Rafa’ dibuang (cegah 3 Nun), lalu Wawu dibuang (cegah 2 Sukun) → «لَتَكْتُبُنَّ»! (Dengan Alif Itsnain: «لَتَكْتُبَانِّ» — Nun dikasrahkan!).',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Hukum Khusus Nūn Taukīd Khafīfah (نْ) Saat Waqaf & Bertemu Sukun!',
        detailId: 'Nun Taukid Khafifah TIDAK boleh masuk setelah Alif Itsnain atau Nun Niswah (menurut Jumhur), wajib dibuang jika bertemu huruf Sukun («لَا تُهِينِ الْفَقِيرَ» asalnya لَا تُهِينَنْ!), dan saat Waqaf setelah Fathah berubah menjadi Alif seperti Tanwin: «لَنَسْفَعًا» (QS. Al-‘Alaq: 15) dan «وَلَيَكُونًا» (QS. Yusuf: 32)!',
        exampleAr: 'لَنَسْفَعًا بِالنَّاصِيَةِ (أصلها: لَنَسْفَعَنْ بنون التوكيد الخفيفة!)',
        tribeOrSource: 'Audah al-Masalik (٤/ ١٢١) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira «لَنَسْفَعًا» dan «وَلَيَكُونًا» dalam Al-Qur’an adalah Isim karena terlihat bertanwin!',
        rightAr: 'Keduanya Fi’il Mudhari’ Mabni atas Fathah yang ditempeli Nūn Taukīd Khafīfah (لَنَسْفَعَنْ / وَلَيَكُونَنْ) dan ditulis dengan Alif mengikuti kaidah waqaf!',
        whyId: 'Fi’il TIDAK pernah menerima Tanwin; itu adalah rasm mushaf untuk Nun Taukid Khafifah.',
      },
    ],
    gundulReadingTipId:
      'Setiap melihat «عليك بـ... / عليك الصبرَ / دونك الكتابَ / رويدَ أخاك» di kitab-kitab adab dan nasihat, itu BUKAN Jar-Majrur biasa — melainkan Isim Fi’il Amr (الْزَمْ / خُذْ / أَمْهِلْ) yang menashabkan kata setelahnya sebagai Maf’ul Bih!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        pageLabel: '٣/ ٣٠٢–٣٠٣',
        url: 'https://shamela.ws/book/9904/972',
        arabicText:
          'أسماء الأفعال ألفاظ تقوم مقام الأفعال في الدلالة على معناها وفي عملها؛ وتكون بمعنى الأمر وهو الكثير فيها كـ«مه» بمعنى اكفف و«آمين» بمعنى استجب، وتكون بمعنى الماضي كـ«شتان» بمعنى افترق، وبمعنى المضارع كـ«أوّه» و«وي».',
        translationId:
          'Asma’ al-Af’al adalah lafazh yang menempati kedudukan Fi’il dalam makna dan amalnya: terbanyak bermakna Amr (Mah, Amin), sebagian bermakna Madhi (Syattana), dan sebagian bermakna Mudhari’ (Awwah, Wai).',
      },
    ],
  },

  'l3-law-amma-lawla': {
    moduleId: 'l3-law-amma-lawla',
    etymologyAndDefinitionId:
      'Bab Partikel Syarṭ Ghair Jāzimah & Tafṣīl (لَوْ، أَمَّا، لَوْلَا، لَوْمَا) — Audah al-Masalik Jilid 4 & Mughni al-Labib! Keempat partikel ini menyimpan puluhan nuansa akidah, tafsir, dan retorika (seperti hukum «لَوْلَا» yang membuang Khabarnya secara wajib, rahasia «أَمَّا» pengganti Syarth + Fa’ wajibnya, dan perbedaan «لَوْ» Syarthiyyah vs Mashdariyyah).',
    crossBookDefinitions: [
      {
        bookName: 'Mughni al-Labib ‘an Kutub al-A‘arib',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'لَوْ على خمسة أوجه (الأشهر: الامتناعية الشرطية، والمصدرية بعد ودّ، وللعرض والتمني)؛ وأمّا حرف شرط وتفصيل وتوكيد يقوم مقام «مهما يكن من شيء» وتلزم الفاء جوابها.',
        explanationId: 'Mengoreksi definisi populer «حرف امتناع لامتناع» yang kurang presisi untuk ayat seperti «وَلَوْ أَنَّمَا فِي الْأَرْضِ مِن شَجَرَةٍ أَقْلَامٌ... مَّا نَفِدَتْ كَلِمَاتُ اللَّهِ» (karena meski syarat tak ada, kalimat Allah tetap tak habis!).',
        url: 'https://shamela.ws/book/6972/320',
      },
      {
        bookName: 'Al-Inshaf fi Masa’il al-Khilaf',
        author: 'Ibnu al-Anbari (w. 577 H)',
        definitionAr: 'ذهب الكوفيون إلى أن «لولا» ترفع الاسم بعدها، وذهب البصريون إلى أنه يرتفع بالابتداء وخبره محذوف وجوبًا تقديره «موجود».',
        explanationId: 'Masalah ke-10 dalam Al-Inshaf: analisis tajam penyebab Rafa’nya Isim setelah «لَوْلَا زَيْدٌ لَأَكْرَمْتُكَ».',
        url: 'https://shamela.ws/book/7362/56',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap لَوْ, أَمَّا, لَوْلَا / لَوْمَا (Makna, Struktur, & Wajib Buang Khabar)',
      rows: [
        {
          category: 'لَوْ الشرطية vs لَوْ المصدرية',
          ruleAr: 'الشرطية: حرف لما كان سيقع لوقوع غيره (جوابها ماض مثبت بـ«لَـ» غالبًا، أو منفي بـ«ما» بلا لام) | المصدرية: بمعنى «أنْ» بعد «وَدَّ / يَوَدُّ»',
          conditionId: 'Jika setelah لَوْ langsung masuk أَنَّ + Isim + Khabarnya («وَلَوْ أَنَّهُمْ صَبَرُوا»), Mashdar Mu’awwalnya menjadi FA’IL dari «ثَبَتَ» yang dibuang (menurut Sibawayh) atau Mubtada’ (menurut Mubarrad/Zajjaj)!',
          exampleAr: 'وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَن فِي الْأَرْضِ / يَوَدُّ أَحَدُهُمْ لَوْ يُعَمَّرُ أَلْفَ سَنَةٍ',
          noteId: 'Untuk لَوْ Washliyyah («تَصَدَّقُوا وَلَوْ بِشِقِّ تَمْرَةٍ»), Jawabnya dibuang karena ditunjukkan kalimat sebelumnya!',
        },
        {
          category: 'أَمَّا (حرف شرط وتفصيل وتوكيد)',
          ruleAr: 'تنوب عن «مهما يكن من شيء» + يجب فصلها عن فاء الجواب بجزء من الجواب (مبتدأ/مفعول/ظرف/شرط)!',
          conditionId: 'Dilarang langsung «أَمَّا فـ...»! Harus disisipkan 1 unsur di antaranya — contohnya pada QS. Adh-Dhuha: 9 «فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ» (الْيَتِيمَ = Maf’ul Bih Muqaddam dari تَقْهَرْ!).',
          exampleAr: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ۝ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ',
          noteId: 'Fa’ Jawab «أَمَّا» hanya boleh dibuang dalam qawl mahdzuf (QS. Ali ‘Imran: 106 «فَأَمَّا الَّذِينَ اسْوَدَّتْ وُجُوهُهُمْ أَكَفَرْتُمْ» = فَيُقَالُ لَهُمْ أَكَفَرْتُمْ)!',
        },
        {
          category: 'لَوْلَا & لَوْمَا (2 Fungsi Berbeda Total!)',
          ruleAr: '١- للامتناع للوجود (تدخل على الاسمية: مبتدأ وخبره «موجود» محذوف وجوبًا!) ٢- للتحضيض والعرض (تدخل على الفعلية: هَلَّا!)',
          conditionId: 'Jika Khabar setelah لَوْلَا berupa sifat KHUSUS yang tak bisa ditebak (Kaun Muqayyad), ia BOLEH/WAJIB disebut! («لَوْلَا زَيْدٌ مُحْسِنٌ إِلَيَّ مَا أَتَيْتُهُ»).',
          exampleAr: 'لَوْلَا أَنتُمْ لَكُنَّا مُؤْمِنِينَ (امتناع لوجود) | لَوْلَا أُنزِلَ عَلَيْهِ مَلَكٌ (تحضيض = هَلَّا!)',
          noteId: 'Kesalahan sangat sering: menerjemahkan «لَوْلَا» sebelum Fi’il sebagai «kalau bukan karena» — padahal artinya «mengapa tidak...!» (Tahdhidh)!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Misteri «لَوْلَايَ / لَوْلَاكَ / لَوْلَاهُ» (Sibawayh vs Al-Akhfasy!)',
        detailId: 'Asalnya setelah لَوْلَا adalah Dhamir Munfashil Rafa’ («لَوْلَا أَنْتُمْ» — QS. Saba’: 31). Tapi dalam syair & ucapan Arab fasih muncul Dhamir Muttashil («لَوْلَاكَ / لَوْلَايَ»)! Sibawayh berkata لَوْلَا di situ menjadi Huruf Jar khusus untuk Dhamir (mahallnya tetap Rafa’ Mubtada’), sedangkan Al-Akhfasy berkata Dhamir Jar dipinjam menggantikan Dhamir Rafa’!',
        exampleAr: 'وَمَا كُلُّ مَن يُبْدِي الْبَشَاشَةَ كَائِنًا ۞ أَخَاكَ إِذَا لَمْ تُلْفِهِ لَكَ مُنْجِدَا / لَوْلَاكَ لَمَا جِئْتُ',
        tribeOrSource: 'Audah al-Masalik (٤/ ٢٣٠) & Mughni al-Labib',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'فَأَمَّا الْيَتِيمُ فَلَا تَقْهَرْ (me-rafakan الْيَتِيمَ karena mengira Mubtada’!)',
        rightAr: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ (Manshub sebagai Maf’ul Bih Muqaddam dari تَقْهَرْ!)',
        whyId: 'Fi’il تَقْهَرْ tidak membawa Dhamir «هُ», sehingga ia langsung menashabkan الْيَتِيمَ di depannya!',
      },
    ],
    gundulReadingTipId:
      'Saat membaca kitab tafsir/hadits dan ketemu «لولا», langsung lihat kata TEPAT DI BELAKANGNYA: jika Isim («لولا فضل الله») → artinya «kalaulah bukan karena...» (Khabar mahdzuf); jika Fi’il («لولا ينهاهم / لولا جاءوا») → artinya «mengapa tidak...!» (Tahdhidh/Tawbikh)!',
    verbatimPassages: [
      {
        bookTitle: 'Al-Inshaf fi Masa’il al-Khilaf',
        pageLabel: '١/ ٦٠',
        url: 'https://shamela.ws/book/7362/56',
        arabicText:
          'مسألة ١٠ [القول في العامل في الاسم المرفوع بعد لولا]: ذهب الكوفيون إلى أن «لولا» ترفع الاسم بعدها نحو «لولا زيدٌ لأكرمتك»، وذهب البصريون إلى أنه يرتفع بالابتداء.',
        translationId:
          'Masalah ke-10 tentang ‘amil Isim Marfu’ setelah Lawla: Ulama Kufah berpendapat «lawla» sendirilah yang merafa’kan Isim setelahnya, sedangkan Bashrah berpendapat ia dirafa’kan oleh Ibtida’ (dan Khabarnya dibuang wajib).',
      },
    ],
    extraSentences: [
      {
        id: 'l3-amma-q-dhuha9',
        titleId: 'QS. Adh-Dhuha: 9 — Amma Syarthiyyah + Maf’ul Bih Muqaddam + Fa’ Jawab',
        sourceType: 'quran',
        sourceLabel: 'QS. Adh-Dhuha: 9 (Terverifikasi Tafsir MCP)',
        sourceUrl: 'https://shamela.ws/book/6972/320',
        fullArabic: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ',
        translationId: 'Maka terhadap anak yatim, janganlah engkau berlaku sewenang-wenang.',
        structureType: 'Uslub Amma at-Tafshiliyyah + Maf’ul Muqaddam',
        words: [
          {
            id: 'w1',
            arabic: 'فَأَمَّا',
            gundul: 'فاما',
            transliteration: 'fa-ammā',
            meaningId: 'Maka adapun',
            wordType: 'harf',
            roleAr: 'الفاء فصيحة/عاطفة + أمّا حرف شرط وتفصيل وتوكيد',
            roleId: 'Huruf Syarth, Tafshil, & Taukid',
            irabCase: 'mabni',
            signAr: 'مبني على السكون',
            signId: 'Mabni Sukun',
            irabFullAr: 'الْفَاءُ لِلتَّفْرِيعِ، وَأَمَّا حَرْفُ شَرْطٍ وَتَفْصِيلٍ وَتَوْكِيدٍ مَبْنِيٌّ عَلَى السُّكُونِ',
            explanationId: 'Menggantikan kalimat «مَهْمَا يَكُنْ مِنْ شَيْءٍ» dan mewajibkan satu pemisah sebelum Fa’ Jawab.',
          },
          {
            id: 'w2',
            arabic: 'الْيَتِيمَ',
            gundul: 'اليتيم',
            transliteration: 'al-yatīma',
            meaningId: 'anak yatim',
            wordType: 'isim',
            roleAr: 'مفعول به مقدم منصوب',
            roleId: 'Maf’ul Bih Muqaddam (Manshub)',
            irabCase: 'nashab',
            signAr: 'الفتحة الظاهرة',
            signId: 'Fathah Zhahirah',
            amilId: 'w4',
            amilExplanation: 'Dinashabkan oleh Fi’il تَقْهَرْ yang diakhirkan!',
            irabFullAr: 'مَفْعُولٌ بِهِ مُقَدَّمٌ لِلْفِعْلِ «تَقْهَرْ» مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الْفَتْحَةُ الظَّاهِرَةُ',
            explanationId: 'Didahulukan tepat setelah أَمَّا sebagai pemisah wajib sebelum Fa’ Jawab sekaligus untuk penekanan (Ihtimam) terhadap anak yatim!',
          },
          {
            id: 'w3',
            arabic: 'فَلَا',
            gundul: 'فلا',
            transliteration: 'fa-lā',
            meaningId: 'maka janganlah',
            wordType: 'harf',
            roleAr: 'فاء رابطة لجواب أمّا + لا الناهية الجازمة',
            roleId: 'Fa’ Jawab Amma + La Nahiyah',
            irabCase: 'jazm',
            signAr: 'الفاء رابطة ولا ناهية جازمة',
            signId: 'Fa’ Rabithah + La Penjazm',
            irabFullAr: 'الْفَاءُ رَابِطَةٌ لِجَوَابِ أَمَّا، وَلَا نَاهِيَةٌ جَازِمَةٌ',
            explanationId: 'Fa’ ini tidak menghalangi kerja Fi’il تَقْهَرْ terhadap kata الْيَتِيمَ di depannya karena asalnya berada di depan الْيَتِيمَ (lalu digeser ke belakang demi syarat أَمَّا)!',
          },
          {
            id: 'w4',
            arabic: 'تَقْهَرْ',
            gundul: 'تقهر',
            transliteration: 'taqhar',
            meaningId: 'engkau berlaku sewenang-wenang',
            wordType: 'fiil',
            roleAr: 'فعل مضارع مجزوم بـ«لا» الناهية',
            roleId: 'Fi’il Mudhari’ Majzum',
            irabCase: 'jazm',
            signAr: 'السكون الظاهر',
            signId: 'Sukun Zhahir',
            amilId: 'w3',
            amilExplanation: 'Dijazmkan oleh لَا Nahiyah',
            irabFullAr: 'فِعْلٌ مُضَارِعٌ مَجْزُومٌ بِلَا النَّاهِيَةِ وَعَلَامَةُ جَزْمِهِ السُّكُونُ، وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ تَقْدِيرُهُ أَنْتَ',
            explanationId: 'Aksi utamanya langsung bekerja ke belakang (مفعول مقدم: الْيَتِيمَ).',
          },
        ],
      },
    ],
  },

  'l3-hikayah-tanits-taksir': {
    moduleId: 'l3-hikayah-tanits-taksir',
    etymologyAndDefinitionId:
      'Empat bab jembatan Nahwu–Sharaf di Audah al-Masalik Jilid 4: (1) Al-Ḥikāyah (الْحِكَايَةُ — mengutip ulang kata persis sesuai harakat penanya dengan «أَيٌّ» atau «مَنْ» seperti «مَنْ زَيْدًا؟»), (2) At-Ta’nīts & Maqṣūr-Mamdūd (aturan pembentukan Mutsanna & Jamak Salim untuk kata seperti عَصَا، مُصْطَفَى، صَحْرَاء، سَمَاء), serta (3) Jamak Taksīr (4 wazan Qillah untuk 3–10 vs 23+ wazan Katsrah untuk 11–tak terhingga)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'أبنية جموع القلة أربعة: أَفْعِلَة (أَرْغِفَة)، أَفْعُل (أَنْفُس)، فِعْلَة (فِتْيَة)، أَفْعَال (أَقْلَام)؛ وما عداها جموع كثرة (تستعمل من ١١ إلى ما لا نهاية).',
        explanationId: 'Memahami Qillah vs Katsrah mengungkap rahasia balaghah Al-Qur’an (mengapa «أَيَّامًا مَّعْدُودَاتٍ» dan «سَبْعَةُ أَبْحُرٍ» pakai Qillah sedangkan «الْبِحَارُ» pakai Katsrah!).',
        url: 'https://shamela.ws/book/11825/1305',
      },
      {
        bookName: 'Al-Mumti‘ al-Kabir fi at-Tashrif',
        author: 'Ibnu ‘Ushfur al-Isybili (w. 669 H)',
        definitionAr: 'الممدود عند التثنية: إن كانت همزته أصلية بقيت (قُرَّاءَانِ)، وإن كانت للتأنيث قُلبت واوًا (صَحْرَاوَانِ)، وإن كانت منقلبة عن أصل جاز الوجهان (كِسَاءَانِ / كِسَاوَانِ).',
        explanationId: '3 rumus mutlak perubahan Hamzah Mamdud ketika ditasniyahkan atau dijamakkan!',
        url: 'https://shamela.ws/book/8667/7',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap Ḥikāyah, Ta’nīts / Maqṣūr / Mamdūd, & Jamak Qillah vs Katsrah',
      rows: [
        {
          category: 'Al-Ḥikāyah (mengutip harakat lawan bicara)',
          ruleAr: 'بعد «أَيّ» (مع النكرة وقفًا ووصلًا): «جاءني رجلٌ» → «أَيٌّ؟» | «رأيت رجلًا» → «أَيًّا؟» | بعد «مَنْ» (وقفًا فقط!): «مَنَا؟ / مَنُو؟ / مَنِي؟» | وفي العلم (عند الحجازيين): «رأيت زيدًا» → «مَنْ زَيْدًا؟»',
          conditionId: 'Hanya Ahlul Hijaz yang menghikayahkan Nama (مَنْ زَيْدًا؟); Bani Tamim selalu me-rafakannya (مَنْ زَيْدٌ؟)!',
          exampleAr: 'قَالُوا: «ضَرَبْتُ رَجُلَيْنِ» ← قُلْتَ: «مَنَيْنْ؟» أو «أَيَّيْنِ؟»',
          noteId: 'Termasuk pula Hikayat Jumlah utuh seperti nama orang «تَأَبَّطَ شَرًّا» — I’rabnya Muqaddar bil-Hikayah!',
        },
        {
          category: 'Ta’nīts & Wazan Sifat Tanpa ة (فَعُول/فَعِيل)',
          ruleAr: 'فَعُول بمعنى فَاعِل (صَبُور، شَكُور) وفَعِيل بمعنى مَفْعُول (جَرِيح، قَتِيل): يستوي فيها المذكر والمؤنث (امْرَأَةٌ صَبُورٌ / جَرِيحٌ)!',
          conditionId: 'SEBALIKNYA: فَعُول bermakna Maf’ul (حَلُوبَة، رَكُوبَة) dan فَعِيل bermakna Fa’il (كَرِيمَة، رَحِيمَة) WAJIB pakai ة untuk Mu’annats!',
          exampleAr: 'اِمْرَأَةٌ صَبُورٌ وَجَرِيحٌ (بلا تاء!) | اِمْرَأَةٌ كَرِيمَةٌ (بالتاء!)',
          noteId: 'Kaidah ini berlaku bila Maushufnya disebut; bila dibuang («رَأَيْتُ قَتِيلَةً») pakai ة agar jelas Mu’annats!',
        },
        {
          category: 'Mutsannā Maqṣūr & Mamdūd',
          ruleAr: 'المقصور: إن كانت ألفه ثالثة رُدّت لأصلها (عَصَوَانِ، فَتَيَانِ)، وإن كانت رابعة فأكثر قُلبت ياءً (مُصْطَفَيَانِ، مُسْتَشْفَيَانِ) | الممدود: أصلية تبقى، للتأنيث ← واو، منقلبة ← الوجهان',
          conditionId: 'Trik cek asal Alif ke-3: lihat tulisan mushaf/kamus — Alif tegak (عَصَا، دَعَا) asalnya Wawu; Alif bengkok (فَتًى، هُدًى) asalnya Ya’!',
          exampleAr: 'عَصَا ← عَصَوَانِ | فَتًى ← فَتَيَانِ | صَحْرَاء ← صَحْرَاوَانِ | سَمَاء ← سَمَاءَانِ / سَمَاوَانِ',
          noteId: 'Pada Jamak Mudzakkar Salim Maqshur, Alifnya dibuang dan Fathah sebelumnya tetap: «مُصْطَفَوْنَ / الْأَعْلَوْنَ»!',
        },
        {
          category: '4 Wazan Jamak Qillah (3–10) vs Katsrah (11+)',
          ruleAr: 'القلة ٤ فقط: أَفْعِلَة، أَفْعُل، فِعْلَة، أَفْعَال | الكثرة: فُعْل، فُعُل، فُعَل، فِعَل، فَعَلَة، فُعَلَاء، أَفْعِلَاء، فَوَاعِل، مَفَاعِل...',
          conditionId: 'Terkadang keduanya saling menggantikan jika salah satunya tidak punya bentuk lain (mis. رِجَال dipakai meski jumlahnya 3, dan قُرُوء pada QS. Al-Baqarah: 228 «ثَلَاثَةَ قُرُوءٍ»!).',
          exampleAr: 'أَرْغِفَة، أَبْحُر، فِتْيَة، أَقْلَام (قلة) | بِحَار، فِتْيَان، قُلُوب، عُلَمَاء (كثرة)',
          noteId: 'Jamak Mudzakkar/Mu’annats Salim tanpa الـ istighraq juga dinilai Qillah (3–10)!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Muwāfaqah Jamak Taksir dengan Makna (Ta’nīts Ghair Haqiqi)',
        detailId: 'Setiap Jamak Taksir (bahkan untuk laki-laki seperti الرِّجَال، الْعُلَمَاء) boleh diperlakukan Mu’annats pada Fi’ilnya atas makna «الجَمَاعَة» («قَالَتِ الْأَعْرَابُ آمَنَّا» — QS. Al-Hujurat: 14)!',
        exampleAr: 'قَالَتِ الْأَعْرَابُ / كَذَّبَتْ قَوْمُ نُوحٍ الْمُرْسَلِينَ',
        tribeOrSource: 'Audah al-Masalik (٤/ ٣٠٠) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'صَحْرَاءَانِ / حَمْرَاءَاتٌ (membiarkan Hamzah Ta’nits tetap Hamzah!)',
        rightAr: 'صَحْرَاوَانِ / حَمْرَاوَاتٌ (wajib diubah menjadi Wawu!)',
        whyId: 'Karena Hamzah pada صَحْرَاء dan حَمْرَاء adalah Hamzah Za’idah lit-Ta’nits (akarnya ص-ح-ر dan ح-م-ر), wajib diubah menjadi Wawu!',
      },
    ],
    gundulReadingTipId:
      'Ketika menemukan kata «قَتِيل / جَرِيح / أَسِير» atau «صَبُور / غَفُور» mensifati kata Mu’annats tanpa Ta’ Marbuthah («امْرَأَةٌ صَبُورٌ»), jangan mengira ada salah cetak — itulah keindahan kaidah Ta’nits bahasa Arab klasik!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh at-Tashrih ‘ala at-Taudhih',
        pageLabel: '٢/ ٥٠٠',
        url: 'https://shamela.ws/book/9985/1522',
        arabicText:
          'أبنية جموع القلة أربعة: أَفْعِلَة وأَفْعُل وفِعْلَة وأَفْعَال، وهي لثلاثة إلى عشرة؛ وما عداها من أبنية التكسير فجموع كثرة، وهي لما فوق العشرة إلى ما لا يتناهى، وقد ينوب كل منهما عن الآخر.',
        translationId:
          'Pola Jamak Qillah ada empat: Af’ilah, Af’ul, Fi’lah, dan Af’al (untuk 3–10); selainnya adalah Jamak Katsrah (untuk >10 hingga tak terbatas), dan terkadang salah satunya menggantikan yang lain.',
      },
    ],
  },

  'l3-tashghir-nasab-waqf': {
    moduleId: 'l3-tashghir-nasab-waqf',
    etymologyAndDefinitionId:
      'Penutup paripurna kurikulum Audah al-Masalik Jilid 4 & Alfiyyah Ibn Malik: 3 bab puncak Sharaf-Nahwu yaitu (1) At-Taṣghīr (التَّصْغِيرُ — pengecilan, kasih sayang, pengagungan, atau pendeknya jarak/waktu lewat 3 wazan saja!), (2) An-Nasab (النَّسَبُ — penambahan Ya’ Musyaddadah bertasydid dengan puluhan kaidah peluluhan yang wajib dikuasai untuk membaca nisbah ulama di kitab biografi!), dan (3) Al-Waqf (الْوَقْفُ — tata cara berhenti di akhir kalimat beserta Ha’ as-Sakt!).',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        author: 'Ibnu Hisyam al-Anshari (w. 761 H)',
        definitionAr: 'للتصغير ثلاثة أوزان فقط: فُعَيْل للثلاثي (قُلَيْم)، وفُعَيْعِل للرباعي (دُرَيْهِم)، وفُعَيْعِيل للخماسي الذي رابعه حرف مد (عُصَيْفِير، مِفْتَاح ← مُفَيْتِيح).',
        explanationId: 'Menegaskan juga Tashghir at-Tarkhim (membuang semua huruf tambahan lalu ditashghir akarnya: أَحْمَد ← حُمَيْد، أَسْوَد ← سُوَيْد)!',
        url: 'https://shamela.ws/book/11825/1350',
      },
      {
        bookName: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        author: 'Baha’uddin Ibnu ‘Aqil (w. 769 H)',
        definitionAr: 'النسب: إلحاق ياء مشددة بآخر الاسم مكسورًا ما قبلها للدلالة على نسبته إلى المجرد منها؛ ويُحذف لها تاء التأنيث مطلقًا (مَكَّة ← مَكِّيّ) وياء «فَعِيلَة» الصحيح العين غير المضعف (حَنِيفَة ← حَنَفِيّ، مَدِينَة ← مَدَنِيّ).',
        explanationId: 'Inilah alasan mengapa nisbah kepada Imam Abu Hanifah adalah «حَنَفِيّ» (bukan حَنِيفِيّ!) dan kepada al-Madinah adalah «مَدَنِيّ»!',
        url: 'https://shamela.ws/book/9904/1290',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks 3 Wazan Taṣghīr + Kaidah Emas Nasab Ulama + Hukum Waqf & Hā’ as-Sakt',
      rows: [
        {
          category: '3 Wazan Taṣghīr + 5 Tujuan Maknanya',
          ruleAr: 'فُعَيْل (رُجَيْل، بُنَيّ، عُبَيْد) | فُعَيْعِل (جُعَيْفِر، مَسَيْجِد) | فُعَيْعِيل (مُفَيْتِيح، كُتَيِّب ← كُتَيِّب)',
          conditionId: '5 Faedah Tashghir: (1) Taḥqīr/kecil fisik (كُتَيِّب), (2) Taḥabbub/kasih sayang (يَا بُنَيَّ، عُبَيْدِي), (3) Taqrīb jarak/waktu (قُبَيْلَ الْفَجْرِ، فُوَيْقَ ذَٰلِكَ), (4) Taqlīl jumlah (دُرَيْهِمَات), dan (5) Ta‘ẓīm/kengerian (دُوَيْهِيَة = bencana dahsyat)!',
          exampleAr: 'شَمْس ← شُمَيْسَة (تردّ التاء للثلاثي المؤنث المعنوي!) | بَاب ← بُوَيْب (يردّ حرف العلة لأصله!)',
          noteId: 'Tashghir adalah "mesin X-ray Sharaf": ia mengembalikan huruf yang hilang atau berubah (أَخ ← أُخَيّ، بَاب ← بُوَيْب، نَاب ← نُيَيْب)!',
        },
        {
          category: 'Kaidah Emas Nasab: فَعِيلَة / فُعَيْلَة & Nama Majemuk',
          ruleAr: 'فَعِيلَة (صحيح العين غير مضعف): تحذف الياء والتاء وتفتح العين → حَنِيفَة ← حَنَفِيّ | قُرَيْش ← قُرَشِيّ | مَدِينَة ← مَدَنِيّ | أما طَوِيلَة (معتل) وجَلِيلَة (مضعف) فتبقى الياء: طَوِيلِيّ، جَلِيلِيّ!',
          conditionId: 'Pada Murakkab Idhafi: nisbah ke bagian 1 (بَدْر الدِّين ← بَدْرِيّ), KECUALI jika timbul kesamaran seperti Kunyah (أَبُو بَكْر ← بَكْرِيّ!) atau diawali عَبْد/ابْن (عَبْد الْمَنَاف ← مَنَافِيّ / عَبْد اللَّه ← عَبْدِيّ atau عَبْدَلِيّ)!',
          exampleAr: 'شَافِعِيّ، حَنَفِيّ، حَنْبَلِيّ، قُرَشِيّ، أَنْصَارِيّ، تَمِيمِيّ، بَصْرِيّ، كُوفِيّ',
          noteId: 'Untuk Jamak yang bukan nama (‘Alam), dikembalikan dulu ke Mufrad (كُتُب ← كِتَابِيّ، مَلَائِكَة ← مَلَكِيّ) — kecuali jika sudah jadi nama kaum/tempat seperti «الْأَنْصَار ← أَنْصَارِيّ»!',
        },
        {
          category: 'Hukum Waqf & Hā’ as-Sakt (هاء السكت)',
          ruleAr: 'الوقف على المنون المنصوب بالألف (عَلِيمًا ← عَلِيمَا) | والمنون المرفوع/المجرور بالسكون | وإلحاق هاء السكت وجوبًا فيما بقي على حرف واحد (قِهْ، عِهْ، فِهْ!) وجوازًا في ما الاستفهامية المجرورة (فِيمَهْ؟ عَمَّهْ؟)',
          conditionId: 'Pada Fi’il Amr dari Lafif Mafruq yang tersisa 1 huruf (وَقَى → قِ; وَعَى → عِ; وَفَى → فِ), saat waqaf WAJIB ditambah Ha’ as-Sakt (قِهْ، عِهْ)! Juga pada Al-Qur’an: «كِتَابِيَهْ»، «حِسَابِيَهْ»، «مَاهِيَهْ»، «سُلْطَانِيَهْ»!',
          exampleAr: 'فَبِهُدَاهُمُ اقْتَدِهْ / وَلَمْ يَتَسَنَّهْ / مَا أَغْنَىٰ عَنِّي مَالِيَهْ',
          noteId: 'Pada Ta’ Marbuthah (رَحْمَةٌ) berhenti dengan Ha’ (رَحْمَهْ); sedangkan pada Ta’ Maftuhah (مُسْلِمَاتٌ / أُخْتٌ) berhenti dengan Ta’!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Nisbah Syādz yang Masyhur dalam Sejarah Islam!',
        detailId: 'Beberapa nisbah terkenal menyelisihi qiyas standar karena adat bahasa Arab: صَنْعَاء ← صَنْعَانِيّ (bukan صَنْعَاوِيّ), بَحْرَيْن ← بَحْرَانِيّ, بَادِيَة ← بَدَوِيّ, رَيّ ← رَازِيّ (Imam ar-Razi!), مَرْو ← مَرْوَزِيّ (Imam al-Marwazi!), يَمَن ← يَمَانٍ (Alif mengganti 1 Ya’ Nasab — sama seperti شَامٍ dan تِهَامٍ)!',
        exampleAr: 'الإمامُ فخرُ الدينِ الرَّازِيُّ (نسبةً إلى الرَّيّ) والإمامُ الصَّنْعَانِيُّ (إلى صَنْعَاء)',
        tribeOrSource: 'Audah al-Masalik (٤/ ٣٦٥) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'مَذْهَبٌ حَنِيفِيٌّ / مَدِينِيٌّ (mempertahankan Ya’ pada فَعِيلَة)',
        rightAr: 'مَذْهَبٌ حَنَفِيٌّ / طَابَعٌ مَدَنِيٌّ (Ya’ dibuang & ‘Ain difathah!)',
        whyId: 'Karena حَنِيفَة dan مَدِينَة berpola فَعِيلَة yang Shahih ‘Ain dan tidak Mudha’af, maka Ya’-nya wajib gugur dalam Nasab!',
      },
    ],
    gundulReadingTipId:
      'Setiap membaca kitab tarajim/biografi ulama (Siyar A’lam an-Nubala’, Tahdzib al-Kamal) atau sanad hadits, kaidah Nasab & Tashghir langsung membantu Anda mengeja ratusan nama kunyah dan nisbah dengan presisi 100% — misalnya القُرَشِيّ (bukan Quraishi!), الثَّقَفِيّ (dari ثَقِيف), dan الْعُتْبِيّ!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        pageLabel: '٤/ ١٩١',
        url: 'https://shamela.ws/book/9904/1290',
        arabicText:
          'تُحذف في النسب ياءُ «فَعِيلَة» كـ«حَنِيفَةَ» و«صَحِيفَةَ» بشرط ألا تكون العين معتلة ولا مضعفة، وتُفتح عينها، فتقول: حَنَفِيٌّ وصَحَفِيٌّ؛ وأما «طَوِيلَة» و«جَلِيلَة» فيُقال فيهما طَوِيلِيٌّ وجَلِيلِيٌّ.',
        translationId:
          'Dalam Nasab, huruf Ya’ pada pola Fa’ilah (seperti Hanifah dan Shahifah) dibuang dengan syarat ‘Ain-nya bukan huruf ‘Illat dan bukan Mudha’af, serta ‘Ain-nya difathahkan sehingga menjadi Hanafi dan Shahafi; adapun Thawilah dan Jalilah tetap Thawili dan Jalili.',
      },
    ],
    extraQuiz: [
      {
        id: 'q-l3-deep-nasab-waqf',
        questionId: 'Mengapa nisbah kepada «أَبُو حَنِيفَة» dibaca «حَنَفِيّ» (bukan حَنِيفِيّ), sementara nisbah kepada «جَلِيلَة» tetap «جَلِيلِيّ»?',
        arabicSnippet: 'حَنِيفَة ← حَنَفِيّ | جَلِيلَة ← جَلِيلِيّ',
        options: [
          'Karena pada «فَعِيلَة», Ya’ wajib dibuang bila ‘Ain-nya Shahih & tidak Mudha’af (حَنِيفَة), tetapi dipertahankan bila Mudha’af (جَلِيلَة) atau Mu’tall ‘Ain (طَوِيلَة)',
          'Karena حَنَفِيّ adalah bentuk syadz tanpa kaidah',
          'Karena semua kata berakhiran ة harus dibuang 2 huruf terakhirnya',
          'Karena جَلِيلَة adalah sifat sedangkan حَنِيفَة nama orang',
        ],
        correctIndex: 0,
        explanationId: 'Kaidah baku Bab Nasab dalam Alfiyyah & Audah al-Masalik: فَعِيلَة yang shahih ‘ain & tidak mudha’af dibuang Ya’ & Ta’-nya lalu difathahkan ‘Ain-nya (حَنَفِيّ، مَدَنِيّ، قُرَشِيّ).',
        citationTitle: 'Syarh Ibn ‘Aqil — Bab an-Nasab',
        citationUrl: 'https://shamela.ws/book/9904/1290',
      },
    ],
  },
};
