import type { ModuleDeepStudy } from '../types/nahwu';

export const DEEP_LEVEL_1: Record<string, ModuleDeepStudy> = {
  'l1-kalam-aqsam': {
    moduleId: 'l1-kalam-aqsam',
    etymologyAndDefinitionId:
      'Secara bahasa, «الكَلَام» adalah segala sesuatu yang terucap atau memberi isyarat makna. Secara istilah ulama Nahwu (Al-Ajurrumiyyah, Audah al-Masalik, Syarh Ibn an-Nazhim), Kalam harus memenuhi 4 syarat ketat (Lafazh, Murakkab, Mufid, Bil-Wadh’i), sehingga dibedakan dari «الكَلِم» (minimal 3 kata meski belum sempurna), «الكَلِمَة» (1 kata tunggal), dan «القَوْل» (mencakup semuanya).',
    crossBookDefinitions: [
      {
        bookName: 'Al-Muqaddimah Al-Ajurrumiyyah',
        author: 'Ibnu Ajurrum (w. 723 H)',
        definitionAr: 'الكلامُ: هو اللفظُ المُرَكَّبُ المُفيدُ بالوَضْع.',
        explanationId: 'Menekankan 4 syarat praktis agar pemula langsung bisa menyaring mana kalimat sempurna dan mana yang bukan.',
        url: 'https://shamela.ws/book/11371/1',
      },
      {
        bookName: 'Al-Muqaddimah Al-Jazuliyyah',
        author: 'Al-Jazuli (w. 607 H)',
        definitionAr: 'الاسم: كل كلمة تدل على معنى في نفسها ولا تتعرض لزمان... والفعل يتعرض لزمان... والحرف يدل على معنى في غيره.',
        explanationId: 'Membedakan 3 jenis kata berdasarkan kemandirian makna dan keterkaitan dengan waktu (zaman).',
        url: 'https://shamela.ws/book/124338/2',
      },
      {
        bookName: 'Syarh Ibn an-Nazhim ‘ala Alfiyyah',
        author: 'Badruddin Ibnu Malik (w. 686 H)',
        definitionAr: 'كلامنا لفظ مفيد كاستقم ... واسم وفعل ثم حرف الكلم * الكلمة إما أن يصح أن تكون ركنًا للإسناد أو لا.',
        explanationId: 'Membuktikan secara logis (Hasr ‘Aqli) mengapa kata dalam bahasa Arab hanya ada 3: Isim (bisa disandari & menyandari), Fi’il (hanya menyandari), Harf (tidak keduanya).',
        url: 'https://shamela.ws/book/18115/3',
      },
      {
        bookName: 'Al-Kitab (Imam Sibawayh)',
        author: 'Sibawayh (w. 180 H)',
        definitionAr: 'فالكلم: اسم، وفعل، وحرف جاء لمعنى ليس باسم ولا فعل.',
        explanationId: 'Redaksi paling awal abad ke-2 H yang membedakan Harf Ma’ani (فِي، لَمْ، هَلْ) dari Harf Hijaiyyah (أ، ب، ت).',
        url: 'https://shamela.ws/book/23018/11',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Matriks Lengkap Perbedaan 4 Istilah Dasar & 5 Tanda Isim dalam Alfiyyah',
      rows: [
        {
          category: 'الكَلَام (Kalam)',
          ruleAr: 'لفظ + مركب + مفيد فائدة تامة',
          conditionId: 'Minimal 2 kata (boleh tersirat seperti اسْتَقِمْ = أَنْتَ) dan memberi makna utuh.',
          exampleAr: 'زَيْدٌ قَائِمٌ / اِسْتَقِمْ',
          noteId: 'Setiap Kalam belum tentu Kalim (jika hanya 2 kata).',
        },
        {
          category: 'الكَلِم (Kalim)',
          ruleAr: 'ما تركب من ثلاث كلمات فأكثر',
          conditionId: 'Wajib minimal 3 kata, baik sudah sempurna maknanya maupun belum!',
          exampleAr: 'إِنْ قَامَ زَيْدٌ (كَلِم لا كلام!)',
          noteId: '«قَدْ قَامَ زَيْدٌ» adalah Kalam sekaligus Kalim (3 kata + mufid).',
        },
        {
          category: 'علامات الاسم الـ ٥ (Alfiyyah)',
          ruleAr: 'بالجر والتنوين والندا وأل ومسند للاسم تمييز حصل',
          conditionId: '5 ciri Isim menurut Ibnu Malik: Jar (kasrah), Tanwin, Nida’ (يَا), الـ, dan Isnad Ilaih (menjadi Mubtada’/Fa’il — ini ciri terkuat untuk Dhamir!).',
          exampleAr: 'أَنَا قَائِمٌ (أَنَا اسم بالإسناد!)',
          noteId: 'Al-Ajurrumiyyah tidak menyebut Isnad, padahal Dhamir (هُوَ/أَنَا) hanya dikenali lewat Isnad!',
        },
        {
          category: 'علامات الفعل الـ ٤ (Alfiyyah)',
          ruleAr: 'بتا فعلت وأتت ويا افعلي ونون أقبلن فعل ينجلي',
          conditionId: 'Ta’ Fa’il (تُ/تَ/تِ), Ta’ Ta’nits Sakinah (تْ), Ya’ Mukhathabah (ي), dan Nun Taukid (نَّ/نْ) — plus قَدْ، سَـ، سَوْفَ، لَمْ.',
          exampleAr: 'كَتَبْتُ / قَامَتْ / اكْتُبِي / لَيَكْتُبَنَّ',
          noteId: 'لَمْ adalah tanda khusus Fi’il Mudhari’; Ta’ Ta’nits tanda khusus Fi’il Madhi.',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Kata «كَلِمَة» Terkadang Bermakna Pidato/Kalam Panjang!',
        detailId: 'Ibnu Malik mengingatkan dalam bait «وَكَلِمَةٌ بِهَا كَلَامٌ قَدْ يُؤَمّ»: secara bahasa orang Arab menyebut kalimat syahadat («كَلِمَةُ التَّوْحِيدِ») atau satu khutbah sebagai «كَلِمَة» (seperti QS. Al-Mu’minun: 100: «كَلَّا إِنَّهَا كَلِمَةٌ هُوَ قَائِلُهَا»).',
        exampleAr: 'كَلِمَةُ الْإِخْلَاصِ: لَا إِلَٰهَ إِلَّا اللَّهُ',
        tribeOrSource: 'Syarh Ibn an-Nazhim (ص ٥) & Audah al-Masalik',
      },
      {
        titleId: '4 Jenis Tanwin Khusus Isim vs Tanwin Tarannum/Ghali',
        detailId: 'Yang khusus menjadi tanda Isim hanyalah 4 tanwin: Tamkin (زَيْدٌ), Tankir (سِيبَوَيْهِ vs سِيبَوَيْهٍ), Muqabalah (مُسْلِمَاتٌ), dan ‘Iwadh (حِينَئِذٍ). Adapun Tanwin Tarannum (irama syair) bisa masuk ke Fi’il/Harf!',
        exampleAr: 'يَوْمَئِذٍ (تنوين عوض عن جملة)',
        tribeOrSource: 'Audah al-Masalik (١/ ١٨) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira «اِسْتَقِمْ» bukan Kalam karena terlihat 1 kata',
        rightAr: 'اِسْتَقِمْ = Kalam Sempurna (tersusun dari Fi’il + Dhamir Mustatir أَنْتَ)',
        whyId: 'Murakkab dalam Nahwu mencakup kata yang tampak maupun tersirat (Taqdiri).',
      },
      {
        wrongAr: 'Mengira «نِعْمَ / لَيْسَ / عَسَى» adalah Harf karena tidak bisa ditashrif',
        rightAr: 'Ketiganya Fi’il Madhi Jamid (terbukti menerima Ta’ Ta’nits Sakinah: نِعْمَتْ، لَيْسَتْ، عَسَتْ)',
        whyId: 'Uji dengan ciri Fi’il Madhi (تْ), bukan hanya kemampuan tashrifnya!',
      },
    ],
    gundulReadingTipId:
      'Saat membuka halaman kitab gundul pertama kali, lakukan "Pemindaian 3 Warna": lingkari dulu semua Harf (فِي، مِنْ، إِنَّ، لَمْ، قَدْ), lalu kenali Fi’il lewat awalan (يـ/تـ/أ/نـ) atau pola Madhi — sisanya pasti Isim! Dengan begitu struktur kalimat langsung terbuka.',
    verbatimPassages: [
      {
        bookTitle: 'Al-Muqaddimah Al-Ajurrumiyyah',
        pageLabel: 'ص ٥',
        url: 'https://shamela.ws/book/11371/1',
        arabicText:
          'الكلامُ: هو اللفظُ المُرَكَّبُ المُفيدُ بالوَضْع. وأقسامُه ثلاثة: اِسمٌ، وفعلٌ، وحَرفٌ جاءَ لمَعنى. فالاسم يُعرَفُ: بالخَفضِ، والتنوينِ، ودخولِ الألف واللام، وحروفِ الخَفضِ.',
        translationId:
          'Kalam adalah lafazh tersusun yang memberi faedah sempurna sesuai peletakan bahasa Arab. Pembagiannya tiga: Isim, Fi’il, dan Harf bermakna. Isim dikenali dengan khafdh, tanwin, Alif-Lam, dan huruf khafdh.',
      },
      {
        bookTitle: 'Syarh Ibn an-Nazhim ‘ala Alfiyyah',
        pageLabel: 'ص ٦',
        url: 'https://shamela.ws/book/18115/4',
        arabicText:
          'الكلمة إما أن يصح أن تكون ركنًا للإسناد، أو لا، الثاني الحرف، والأول: إما أن يصح أن يسند إليه، أو لا، الثاني الفعل، والأول الاسم.',
        translationId:
          'Kata adakalanya layak menjadi rukun penyandaran (Isnad) atau tidak; yang tidak adalah Harf. Yang layak adakalanya bisa disandari (menjadi subjek) atau tidak; yang tidak adalah Fi’il, dan yang bisa adalah Isim.',
      },
    ],
    extraHarakat: [
      {
        id: 'hc-1-1b',
        promptId: 'Uji Ciri Isim: kata يَوْمَئِذٍ memakai Tanwin ‘Iwadh (pengganti kalimat yang dibuang). Pasang bentuk yang tepat:',
        beforeArabic: 'فَرِحَ الْمُؤْمِنُونَ',
        targetStem: 'يَوْمَئِذ...',
        targetFullCorrect: 'يَوْمَئِذٍ',
        afterArabic: '',
        options: [
          { id: 'in', labelAr: 'يَوْمَئِذٍ', harakatName: 'Kasratain (Tanwin ‘Iwadh)', previewWord: 'يَوْمَئِذٍ', isCorrect: true },
          { id: 'u', labelAr: 'يَوْمَئِذُ', harakatName: 'Dammah', previewWord: 'يَوْمَئِذُ', isCorrect: false },
          { id: 'a', labelAr: 'يَوْمَئِذَ', harakatName: 'Fathah', previewWord: 'يَوْمَئِذَ', isCorrect: false },
          { id: 's', labelAr: 'يَوْمَئِذْ', harakatName: 'Sukun', previewWord: 'يَوْمَئِذْ', isCorrect: false },
        ],
        explanationId: 'Tepat! Tanwin Kasrah pada يَوْمَئِذٍ / حِينَئِذٍ adalah Tanwin ‘Iwadh (pengganti kalimat yang dibuang setelah إِذْ) dan merupakan tanda khas Isim.',
        ruleAr: 'تنوين العوض عن جملة يلحق (إذ) نحو يومئذٍ وحينئذٍ',
        citationTitle: 'Audah al-Masalik (١/ ١٨)',
        citationUrl: 'https://shamela.ws/book/11825/50',
      },
    ],
    extraQuiz: [
      {
        id: 'q1-1-3',
        questionId: 'Tanda Isim manakah dalam Alfiyyah Ibn Malik yang paling ampuh membuktikan bahwa Dhamir (أَنَا / هُوَ) adalah Isim, padahal Dhamir tidak menerima الـ maupun Tanwin?',
        options: [
          'Tanwin Tamkin',
          'Al-Isnad Ilaih (bisa disandari berita/hukum sebagai Mubtada’ atau Fa’il)',
          'Huruf Jar رُبَّ',
          'Ta’ Ta’nits Sakinah',
        ],
        correctIndex: 1,
        explanationId: 'Isnad Ilaih (المسند إليه) adalah ciri paling universal bagi Isim yang mencakup Dhamir, Isim Isyarah, dan Isim Maushul!',
        citationTitle: 'Syarh Ibn an-Nazhim (ص ٦)',
        citationUrl: 'https://shamela.ws/book/18115/4',
      },
    ],
  },

  'l1-irab-alamat': {
    moduleId: 'l1-irab-alamat',
    etymologyAndDefinitionId:
      'Dalam Audah al-Masalik (١/ ٥٤–٦٤), Ibnu Hisyam menjelaskan secara tuntas mengapa mayoritas Isim itu Mu’rab (المتمكن) dan sebagian kecil Mabni (غير المتمكن): Isim hanya menjadi Mabni apabila menyerupai Harf lewat 4 jenis keserupaan (الشبه الوضعي، المعنوي، الاستعمالي، الافتقاري)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik ila Alfiyyah',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'الاسم ضربان: معرب وهو الأصل ويسمى متمكنًا، ومبني وهو الفرع ويسمى غير متمكن؛ وإنما يبنى الاسم إذا أشبه الحرف.',
        explanationId: 'Membuka rahasia fundamental Nahwu: mengapa هَذَا، الَّذِي، أَنَا، مَتَى، صَهْ itu Mabni sedangkan زَيْدٌ، كِتَابٌ itu Mu’rab.',
        url: 'https://shamela.ws/book/11825/50',
      },
      {
        bookName: 'Al-Idhah al-‘Adhudi',
        author: 'Abu ‘Ali al-Farisi (w. 377 H)',
        definitionAr: 'البناء خلاف الإعراب، وهو أن لا يختلف الآخر باختلاف العامل، ولا يخلو البناء من أن يكون على سكون أو على حركة.',
        explanationId: 'Menegaskan 4 bentuk Bina’ (Sukun, Fath, Kasr, Damm) di mana Sukun adalah bentuk asal yang paling ringan.',
        url: 'https://shamela.ws/book/20961/10',
      },
      {
        bookName: 'Syarh al-Faridhi ‘ala Alfiyyah',
        author: 'Al-Faridhi (w. 981 H)',
        definitionAr: 'قوله (يجلبه العامل): احتراز من نحو حركة الإتباع والنقل والبناء والحكاية.',
        explanationId: 'Membedakan harakat I’rab sejati dari harakat tiruan (itba’ seperti bacaan الحَمدِ لِلَّهِ) atau harakat pemindah sukun.',
        url: 'https://shamela.ws/book/174/61',
      },
    ],
    conditionsAndMatrix: {
      titleId: '4 Sebab Isim Jadi Mabni (Syabah al-Harf — Audah al-Masalik ١/ ٥٤–٥٩) & 7 Bab I’rab Cabang',
      rows: [
        {
          category: '١. الشبه الوضعي (Bentuk 1–2 Huruf)',
          ruleAr: 'كالتاء في (ضربتُ) و(نا) في (أكرمنا)',
          conditionId: 'Isim yang diletakkan hanya 1 atau 2 huruf seperti bentuk huruf (kecuali أَبٌ / أَخٌ yang aslinya 3 huruf أَبَوٌ/أَخَوٌ!).',
          exampleAr: 'جِئْتَنَا (التاء + نا)',
          noteId: 'Dikutip verbatim dari Audah al-Masalik (١/ ٥٥)!',
        },
        {
          category: '٢. الشبه المعنوي (Mengandung Makna Harf)',
          ruleAr: 'مثل مَتَى (شرط/استفهام) وهُنَا (إشارة)',
          conditionId: 'Isim yang memikul makna milik Harf (seperti syarat, tanya, atau isyarat).',
          exampleAr: 'مَتَى تَذْهَبْ؟ / هُنَا الْمَسْجِدُ',
          noteId: 'Lihat Audah al-Masalik (١/ ٥٥–٥٦).',
        },
        {
          category: '٣. الشبه الاستعمالي والافتقاري',
          ruleAr: 'أسماء الأفعال (صه، هيهات) والموصولات (الذي، إذ، حيث)',
          conditionId: 'Isim yang beramal tapi tak dipengaruhi ‘Amil (Isim Fi’il) atau mutlak butuh kalimat (Maushul, إِذْ، إِذَا، حَيْثُ).',
          exampleAr: 'هَيْهَاتَ / جِئْتُكَ إِذْ جَاءَ زَيْدٌ',
          noteId: 'Lihat Audah al-Masalik (١/ ٥٧–٥٨)!',
        },
        {
          category: 'الإعراب التقديري (التعذر والثقل والمناسبة)',
          ruleAr: 'المقصور (الفتى) + المنقوص (القاضي) + المضاف لياء المتكلم (كتابي)',
          conditionId: 'Ta’adzdzur pada Alif (3 harakat tersembunyi); Tsiqal pada Ya’/Wawu (Rafa’ & Jar tersembunyi, Nashab TAMPAK: رَأَيْتُ الْقَاضِيَ!).',
          exampleAr: 'جَاءَ الْفَتَى وَالْقَاضِي وَرَأَيْتُ الْقَاضِيَ',
          noteId: 'Jangan lupa: Isim Manqush saat Nashab Fathah-nya TAMPAK karena ringan!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: '3 Dialek Arab pada Asma’ Sittah (Itmam, Qashr, Naqsh)',
        detailId: 'Dialek masyhur (Itmam): dengan huruf (أَبُوكَ/أَبَاكَ/أَبِيكَ). Dialek Qashr (Bani Balharits): selalu pakai Alif («إِنَّ أَبَاهَا وَأَبَا أَبَاهَا»!). Dialek Naqsh (langka): membuang huruf mad (أَبُكَ/أَبَكَ/أَبِكَ).',
        exampleAr: 'بِأَبِهِ اقْتَدَى عَدِيٌّ فِي الْكَرَمِ (لغة النقص)',
        tribeOrSource: 'Audah al-Masalik (١/ ٧٥) & Syarh Ibn ‘Aqil',
      },
      {
        titleId: 'Dialek Al-Ilzam bil-Alif pada Mutsanna (Bani al-Harits & Kinanah)',
        detailId: 'Sebagian kabilah Arab mempertahankan Alif pada Mutsanna di semua keadaan (Rafa’, Nashab, Jar) dengan I’rab Taqdiri — inilah salah satu tawjih qira’at QS. Thaha: 63 «إِنْ هَٰذَانِ لَسَاحِرَانِ»!',
        exampleAr: 'إِنْ هَٰذَانِ لَسَاحِرَانِ (QS. Thaha: 63)',
        tribeOrSource: 'Audah al-Masalik & Ad-Durr al-Mashun',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'رَأَيْتُ الْقَاضِي (mengira fathah pada Isim Manqush tersembunyi)',
        rightAr: 'رَأَيْتُ الْقَاضِيَ (Fathah TAMPAK jelas karena ringan di atas Ya’!)',
        whyId: 'Pada Isim Manqush (الْقَاضِي / الدَّاعِي), hanya Dammah & Kasrah yang berat (Tsiqal), sedangkan Fathah ringan dan wajib tampak!',
      },
      {
        wrongAr: 'رَأَيْتُ الْمُسْلِمَاتَ (menashabkan Jamak Mu’annats Salim dengan Fathah)',
        rightAr: 'رَأَيْتُ الْمُسْلِمَاتِ (Nashab dengan Kasrah!)',
        whyId: 'Jamak Mu’annats Salim tidak pernah menerima Fathah di posisi Nashab.',
      },
    ],
    gundulReadingTipId:
      'Setiap kali menemui Isim berakhiran الياء (seperti قَاضٍ / مُحَامٍ / لَيَالٍ) tanpa الـ saat Rafa’ atau Jar, huruf Ya’-nya dibuang dan diganti tanwin kasrah (tanwin ‘iwadh) — namun saat Nashab Ya’-nya kembali muncul (رَأَيْتُ قَاضِيًا)!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '١/ ٥٤–٥٥',
        url: 'https://shamela.ws/book/11825/50',
        arabicText:
          'الاسم ضربان: معرب وهو الأصل ويسمى متمكنًا، ومبني وهو الفرع ويسمى غير متمكن. وإنما يبنى الاسم إذا أشبه الحرف... وإنما أعرب نحو «أب وأخ» لضعف الشبه بكونه عارضًا، فإنه أصلهما أبَوٌ وأخَوٌ.',
        translationId:
          'Isim terbagi dua: Mu’rab (hukum asal, disebut Mutamakkin) dan Mabni (cabang, disebut Ghair Mutamakkin). Isim menjadi Mabni bila menyerupai Harf. Adapun «أب» dan «أخ» tetap Mu’rab karena bentuk 2 hurufnya tidak asli (asalnya أَبَوٌ dan أَخَوٌ).',
      },
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '١/ ٦١–٦٣',
        url: 'https://shamela.ws/book/11825/57',
        arabicText:
          'والفعل ضربان: مبني وهو الأصل، ومعرب وهو بخلافه... وأنواع البناء أربعة: أحدها السكون وهو الأصل ويسمى أيضًا وقفًا، ولخفته دخل في الكلم الثلاث نحو: هل، وقم، وكم.',
        translationId:
          'Fi’il terbagi dua: Mabni (hukum asal) dan Mu’rab (cabang). Jenis Bina’ ada empat: pertama Sukun (hukum asal) — karena ringannya, ia masuk ke ketiga jenis kata: هَلْ (Harf), قُمْ (Fi’il), dan كَمْ (Isim).',
      },
    ],
    extraHarakat: [
      {
        id: 'hc-1-2b',
        promptId: 'Isim Manqush «الْقَاضِي» berada di posisi Maf’ul Bih (Nashab). Apakah Fathah-nya tampak atau tersembunyi?',
        beforeArabic: 'سَأَلْتُ',
        targetStem: 'الْقَاضِي...',
        targetFullCorrect: 'الْقَاضِيَ',
        afterArabic: 'عَنِ الْحُكْمِ',
        options: [
          { id: 'a', labelAr: 'الْقَاضِيَ', harakatName: 'Fathah Zhahirah (Tampak karena ringan!)', previewWord: 'الْقَاضِيَ', isCorrect: true },
          { id: 'u', labelAr: 'الْقَاضِيُ', harakatName: 'Dammah', previewWord: 'الْقَاضِيُ', isCorrect: false },
          { id: 'i', labelAr: 'الْقَاضِيِ', harakatName: 'Kasrah', previewWord: 'الْقَاضِيِ', isCorrect: false },
          { id: 'q', labelAr: 'قَاضٍ', harakatName: 'Tanpa الـ (Salah di sini)', previewWord: 'قَاضٍ', isCorrect: false },
        ],
        explanationId: 'Tepat! Fathah sangat ringan diucapkan di atas huruf Ya’, sehingga pada Isim Manqush saat Nashab, Fathah selalu tampak (الْقَاضِيَ)!',
        ruleAr: 'الاسم المنقوص تُقدّر عليه الضمة والكسرة للثقل وتظهر عليه الفتحة لخفتها',
        citationTitle: 'Audah al-Masalik (١/ ٦٠)',
        citationUrl: 'https://shamela.ws/book/11825/56',
      },
    ],
    extraQuiz: [
      {
        id: 'q1-2-3',
        questionId: 'Mengapa dalam Audah al-Masalik (١/ ٥٥) kata «أَبٌ» dan «أَخٌ» tetap Mu’rab padahal tampak hanya 2 huruf seperti Harf?',
        options: [
          'Karena keduanya Fi’il',
          'Karena bentuk 2 hurufnya bukan asli (asalnya 3 huruf: أَبَوٌ dan أَخَوٌ, terbukti pada أَبَوَانِ dan أَخَوَانِ)',
          'Karena selalu Mabni',
          'Karena tidak punya bentuk Mutsanna',
        ],
        correctIndex: 1,
        explanationId: 'Ibnu Hisyam menegaskan dalam Audah al-Masalik (١/ ٥٥) bahwa kemiripan bentuknya lemah/sementara karena huruf ketiga (Wawu) sebenarnya ada di akarnya!',
        citationTitle: 'Audah al-Masalik (١/ ٥٥)',
        citationUrl: 'https://shamela.ws/book/11825/51',
      },
    ],
  },

  'l1-mubtada-khabar': {
    moduleId: 'l1-mubtada-khabar',
    etymologyAndDefinitionId:
      'Dalam Audah al-Masalik (١/ ١٨٤–٢٤٢), Bab Mubtada’ & Khabar jauh lebih kaya daripada sekadar «زَيْدٌ قَائِمٌ»: Ibnu Hisyam merinci 2 jenis Mubtada’ (Mubtada’ butuh Khabar vs Mubtada’ Washf butuh Fa’il «سَدَّ مَسَدَّ الْخَبَرِ»), 6 syarat bolehnya Mubtada’ Nakirah (Musawwighat), wajib mendahulukan Khabar, dan 4 posisi wajib membuang Khabar!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'المبتدأ قسمان: مبتدأ له خبر، ومبتدأ له فاعل أغنى عن الخبر نحو: أَقَائِمٌ الزَّيْدَانِ؟',
        explanationId: 'Memperkenalkan jenis Mubtada’ kedua (Isim Sifat setelah Istifham/Nafi) yang cukup dengan Fa’il tanpa Khabar!',
        url: 'https://shamela.ws/book/11825/50',
      },
      {
        bookName: 'Mutammimah Al-Ajurrumiyyah',
        author: 'Al-Haththab (w. 954 H)',
        definitionAr: 'والخبر هو الجزء الذي يتمم به الفائدة مع مبتدأ وهو قسمان: مفرد وغير مفرد.',
        explanationId: 'Definisi yang sangat tepat karena mencakup Khabar berupa kalimat dan Syibhul Jumlah (bukan hanya isim tunggal).',
        url: 'https://shamela.ws/book/4234/21',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Musawwighat (Kapan Mubtada’ Boleh Nakirah?) & Hukum Wajib Taqdim/Hadzf',
      rows: [
        {
          category: 'المسوغ ١: Khabar Syibhul Jumlah di Depan',
          ruleAr: 'لَدَيْنَا مَزِيدٌ / فِي الدَّارِ رَجُلٌ',
          conditionId: 'Jika Khabar berupa Jar-Majrur atau Zharf mendahului Mubtada’, maka Mubtada’ boleh (bahkan wajib diakhirkan bila) Nakirah murni!',
          exampleAr: 'وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ (QS. Al-Baqarah: 7)',
          noteId: 'Ini adalah posisi wajib mendahulukan Khabar!',
        },
        {
          category: 'المسوغ ٢–٣: Nakirah Disifati / Di-Idhafah / Setelah Nafi & Tanya',
          ruleAr: 'وَلَعَبْدٌ مُؤْمِنٌ خَيْرٌ / أَإِلَٰهٌ مَعَ اللَّهِ؟',
          conditionId: 'Nakirah menjadi terkhususkan oleh Na’at, Idhafah (خَمْسُ صَلَوَاتٍ), Nafi (مَا أَحَدٌ قَائِمًا), atau Istifham.',
          exampleAr: 'وَلَعَبْدٌ مُؤْمِنٌ خَيْرٌ مِنْ مُشْرِكٍ',
          noteId: 'Juga boleh bila mengandung Doa: «سَلَامٌ عَلَيْكُمْ» / «وَيْلٌ لِلْمُطَفِّفِينَ»!',
        },
        {
          category: '4 Tempat Wajib Membuang Khabar',
          ruleAr: 'بعد لولا / بعد صريح القسم / بعد واو المصاحبة / قبل حال لا تصلح خبرًا',
          conditionId: '(1) Setelah لَوْلَا (موجود), (2) Setelah sumpah tegas («لَعَمْرُكَ [قسمي]»), (3) Setelah Wawu Ma’iyyah («كُلُّ رَجُلٍ وَضَيْعَتُهُ [مقترنان]»), (4) Sebelum Hal («ضَرْبِي زَيْدًا [حاصل] قَائِمًا»).',
          exampleAr: 'لَعَمْرُكَ إِنَّهُمْ لَفِي سَكْرَتِهِمْ يَعْمَهُونَ',
          noteId: '4 kaidah wajib hafal dari Alfiyyah & Audah al-Masalik!',
        },
        {
          category: 'تعدد الخبر (Boleh Lebih dari 1 Khabar!)',
          ruleAr: 'وَهُوَ الْغَفُورُ الْوَدُودُ ذُو الْعَرْشِ الْمَجِيدُ فَعَّالٌ',
          conditionId: 'Satu Mubtada’ boleh memiliki 2, 3, bahkan 5 Khabar berturut-turut tanpa huruf ‘athaf!',
          exampleAr: 'الرُّمَّانُ حُلْوٌ حَامِضٌ',
          noteId: 'Lihat QS. Al-Buruj: 14–16!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Dialek «أَكَلُونِي الْبَرَاغِيثُ» pada Mubtada’ Washf',
        detailId: 'Jika Mubtada’ Washf cocok dengan kata setelahnya dalam Mutsanna/Jamak («أَقَائِمَانِ الزَّيْدَانِ؟»), maka kata pertama menjadi Khabar Muqaddam dan الزَّيْدَانِ Mubtada’ Mu’akhkhar — kecuali menurut dialek Thayyi’ («أَكَلُونِي الْبَرَاغِيثُ») yang tetap menjadikannya Fa’il!',
        exampleAr: 'أَقَائِمٌ الزَّيْدَانِ؟ (الزيدان: فاعل سدّ مسدّ الخبر)',
        tribeOrSource: 'Audah al-Masalik & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'فِي الْفَصْلِ طَالِبًا (menashabkan Mubtada’ Mu’akhkhar)',
        rightAr: 'فِي الْفَصْلِ طَالِبٌ (طَالِبٌ adalah Mubtada’ Mu’akhkhar → tetap MARFU’!)',
        whyId: 'Kalimat yang diawali Jar-Majrur hampir selalu berpola Khabar Muqaddam + Mubtada’ Mu’akhkhar Marfu’!',
      },
    ],
    gundulReadingTipId:
      'Begitu Anda melihat kalimat kitab kuning dimulai dengan Jar-Majrur atau Zharf (مثل: «وَمِنَ النَّاسِ مَنْ...» atau «وَعِنْدَنَا قَوْلَانِ»), segera cari Mubtada’ Mu’akhkhar Marfu’ setelahnya!',
    verbatimPassages: [
      {
        bookTitle: 'Mutammimah Al-Ajurrumiyyah',
        pageLabel: 'ص ٢١',
        url: 'https://shamela.ws/book/4234/21',
        arabicText:
          'والخبر هو الجزء الذي يتمم به الفائدة مع مبتدأ وهو قسمان: مفرد وغير مفرد؛ فالمفرد نحو زيد قائم والزيدان قائمان والزيدون قائمون؛ وغير المفرد إما جملة فعلية نحو: زيد قام أبوه، {وَرَبُّكَ يَخْلُقُ مَا يَشَاءُ وَيَخْتَارُ}.',
        translationId:
          'Khabar adalah bagian penyempurna makna bersama Mubtada’, terbagi dua: Mufrad (seperti زيد قائم، الزيدان قائمان) dan Ghair Mufrad (seperti Jumlah Fi’liyyah: زيد قام أبوه dan QS. Al-Qashash: 68).',
      },
    ],
    extraQuiz: [
      {
        id: 'q1-3-2',
        questionId: 'Dalam QS. Al-Baqarah: 7 «وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ», apa kedudukan kata «غِشَاوَةٌ»?',
        arabicSnippet: 'وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ',
        options: [
          'Khabar Marfu’',
          'Mubtada’ Mu’akhkhar Marfu’ (dan عَلَىٰ أَبْصَارِهِمْ adalah Khabar Muqaddam)',
          'Fa’il',
          'Na’at',
        ],
        correctIndex: 1,
        explanationId: 'Karena Khabarnya Syibhul Jumlah dan Mubtada’-nya Nakirah (غِشَاوَةٌ), maka wajib mendahulukan Khabar dan mengakhirkan Mubtada’!',
        citationTitle: 'Audah al-Masalik',
        citationUrl: 'https://shamela.ws/book/11825/50',
      },
    ],
  },

  'l1-fail-naib': {
    moduleId: 'l1-fail-naib',
    etymologyAndDefinitionId:
      'Dalam Audah al-Masalik (٢/ ١١٤–١٥٤), Bab Fa’il & Na’ibul Fa’il merinci 7 hukum wajib bagi Fa’il (tidak pernah mendahului Fi’il, Fi’il tetap Mufrad, hukum wajib/boleh Ta’ Ta’nits, urutan Fa’il-Maf’ul wajib/boleh) serta 4 hal yang boleh menggantikan Fa’il saat Fi’il diubah ke Majhul!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'الفاعل هو الاسم المسند إليه فعل على طريقة فَعَل أو شبهه، وحكمه الرفع والتأخر عن رافعه.',
        explanationId: 'Definisi ini mencakup Fa’il dari Fi’il (قَامَ زَيْدٌ) sekaligus Fa’il dari Syibhul Fi’il (Isim Fa’il/Shifah seperti قَائِمٌ أَبُوهُ)!',
        url: 'https://shamela.ws/book/11825/534',
      },
      {
        bookName: 'Mutammimah Al-Ajurrumiyyah',
        author: 'Al-Haththab (w. 954 H)',
        definitionAr: 'ينوب عن الفاعل واحد من أربعة: المفعول به، الظرف، الجار والمجرور نحو {ولما سقط في أيديهم}، والمصدر.',
        explanationId: 'Menunjukkan bukti Al-Qur’an (QS. Al-A’raf: 149) bahwa Jar-Majrur pun bisa menjadi Na’ibul Fa’il!',
        url: 'https://shamela.ws/book/4234/20',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Hukum Ta’ Ta’nits Wajib vs Boleh & Urutan Wajib Fa’il–Maf’ul',
      rows: [
        {
          category: 'تأنيث الفعل وجوبًا (Wajib pakai تْ)',
          ruleAr: 'قَامَتْ هِنْدٌ / الشَّمْسُ طَلَعَتْ',
          conditionId: '(1) Fa’il Mu’annats Haqiqi yang menempel langsung pada Fi’il (قَامَتْ فَاطِمَةُ), atau (2) Fa’il Dhamir Mustatir kembali ke Mu’annats (baik haqiqi maupun majazi: الشَّمْسُ طَلَعَتْ).',
          exampleAr: 'حَضَرَتْ فَاطِمَةُ (واجب)',
          noteId: 'Jika dipisah («حَضَرَ الْيَوْمَ فَاطِمَةُ») atau Mu’annats Majazi zahir («طَلَعَ/طَلَعَتِ الشَّمْسُ»), maka boleh pakai تْ atau tidak!',
        },
        {
          category: 'تقديم الفاعل وجوبًا (Wajib Fa’il dulu)',
          ruleAr: 'ضَرَبَ مُوسَى عِيسَى',
          conditionId: 'Saat tanda I’rab tidak tampak dan tidak ada qarinah makna (keduanya Isim Maqshur!) → kata pertama wajib Fa’il!',
          exampleAr: 'أَكْرَمَ مُوسَى يَحْيَى (مُوسَى = فاعل وجوبًا)',
          noteId: 'Beda dengan «أَكَلَ الْكُمَّثْرَى مُوسَى» — karena buah pir tak mungkin memakan Musa, qarinah makna membolehkan objek maju!',
        },
        {
          category: 'تقديم المفعول وجوبًا (Wajib Maf’ul dulu)',
          ruleAr: 'وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ / أَكْرَمَنِي زَيْدٌ',
          conditionId: '(1) Fa’il membawa dhamir kembali ke Maf’ul, (2) Maf’ul berupa Dhamir Muttashil & Fa’il Isim Zhahir, atau (3) Fa’il dibatasi dengan إِلَّا / إِنَّمَا («إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ»!).',
          exampleAr: 'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ (QS. Fathir: 28)',
          noteId: 'Ayat agung! الْعُلَمَاءُ (Marfu’) = Fa’il yang takut; اللَّهَ (Manshub) = Maf’ul bih yang ditakuti!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Dialek «أَكَلُونِي الْبَرَاغِيثُ» (Thayyi’ & Azd Syanu’ah)',
        detailId: 'Mayoritas Arab menjaga Fi’il tetap tunggal sebelum Fa’il Jamak («قَامَ الرِّجَالُ»), namun dialek Thayyi’ menyertakan tanda jamak («قَامُوا الرِّجَالُ» — Wawu dianggap huruf tanda jamak saja, bukan Fa’il!). Inilah salah satu tawjih hadits «يَتَعَاقَبُونَ فِيكُمْ مَلَائِكَةٌ»!',
        exampleAr: 'يَتَعَاقَبُونَ فِيكُمْ مَلَائِكَةٌ بِاللَّيْلِ (حديث صحيح — رواية البخاري)',
        tribeOrSource: 'Audah al-Masalik (Bab Fa’il) & Ithaf al-Hatsits',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Membaca QS. Fathir: 28 tanpa mengecek harakat (mengira kata pertama selalu Fa’il!)',
        rightAr: 'إِنَّمَا يَخْشَى اللَّهَ (مفعول به مقدم) مِنْ عِبَادِهِ الْعُلَمَاءُ (فاعل مؤخر)!',
        whyId: 'Dalam bahasa Arab, jabatan ditentukan oleh HARAKAT I’RAB (Dammah vs Fathah), bukan urutan kata seperti bahasa Indonesia/Inggris!',
      },
    ],
    gundulReadingTipId:
      'Selalu waspada pada pola «إِنَّمَا + فعل + اسم منصوب + اسم مرفوع» atau «فعل + مفعول + فاعل متصل بضمير»: Maf’ul bih sering sekali diletakkan lebih dulu daripada Fa’il demi efek makna Hashr (pembatasan)!',
    verbatimPassages: [
      {
        bookTitle: 'Mutammimah Al-Ajurrumiyyah',
        pageLabel: 'ص ٢٠',
        url: 'https://shamela.ws/book/4234/20',
        arabicText:
          'يبنى الفعل للمفعول وينوب عن الفاعل واحد من أربعة: الأول المفعول به، الثاني الظرف نحو: جُلس أمامك، وصيم رمضان؛ والثالث الجار والمجرور نحو: {وَلَمَّا سُقِطَ فِي أَيْدِيهِمْ}.',
        translationId:
          'Fi’il diubah ke bentuk pasif (Majhul) dan digantikan Fa’il-nya oleh satu dari empat hal: Maf’ul bih, Zharf (جُلِسَ أَمَامَكَ، صِيمَ رَمَضَانُ), Jar-Majrur (QS. Al-A’raf: 149), dan Mashdar.',
      },
    ],
    extraQuiz: [
      {
        id: 'q1-4-2',
        questionId: 'Dalam QS. Fathir: 28 «إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ», manakah Fa’il (pelaku yang merasa takut)?',
        arabicSnippet: 'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ',
        options: ['اللَّهَ (Manshub)', 'الْعُلَمَاءُ (Marfu’ — diakhirkan karena dibatasi dengan إِنَّمَا)', 'عِبَادِهِ (Majrur)', 'Dhamir Mustatir'],
        correctIndex: 1,
        explanationId: 'الْعُلَمَاءُ berharakat Dammah (Fa’il Mu’akhkhar), sedangkan اللَّهَ berharakat Fathah (Maf’ul bih Muqaddam): "Sesungguhnya yang takut kepada Allah hanyalah para ulama".',
        citationTitle: 'Audah al-Masalik & I’rab al-Qur’an lin-Nahhas',
        citationUrl: 'https://shamela.ws/book/23587/39',
      },
    ],
  },

  'l1-nakirah-marifah': {
    moduleId: 'l1-nakirah-marifah',
    etymologyAndDefinitionId:
      'Pembedaan Nakirah dan Ma’rifah adalah jantung tata bahasa Arab karena menentukan kebolehan Mubtada’, kesesuaian Na’at, syarat Shahibul Hal, syarat Isim La Nafiyah lil-Jins, hingga makna huruf الـ (‘Ahdiyyah, Jinsiyyah, Istighraqiyyah, atau Maushulah)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'النكرة ما شاع في جنس موجود أو مقدر؛ والمعرفة ما وُضع ليستعمل في معيّن وهي سبعة.',
        explanationId: 'Menjelaskan mengapa «شَمْسٌ» (matahari — walau di tata surya hanya 1) tetap Nakirah secara bahasa, sebab secara konsep ia umum dan menerima الـ (الشَّمْسُ)!',
        url: 'https://shamela.ws/book/11825/50',
      },
    ],
    conditionsAndMatrix: {
      titleId: '4 Jenis Makna Alif-Lam (الـ) dalam Audah al-Masalik',
      rows: [
        {
          category: '١. أَلْ العهدية (Khusus/Sudah Dikenal)',
          ruleAr: 'كَمَا أَرْسَلْنَا إِلَىٰ فِرْعَوْنَ رَسُولًا فَعَصَىٰ فِرْعَوْنُ الرَّسُولَ',
          conditionId: 'Menunjuk benda/orang tertentu yang sudah disebut sebelumnya (‘Ahd Dzikri) atau diketahui bersama (‘Ahd Dzihni).',
          exampleAr: 'إِذْ هُمَا فِي الْغَارِ (غار ثور المعهود)',
          noteId: 'QS. Al-Muzzammil: 15–16 adalah contoh terindah ‘Ahd Dzikri!',
        },
        {
          category: '٢. أَلْ الاستغراقية (Menyeluruh = كُلّ)',
          ruleAr: 'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا',
          conditionId: 'Mencakup seluruh individu jenisnya; cirinya bisa diganti kata «كُلّ» dan menerima pengecualian إِلَّا!',
          exampleAr: 'وَخُلِقَ الْإِنْسَانُ ضَعِيفًا (= كل إنسان)',
          noteId: 'Buktinya ada pengecualian «إِلَّا الَّذِينَ آمَنُوا»!',
        },
        {
          category: '٣. أَلْ الجنسية (Hakikat/Esensi)',
          ruleAr: 'وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ',
          conditionId: 'Menunjuk hakikat zatnya secara umum, bukan individu tertentu.',
          exampleAr: 'الرَّجُلُ أَصْبَرُ مِنَ الْمَرْأَةِ (حقيقة الجنس)',
          noteId: 'Tidak bisa diganti «كُلّ» untuk setiap individu.',
        },
        {
          category: '٤. أَلْ الموصولة (Bermakna الَّذِي pada Isim Fa’il/Maf’ul)',
          ruleAr: 'الضَّارِبُ = الَّذِي ضَرَبَ / الْمُفْلِحُونَ = الَّذِينَ أَفْلَحُوا',
          conditionId: 'Masuk ke Isim Fa’il atau Isim Maf’ul; membolehkan sifat beramal mutlak bahkan untuk masa lampau!',
          exampleAr: 'إِنَّ الْمُصَّدِّقِينَ وَالْمُصَّدِّقَاتِ',
          noteId: 'Berbeda dengan الـ Ta’rif biasa!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Dialek «أَمْ» Pengganti «أَلْ» (Kabilah Himyar & Yaman — Hadits Shahih!)',
        detailId: 'Kabilah Himyar di Yaman mengganti Lam pada الـ menjadi Mim («أَمْ»)! Nabi ﷺ bahkan berbicara memakai dialek ini kepada seorang lelaki Yaman: «لَيْسَ مِنَ امْبِرِّ امْصِيَامُ فِي امْسَفَرِ» (= لَيْسَ مِنَ الْبِرِّ الصِّيَامُ فِي السَّفَرِ)!',
        exampleAr: 'لَيْسَ مِنَ امْبِرِّ امْصِيَامُ فِي امْسَفَرِ',
        tribeOrSource: 'Audah al-Masalik (Bab al-Mu’arraf bi-Adat at-Ta’rif) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira «عَبَّاسٌ / فَضْلٌ» menjadi Ma’rifah karena الـ (الْعَبَّاسُ / الْفَضْلُ)',
        rightAr: 'الـ pada الْعَبَّاسُ dan الْحَارِثُ adalah الـ Lamhah (للمح الأصل), ia sudah Ma’rifah sejak awal karena ‘Alam!',
        whyId: 'Jangan terkecoh dengan الـ pada nama-nama orang Arab klasik (الْحَسَنُ، الْحُسَيْنُ، الْفَضْلُ).',
      },
    ],
    gundulReadingTipId:
      'Setiap kali menemui dua isim berurutan tanpa huruf sambung: [Ma’rifah + Nakirah] cenderung berpola Mubtada’ + Khabar («الْعِلْمُ نُورٌ»), sedangkan [Ma’rifah + Ma’rifah] atau [Nakirah + Nakirah] sering berpola Man’ut + Na’at («الْكِتَابُ الْمُفِيدُ»)!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah Ibn Malik',
        pageLabel: '١/ ١٩٢',
        url: 'https://shamela.ws/book/9904/36',
        arabicText:
          'أَلْ حرف تعريف، أو اللام فقط، فنمط عرّفت قل فيه النمط... وقد تزاد لازمًا كاللات والآن والذين ثم اللاتي.',
        translationId:
          'Alif-Lam (atau Lam saja menurut Sibawayh) adalah huruf ta’rif; dan terkadang bersifat Za’idah Lazimah pada nama berhala al-Lat, al-An, dan Isim Maushul alladzina.',
      },
    ],
  },

  'l1-dhamir-alam': {
    moduleId: 'l1-dhamir-alam',
    etymologyAndDefinitionId:
      'Bab Dhamir dan ‘Alam dalam Audah al-Masalik mencakup aturan wajib Muttashil vs Munfashil, kapan boleh memilih keduanya («سَلْنِيهِ / سَلْنِي إِيَّاهُ»), hukum Nun Wiqayah pada Fi’il & Harf (إِنِّي/إِنَّنِي، لَيْتَنِي، لَعَلِّي), serta ‘Alam Syakhshi vs ‘Alam Jinsi (أُسَامَة = nama jenis singa!).',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'وفي اختيار لا يجيء المنفصل إذا تأتى أن يجيء المتصل.',
        explanationId: 'Kaidah efisiensi bahasa Arab: selama Dhamir Muttashil masih mungkin dipakai (أَكْرَمْتُكَ), tidak boleh memakai Munfashil (أَكْرَمْتُ إِيَّاكَ) kecuali untuk tujuan Hashr (إِيَّاكَ نَعْبُدُ)!',
        url: 'https://shamela.ws/book/11825/51',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Peta Hukum Nun Wiqayah & ‘Alam Syakhshi vs ‘Alam Jinsi',
      rows: [
        {
          category: 'نون الوقاية مع الأفعال (Wajib!)',
          ruleAr: 'أَكْرَمَنِي / يُكْرِمُنِي / أَكْرِمْنِي (وحتى لَيْسَنِي)',
          conditionId: 'Wajib pada seluruh Fi’il sebelum Ya’ Mutakallim agar harakat Fi’il tidak berubah kasrah.',
          exampleAr: 'رَبِّ زِدْنِي عِلْمًا',
          noteId: 'Termasuk Isim Fi’il «عَلَيْكَنِي» dan «قَدْنِي».',
        },
        {
          category: 'نون الوقاية مع الحروف',
          ruleAr: 'لَيْتَنِي (غالب واجب) | لَعَلِّي (غالب بلا نون) | إِنِّي/إِنَّنِي (الوجهان) | مِنِّي/عَنِّي (واجب)',
          conditionId: 'Pada مِنْ & عَنْ wajib tasydid Nun (مِنِّي / عَنِّي) agar sukunnya terjaga!',
          exampleAr: 'يَا لَيْتَنِي كُنْتُ مَعَهُمْ / لَعَلِّي أَبْلُغُ الْأَسْبَابَ',
          noteId: 'Bandingkan لَيْتَنِي (selalu pakai نِ) vs لَعَلِّي (jarang pakai نِ) di Al-Qur’an!',
        },
        {
          category: 'عَلَم شخصي vs عَلَم جنسي',
          ruleAr: 'زَيْدٌ (شخصي) ≠ أُسَامَةُ للأسد / ثُعَالَةُ للثعلب (جنسي)',
          conditionId: '‘Alam Jinsi berlaku hukum Ma’rifah secara lafazh (bisa jadi Mubtada’, dilarang masuk الـ, Mamnu’ Sharf bila ber-ة) meski maknanya jenis umum!',
          exampleAr: 'هَٰذَا أُسَامَةُ مُقْبِلًا (مُقْبِلًا = حال لأن أُسَامَة معرفة لفظًا!)',
          noteId: 'Faedah langka dari Audah al-Masalik & Alfiyyah!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Hukum I’rab Susunan Isim + Laqab (4 Kombinasi!)',
        detailId: 'Jika keduanya Mufrad (سَعِيدُ كُرْزٍ), menurut Bashrah wajib Idhafah, menurut Kufah boleh Badal/‘Athaf Bayan («سَعِيدٌ كُرْزٌ»); jika salah satu atau keduanya Murakkab (عَبْدُ اللَّهِ زَيْنُ الْعَابِدِينَ), wajib Badal/‘Athaf Bayan (bukan Idhafah)!',
        exampleAr: 'جَاءَ عُمَرُ الْفَارُوقُ / سَعِيدُ كُرْزٍ',
        tribeOrSource: 'Audah al-Masalik (Bab al-‘Alam)',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'إِيَّاكَ أَكْرَمْتُ tanpa tujuan pembatasan, atau أَكْرَمْتُ إِيَّاكَ',
        rightAr: 'أَكْرَمْتُكَ (normal) atau إِيَّاكَ نَعْبُدُ (Hashr = HANYA kepada-Mu kami menyembah!)',
        whyId: 'Mendahulukan Dhamir Nashab Munfashil (إِيَّاكَ) adalah gaya Balaghah Hashr (pembatasan khusus).',
      },
    ],
    gundulReadingTipId:
      'Hati-hati dengan dhamir «نَا»! Ia satu-satunya dhamir yang bisa menempati SEMUA 3 posisi sekaligus: Rafa’ («رَبَّنَا إِنَّنَا سَمِعْنَا» — pada سَمِعْنَا ia Fa’il), Nashab (pada إِنَّنَا ia Isim Inna), dan Jar (pada رَبَّنَا ia Mudhaf Ilaih)!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '١/ ١١٠',
        url: 'https://shamela.ws/book/11825/51',
        arabicText:
          'وللرفع والنصب والجر «نا» صلح كـ «اعرف بنا فإننا نلنا المنح»؛ أي: (بنا) في محل جر، و(إننا) في محل نصب، و(نلنا) في محل رفع.',
        translationId:
          'Dhamir «نَا» sah untuk posisi Rafa’, Nashab, dan Jar sekaligus, seperti contoh «اِعْرِفْ بِنَا فَإِنَّنَا نِلْنَا الْمِنَحَ» (بِنَا = Jar, إِنَّنَا = Nashab, نِلْنَا = Rafa’).',
      },
    ],
  },

  'l1-isyarah-maushul': {
    moduleId: 'l1-isyarah-maushul',
    etymologyAndDefinitionId:
      'Bab Isyarah & Maushul memetakan 3 tingkat jarak (Dekat: هَذَا, Sedang: ذَاكَ, Jauh: ذَلِكَ) serta rincian 6 Maushul Khusus, 6 Maushul Musytarak (مَنْ، مَا، أَلْ، ذُو الطائية، ذَا، أَيّ), syarat kalimat Shilah, dan kapan Dhamir ‘A’id boleh dibuang!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'يشترط في الصلة الجملة كونها خبرية، خالية من معنى التعجب، غير مفتقرة إلى كلام قبلها، مشتملة على عائد.',
        explanationId: '4 syarat ketat kalimat Shilah — maka «جَاءَ الَّذِي اضْرِبْهُ» (kalimat perintah) tidak sah sebagai Shilah!',
        url: 'https://shamela.ws/book/11825/50',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Kapan Dhamir ‘A’id Boleh Dibuang (Hadzf al-‘A’id — Sangat Sering di Al-Qur’an!)',
      rows: [
        {
          category: 'حذف العائد المنصوب (Paling Sering!)',
          ruleAr: 'أَهَٰذَا الَّذِي بَعَثَ اللَّهُ رَسُولًا (= بَعَثَهُ اللَّهُ)',
          conditionId: 'Jika ‘A’id berupa Dhamir Muttashil yang dinashabkan oleh Fi’il Tamm atau Isim Fa’il, sangat sering dibuang!',
          exampleAr: 'ذَرْنِي وَمَنْ خَلَقْتُ وَحِيدًا (= خَلَقْتُهُ)',
          noteId: 'QS. Al-Furqan: 41 & Al-Muddatstsir: 11!',
        },
        {
          category: 'حذف العائد المرفوع (Mubtada’ pada Shilah)',
          ruleAr: 'ثُمَّ لَنَنْزِعَنَّ مِنْ كُلِّ شِيعَةٍ أَيُّهُمْ أَشَدُّ (= هُوَ أَشَدُّ)',
          conditionId: 'Boleh bila Shilah-nya panjang atau setelah أَيّ Maushulah (QS. Maryam: 69 — di sini أَيُّهُمْ mabni Dammah karena Shadr Shilah-nya dibuang!).',
          exampleAr: 'تَمَامًا عَلَى الَّذِي أَحْسَنَ (= هُوَ أَحْسَنُ)',
          noteId: 'QS. Maryam: 69 adalah ayat paling terkenal di Bab Maushul!',
        },
        {
          category: 'حذف العائد المجرور (Harf Jar Sama)',
          ruleAr: 'يَشْرَبُ مِمَّا تَشْرَبُونَ (= تَشْرَبُونَ مِنْهُ)',
          conditionId: 'Boleh membuang «مِنْهُ / بِهِ» jika Maushul-nya juga dimasuki huruf jar yang sama!',
          exampleAr: 'وَيَشْرَبُ مِمَّا تَشْرَبُونَ (QS. Al-Mu’minun: 33)',
          noteId: 'Atau bila Mudhaf-nya Isim Fa’il bermakna sekarang: «فَاقْضِ مَا أَنْتَ قَاضٍ (= قَاضِيهِ)»!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Dialek «ذُو الطَّائِيَّة» (Kabilah Thayyi’)',
        detailId: 'Kabilah Thayyi’ memakai «ذُو» sebagai Isim Maushul bermakna «الَّذِي» (Mabni Sukun di semua keadaan, bukan Asma’ Sittah!): «جَاءَنِي ذُو قَامَ» (= الَّذِي قَامَ)!',
        exampleAr: 'فَإِنَّ الْمَاءَ مَاءُ أَبِي وَجَدِّي * وَبِئْرِي ذُو حَفَرْتُ وَذُو طَوَيْتُ (= الَّتِي حَفَرْتُ)',
        tribeOrSource: 'Audah al-Masalik & Syarh Ibn ‘Aqil',
      },
      {
        titleId: 'Dialek «الَّذُونَ» (Kabilah Hudzail & ‘Uqail)',
        detailId: 'Mayoritas Arab memakai «الَّذِينَ» (Mabni Fathah untuk Rafa’/Nashab/Jar), sedangkan Hudzail memakai «الَّذُونَ» saat Rafa’ dengan Wawu («نَحْنُ الَّذُونَ صَبَّحُوا الصَّبَاحَا»)!',
        exampleAr: 'نَحْنُ الَّذُونَ صَبَّحُوا الصَّبَاحَا',
        tribeOrSource: 'Audah al-Masalik & Syarh al-Asymuni',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira setiap kata ber-الـ setelah هَذَا pasti Badal',
        rightAr: 'هَذَا الْكِتَابُ مُفِيدٌ (الْكِتَابُ = Badal, مُفِيدٌ = Khabar) ≠ هَذَا الْكِتَابُ! (jika berhenti di sini, الْكِتَابُ = Khabar!)',
        whyId: 'Pastikan kalimat masih memiliki Khabar sebelum menyebut kata ber-الـ sebagai Badal!',
      },
    ],
    gundulReadingTipId:
      'Saat melihat الَّذِي / مَا / مَنْ diikuti Fi’il Muta’addi tapi objeknya seperti hilang («مَا تَفْعَلُوا», «الَّذِي خَلَقَ»), jangan bingung — itulah Hadzf al-‘A’id (dhamir objek هُ dibuang demi keringkasan)!',
    verbatimPassages: [
      {
        bookTitle: 'Syarh Ibn ‘Aqil ‘ala Alfiyyah',
        pageLabel: '١/ ١٦٠',
        url: 'https://shamela.ws/book/9904/36',
        arabicText:
          'وكلها يلزم بعده صلة على ضمير لائق مشتملة... والحذف عندهم كثير منجلي في عائد متصل إن انتصب بفعل أو وصف كمن نرجو يهب.',
        translationId:
          'Setiap Maushul wajib diiringi Shilah ber-‘A’id; dan pembuangan ‘A’id yang menempel pada Fi’il/Washf sangatlah banyak terjadi, seperti «مَنْ نَرْجُو يَهَبْ» (= نَرْجُوهُ).',
      },
    ],
  },

  'l1-taaddi-luzum': {
    moduleId: 'l1-taaddi-luzum',
    etymologyAndDefinitionId:
      'Dalam Audah al-Masalik (٢/ ١٥٥–١٦٦), Ibnu Hisyam mengklasifikasikan Fi’il berdasarkan objeknya menjadi 4 tingkat: Lazim (0 objek), Muta’addi ke 1 objek (ضَرَبَ), Muta’addi ke 2 objek bukan Mubtada’-Khabar (أَعْطَى، كَسَا), Muta’addi ke 2 objek asal Mubtada’-Khabar (ظَنَّ), dan Muta’addi ke 3 objek (أَعْلَمَ / أَرَى)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'الفعل اللازم ما لا يصل إلى مفعوله إلا بحرف جر، وعلامته أن يدل على سجية أو هيئة أو نظافة أو دنس أو عرض أو يكون على وزن فَعُلَ أو انْفَعَلَ.',
        explanationId: 'Memberikan ciri-ciri semantik & wazan cepat untuk langsung mengenali Fi’il Lazim tanpa membuka kamus!',
        url: 'https://shamela.ws/book/11825/534',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Tanda Cepat Mengenali Fi’il Lazim (Pasti Tidak Butuh Objek!) & Hukum Hadzf Harf Jar',
      rows: [
        {
          category: 'وزن فَعُلَ (السجايا والطبائع)',
          ruleAr: 'شَرُفَ، كَرُمَ، حَسُنَ، ظَرُفَ، جَبُنَ',
          conditionId: 'Seluruh Fi’il berwazan فَعُلَ (dammah huruf tengah) 100% adalah Fi’il Lazim!',
          exampleAr: 'كَرُمَ الطَّالِبُ وَحَسُنَ خُلُقُهُ',
          noteId: 'Tidak ada satu pun Fi’il wazan فَعُلَ yang Muta’addi (kecuali رَحُبَتْكُمُ الدَّارُ secara tadhmin)!',
        },
        {
          category: 'وزن انْفَعَلَ / افْعَلَّ (المطاوعة والألوان)',
          ruleAr: 'انْكَسَرَ، انْطَلَقَ، احْمَرَّ، اخْضَرَّ',
          conditionId: 'Wazan refleksif (انْفَعَلَ) dan warna/cacat (افْعَلَّ) selalu Lazim.',
          exampleAr: 'انْكَسَرَ الزُّجَاجُ وَاحْمَرَّ الْوَرْدُ',
          noteId: 'Cepat dikenali di kitab gundul.',
        },
        {
          category: 'النصب على نزع الخافض (Membuang Huruf Jar!)',
          ruleAr: 'وَاخْتَارَ مُوسَىٰ قَوْمَهُ سَبْعِينَ رَجُلًا (= مِنْ قَوْمِهِ)',
          conditionId: 'Jika huruf jar dibuang sebelum أَنْ / أَنَّ hukumnya Qiyasi (boleh selalu: «عَجِبْتُ أَنْ تَغِيبَ» = مِنْ أَنْ); selain itu bersifat Sama’i (seperti QS. Al-A’raf: 155)!',
          exampleAr: 'تَمُرُّونَ الدِّيَارَ وَلَمْ تَعُوجُوا (= بِالدِّيَارِ)',
          noteId: 'Istilah penting di kitab Tafsir & I’rab: «منصوب على نزع الخافض»!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Fi’il yang Bisa Muta’addi Langsung ATAU Lewat Huruf Jar',
        detailId: 'Beberapa Fi’il dalam Al-Qur’an boleh langsung menashabkan objek ataupun memakai huruf jar: «شَكَرَ لَهُ / شَكَرَهُ»، «نَصَحَ لَهُ / نَصَحَهُ»، «دَخَلَ الْبَيْتَ / دَخَلَ فِي الْبَيْتِ»!',
        exampleAr: 'أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ / فَاشْكُرُوا نِعْمَتَ اللَّهِ',
        tribeOrSource: 'Audah al-Masalik & An-Nahw al-Wafi',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira «رَغِبَ فِي» sama maknanya dengan «رَغِبَ عَنْ»',
        rightAr: 'رَغِبَ فِي (mencintai/menginginkan) ≠ رَغِبَ عَنْ (membenci/berpaling dari)!',
        whyId: 'Huruf jar yang menyertai Fi’il Lazim bisa membalikkan makna 180 derajat (seperti مَالَ إِلَى vs مَالَ عَنْ)!',
      },
    ],
    gundulReadingTipId:
      'Ketika membaca kitab tafsir dan melihat istilah «منصوب بنزع الخافض», maksudnya adalah kata benda yang asalnya Majrur oleh huruf jar, lalu huruf jarnya dibuang sehingga berubah menjadi Manshub!',
    verbatimPassages: [
      {
        bookTitle: 'Audah al-Masalik ila Alfiyyah Ibn Malik',
        pageLabel: '٢/ ١٥٥',
        url: 'https://shamela.ws/book/11825/534',
        arabicText:
          'علامة الفعل المعدى أن يتصل به هاء غير مصدر كـ «ضربه»، وعلامة اللازم أن لا يتصل به ذلك نحو «قعد وخرج»، ويتعدى اللازم بالهمزة أو التضعيف أو حرف الجر.',
        translationId:
          'Tanda Fi’il Muta’addi adalah dapat bersambung Ha’ dhamir objek (ضَرَبَهُ); tanda Fi’il Lazim adalah tidak dapat bersambung dengannya (قَعَدَ، خَرَجَ), dan ia dijadikan Muta’addi dengan Hamzah, Tasydid, atau Huruf Jar.',
      },
    ],
  },

  'l1-huruf-jar': {
    moduleId: 'l1-huruf-jar',
    etymologyAndDefinitionId:
      'Bab Huruf Jar dalam Audah al-Masalik (٣/ ٩–٩٢) membedah ke-20 huruf jar secara menyeluruh, termasuk konsep vital **Ta’alluq al-Jar wal-Majrur** (keterikatan ke Fi’il/Syibhul Fi’il) serta 3 kategori huruf jar: Ashli (butuh makna & ta’alluq), Za’id (hanya taukid, tanpa ta’alluq), dan Syabih biz-Za’id (رُبَّ، خَلَا، عَدَا، حَاشَا — punya makna tapi tanpa ta’alluq)!',
    crossBookDefinitions: [
      {
        bookName: 'Audah al-Masalik',
        author: 'Ibnu Hisyam (w. 761 H)',
        definitionAr: 'حروف الجر عشرون... سبعة منها لا تجر إلا الظاهر وهي: حتى ومذ ومنذ ورب والواو والتاء والكاف.',
        explanationId: 'Membagi 20 huruf jar berdasarkan jenis kata benda yang boleh dimasukinya.',
        url: 'https://shamela.ws/book/11825/534',
      },
    ],
    conditionsAndMatrix: {
      titleId: 'Peta 3 Jenis Huruf Jar & Hukum Ta’alluq (Kunci I’rab Kitab Kuning!)',
      rows: [
        {
          category: '١. حرف جر أصلي (تعلق واجب)',
          ruleAr: 'مِنْ، إِلَى، عَنْ، عَلَى، فِي، الْبَاء، اللَّام، الْكَاف',
          conditionId: 'Memiliki makna khusus dan WAJIB terikat (Muta’alliq) dengan Fi’il/Washf (baik tampak seperti «كَتَبْتُ بِالْقَلَمِ» maupun tersimpan seperti «الْحَمْدُ [كائنٌ] لِلَّهِ»).',
          exampleAr: 'بِسْمِ اللَّهِ (متعلق بـ أبتدئُ أو ابتدائي كائنٌ)',
          noteId: 'Ini penjelasan mengapa di Tafsir MCP tertulis «والجار والمجرور متعلقان بخبر محذوف»!',
        },
        {
          category: '٢. حرف جر زائد (توكيد فقط — لا تعلق!)',
          ruleAr: 'مِنْ (بعد نفي/استفهام + نكرة) | الْبَاء (خبر ليس، فاعل كفى) | الكاف (لَيْسَ كَمِثْلِهِ شَيْءٌ)',
          conditionId: 'Menguatkan makna secara retoris; kata setelahnya tetap punya jabatan asal (Fa’il/Maf’ul/Khabar) secara Mahalli!',
          exampleAr: 'لَيْسَ كَمِثْلِهِ شَيْءٌ (الكاف زائدة للتوكيد!)',
          noteId: 'Para ulama Al-Qur’an lebih beradab menyebutnya «صلة / للتوكيد» alih-alih "za’id" (tambahan sia-sia).',
        },
        {
          category: '٣. شبيه بالزائد (له معنى ولا يتعلق!)',
          ruleAr: 'رُبَّ (للتكثير أو التقليل) | خَلَا، عَدَا، حَاشَا (للاستثناء)',
          conditionId: 'Membawa makna baru, namun secara sintaksis tidak terikat (Muta’alliq) dengan Fi’il sebelumnya.',
          exampleAr: 'رُبَّ كَلِمَةٍ أَحْيَتْ قَلْبًا',
          noteId: 'Lihat pula لَعَلَّ (dialek ‘Uqail) & مَتَى (dialek Hudzail: «أَخْرَجَهَا مَتَى كُمِّهِ» = مِنْ كُمِّهِ!).',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Dialek Kabilah ‘Uqail (لَعَلَّ sebagai Huruf Jar) & Hudzail (مَتَى bermakna مِنْ)',
        detailId: 'Dua dari 20 huruf jar dalam Alfiyyah adalah dialek kabilah khusus: Kabilah ‘Uqail meng-kasrah-kan kata setelah لَعَلَّ («لَعَلَّ أَبِي الْمِغْوَارِ مِنْكَ قَرِيبُ»), sedangkan Kabilah Hudzail memakai مَتَى bermakna مِنْ («شَرِبْنَ بِمَاءِ الْبَحْرِ ثُمَّ تَرَفَّعَتْ * مَتَى لُجَجٍ خُضْرٍ»)!',
        exampleAr: 'مَتَى لُجَجٍ خُضْرٍ (= مِنْ لُجَجٍ)',
        tribeOrSource: 'Audah al-Masalik (٣/ ١٤) & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'Mengira «عَلَى / عَنْ» tidak pernah bisa menjadi Isim',
        rightAr: 'Bila didahului مِنْ («مِنْ عَلَى» / «مِنْ عَنْ يَمِينِهِ»), keduanya berubah jadi ISIM bermakna فَوْقَ dan جَانِب!',
        whyId: 'Harf Jar tidak bisa masuk ke Harf Jar — maka kata setelah مِنْ otomatis berstatus Isim!',
      },
    ],
    gundulReadingTipId:
      'Setiap kali Anda menemukan huruf «مِنْ» sebelum kata benda nakirah dalam kalimat negatif atau pertanyaan («مَا رَأَيْتُ مِنْ أَحَدٍ»), coba tutup «مِنْ»-nya! Jika kalimat tetap utuh («مَا رَأَيْتُ أَحَدًا»), itulah مِنْ Za’idah!',
    verbatimPassages: [
      {
        bookTitle: 'Mughni al-Labib (Bab al-Kaf & al-Ba’)',
        pageLabel: 'ص ١٩١',
        url: 'https://shamela.ws/book/6972/180',
        arabicText:
          'الثالث: المجاوزة كـ «عن» كقوله: إذا رضيت عليّ بنو قشير ... أي: عني، ويحتمل أن «رضي» ضُمّن معنى «عطف».',
        translationId:
          'Makna ketiga dari «عَلَى» adalah Mujawazah seperti «عَنْ» (seperti syair: bila Bani Qusyair ridha terhadapku [= عَنِّي]), atau mengandung teknik Tadhmin (menyisipkan makna kasih sayang).',
      },
    ],
  },

  'l1-idhafah': {
    moduleId: 'l1-idhafah',
    etymologyAndDefinitionId:
      'Dalam Audah al-Masalik (٣/ ٩٥–١٩٨), Bab Idhafah mengupas tuntas 3 makna Idhafah Ma’nawiyyah (Lamiyyah, Bayaniyyah/مِنْ, Zharfiyyah/فِي), hukum Idhafah Lafzhiyyah, daftar Isim yang WAJIB selalu Mudhaf (عِنْدَ، لَدَى، سِوَى، قُصَارَى، كِلَا/كِلْتَا، أَيّ), serta Isim yang khusus Mudhaf ke kalimat (إِذْ، إِذَا، حَيْثُ)!',
    crossBookDefinitions: [
      {
        bookName: 'Tawdih al-Maqashid wa al-Masalik',
        author: 'Al-Muradi (w. 749 H)',
        definitionAr: 'الإضافة المعنوية تفيد التعريف أو التخصيص وتقدر باللام أو من أو في؛ واللفظية لا تفيد إلا التخفيف.',
        explanationId: 'Memisahkan fungsi semantik (Ma’nawiyyah) dari fungsi fonetik/keringanan (Lafzhiyyah).',
        url: 'https://shamela.ws/book/9988/173',
      },
    ],
    conditionsAndMatrix: {
      titleId: '3 Makna Idhafah Ma’nawiyyah & Isim Wajib Mudhaf (Audah al-Masalik)',
      rows: [
        {
          category: '١. بمعنى (فِي) — الظرفية',
          ruleAr: 'بَلْ مَكْرُ اللَّيْلِ وَالنَّهَارِ (= مَكْرٌ فِي اللَّيْلِ)',
          conditionId: 'Bila Mudhaf Ilaih adalah wadah waktu/tempat bagi Mudhaf (QS. Saba’: 33 & Yusuf: 39: «يَا صَاحِبَيِ السِّجْنِ»).',
          exampleAr: 'شَهِيدُ الدَّارِ / صَلَاةُ اللَّيْلِ',
          noteId: 'Sangat sering dipakai dalam idiom Arab!',
        },
        {
          category: '٢. بمعنى (مِنْ) — البيانية',
          ruleAr: 'خَاتَمُ ذَهَبٍ / ثَوْبُ حَرِيرٍ (= مِنْ ذَهَبٍ)',
          conditionId: 'Bila Mudhaf adalah bagian dari bahan Mudhaf Ilaih dan sah diberitakan dengannya («الخاتم ذهب»).',
          exampleAr: 'بَابُ خَشَبٍ',
          noteId: 'Menjelaskan bahan pembuat benda.',
        },
        {
          category: '٣. بمعنى (اللام) — الملك أو الاختصاص (الأصل!)',
          ruleAr: 'كِتَابُ زَيْدٍ / بَابُ الْمَسْجِدِ',
          conditionId: 'Menunjukkan kepemilikan atau kekhususan; mencakup semua Idhafah di luar makna فِي dan مِنْ.',
          exampleAr: 'رَسُولُ اللَّهِ / طَالِبُ الْعِلْمِ',
          noteId: 'Paling dominan (90% kasus Idhafah).',
        },
        {
          category: 'ملازمة الإضافة للجمل (حَيْثُ، إِذْ، إِذَا)',
          ruleAr: 'اجْلِسْ حَيْثُ يَجْلِسُ الْعُلَمَاءُ',
          conditionId: 'حَيْثُ wajib disandarkan ke kalimat (Ismiyyah atau Fi’liyyah); إِذَا khusus disandarkan ke kalimat Fi’liyyah!',
          exampleAr: 'مِنْ حَيْثُ لَا يَحْتَسِبُ (جملة لا يحتسب في محل جر مضاف إليه!)',
          noteId: 'Menjelaskan kedudukan kalimat setelah حَيْثُ dan إِذَا!',
        },
      ],
    },
    exceptionsAndDialects: [
      {
        titleId: 'Hukum «كِلَا وَكِلْتَا»: Mu’rab Mutsanna vs Taqdiri!',
        detailId: 'Jika كِلَا/كِلْتَا disandarkan ke DHAMIR («جَاءَ كِلَاهُمَا / رَأَيْتُ كِلَيْهِمَا»), ia di-i’rab seperti Mutsanna (Alif/Ya’)! Namun jika disandarkan ke ISIM ZHAHIR («كِلَا الرَّجُلَيْنِ / كِلْتَا الْجَنَّتَيْنِ» — QS. Al-Kahfi: 33), ia di-i’rab dengan harakat Muqaddarah seperti Isim Maqshur!',
        exampleAr: 'كِلْتَا الْجَنَّتَيْنِ آتَتْ أُكُلَهَا (QS. Al-Kahfi: 33 — ضمة مقدرة على الألف!)',
        tribeOrSource: 'Audah al-Masalik & Syarh Ibn ‘Aqil',
      },
    ],
    commonMistakes: [
      {
        wrongAr: 'الْكِتَابُ زَيْدٍ atau كِتَابٌ زَيْدٍ (memakai الـ atau Tanwin pada Mudhaf)',
        rightAr: 'كِتَابُ زَيْدٍ (Tanpa الـ dan tanpa Tanwin!)',
        whyId: 'Idhafah Ma’nawiyyah pantang menggabungkan الـ atau Tanwin dengan status Mudhaf.',
      },
    ],
    gundulReadingTipId:
      'Bila melihat dua kata benda berurutan di kitab gundul di mana kata pertama TANPA الـ dan TANPA tanwin, sedangkan kata kedua memakai الـ («مُقَدِّمَةُ الْكِتَابِ», «فَصْلُ الْمُبْتَدَإِ»), 95% itu adalah susunan Mudhaf + Mudhaf Ilaih!',
    verbatimPassages: [
      {
        bookTitle: 'Tawdih al-Maqashid wa al-Masalik',
        pageLabel: '١/ ١٩٥',
        url: 'https://shamela.ws/book/9988/173',
        arabicText:
          'وذي الإضافة اسمها لفظية ... وتلك محضة ومعنوية. واعلم أن الإضافة اللفظية لا تفيد تعريفًا ولا تخصيصًا وإنما تفيد التخفيف بحذف التنوين أو النون.',
        translationId:
          'Idhafah jenis ini disebut Lafzhiyyah, sedangkan yang satunya Mahdhah/Ma’nawiyyah. Ketahuilah bahwa Idhafah Lafzhiyyah tidak mema’rifahkan dan tidak mengkhususkan, melainkan hanya meringankan bacaan dengan membuang tanwin atau nun.',
      },
    ],
  },
};
