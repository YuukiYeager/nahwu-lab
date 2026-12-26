import type { SoroganPassage, SoroganWord } from './soroganTexts';
import { stripTashkeel } from '../utils/arabic';

export interface ArbainKeyWord {
  match: string;
  pegonRole: string;
  pegonMeaningId: string;
  irabRoleId: string;
  ruleHintId: string;
  choices?: [string, string, string];
}

export interface ArbainHadith {
  number: number;
  titleId: string;
  titleAr: string;
  narrator: string;
  level: 1 | 2 | 3;
  arabicFull: string;
  translationId: string;
  keyWords: ArbainKeyWord[];
}

export function buildArbainSoroganPassage(h: ArbainHadith): SoroganPassage {
  const rawTokens = h.arabicFull.split(/\s+/).filter(Boolean);
  const usedKeys = new Set<number>();

  const words: SoroganWord[] = rawTokens.map((tok, i) => {
    const cleanTok = stripTashkeel(tok).replace(/[،؛؟.:!«»()"']/g, '');
    const kwIdx = h.keyWords.findIndex(
      (kw, ki) => !usedKeys.has(ki) && stripTashkeel(kw.match).replace(/[،؛؟.:!«»()"']/g, '') === cleanTok
    );
    const kw = kwIdx >= 0 ? h.keyWords[kwIdx] : undefined;
    if (kwIdx >= 0) usedKeys.add(kwIdx);

    return {
      id: `arb-${h.number}-${i}`,
      vocalized: tok,
      gundul: stripTashkeel(tok),
      pegonRole: kw?.pegonRole ?? '',
      pegonMeaningId: kw?.pegonMeaningId ?? '',
      irabRoleId: kw?.irabRoleId ?? (cleanTok.startsWith('ال') ? 'Isim Ma’rifah' : 'Lafaz Hadits'),
      ruleHintId: kw?.ruleHintId ?? 'Klik tombol Akar untuk membedah akar kata dan wazan di Mu’jam.',
      harakatChoices: kw?.choices
        ? kw.choices.map((ch) => ({
            labelAr: ch,
            fullWord: ch,
            isCorrect: stripTashkeel(ch) === cleanTok && ch === tok.replace(/[،؛؟.:!«»()"']/g, ''),
          }))
        : undefined,
    };
  });

  // Ensure every harakatChoices group has exactly one marked correct
  for (const w of words) {
    if (w.harakatChoices && !w.harakatChoices.some((c) => c.isCorrect)) {
      const bare = w.vocalized.replace(/[،؛؟.:!«»()"']/g, '');
      const exact = w.harakatChoices.find((c) => c.labelAr === bare) ?? w.harakatChoices[0];
      exact.isCorrect = true;
    }
  }

  return {
    id: `arbain-${h.number}`,
    titleId: `Hadits #${h.number} — ${h.titleId}`,
    titleAr: `الْحَدِيثُ ${h.number}: ${h.titleAr}`,
    sourceBook: `Al-Arba’in An-Nawawiyyah • ${h.narrator}`,
    level: h.level,
    translationId: h.translationId,
    words,
  };
}

export const ARBAIN_NAWAWI: ArbainHadith[] = [
  {
    number: 1,
    titleId: 'Niat dalam Setiap Amal',
    titleAr: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    narrator: 'HR. Bukhari & Muslim',
    level: 1,
    arabicFull: 'عَنْ أَمِيرِ الْمُؤْمِنِينَ أَبِي حَفْصٍ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.',
    translationId: 'Dari Amirul Mukminin Abu Hafsh Umar bin al-Khaththab radhiyallahu ‘anhu, ia berkata: Aku mendengar Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Sesungguhnya setiap amalan itu tergantung pada niatnya, dan sesungguhnya setiap orang akan mendapatkan apa yang ia niatkan. Barang siapa hijrahnya kepada Allah dan Rasul-Nya, maka hijrahnya kepada Allah dan Rasul-Nya. Dan barang siapa hijrahnya untuk dunia yang ingin diraihnya atau wanita yang ingin dinikahinya, maka hijrahnya kepada apa yang ia niatkan itu.”',
    keyWords: [
      { match: 'أَمِيرِ', pegonRole: '', pegonMeaningId: 'pemimpin', irabRoleId: 'Isim Majrur (Mudhaf)', ruleHintId: 'Majrur oleh huruf jar عَنْ dengan tanda kasrah.', choices: ['أَمِيرُ', 'أَمِيرَ', 'أَمِيرِ'] },
      { match: 'عُمَرَ', pegonRole: '', pegonMeaningId: 'Umar', irabRoleId: 'Badal Majrur (Mamnu’ min ash-Sharf)', ruleHintId: 'Nama berpola فُعَل termasuk mamnu’ min ash-sharf sehingga tanda jarnya fathah.', choices: ['عُمَرَ', 'عُمَرِ', 'عُمَرٍ'] },
      { match: 'الْأَعْمَالُ', pegonRole: 'utawi', pegonMeaningId: 'pira-pira amal', irabRoleId: 'Mubtada’ (Marfu’ Dhammah)', ruleHintId: 'Ma Kaffah (مَا) membatalkan amal إِنَّ sehingga kembali mubtada’ marfu’.', choices: ['الْأَعْمَالُ', 'الْأَعْمَالَ', 'الْأَعْمَالِ'] },
    ],
  },
  {
    number: 2,
    titleId: 'Islam, Iman & Ihsan (Hadits Jibril)',
    titleAr: 'الْإِسْلَامُ وَالْإِيمَانُ وَالْإِحْسَانُ',
    narrator: 'HR. Muslim',
    level: 3,
    arabicFull: 'عَنْ عُمَرَ رَضِيَ اللَّهُ عَنْهُ أَيْضًا قَالَ: بَيْنَمَا نَحْنُ جُلُوسٌ عِنْدَ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ ذَاتَ يَوْمٍ إِذْ طَلَعَ عَلَيْنَا رَجُلٌ شَدِيدُ بَيَاضِ الثِّيَابِ شَدِيدُ سَوَادِ الشَّعْرِ لَا يُرَى عَلَيْهِ أَثَرُ السَّفَرِ وَلَا يَعْرِفُهُ مِنَّا أَحَدٌ، حَتَّى جَلَسَ إِلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فَأَسْنَدَ رُكْبَتَيْهِ إِلَى رُكْبَتَيْهِ وَوَضَعَ كَفَّيْهِ عَلَى فَخِذَيْهِ وَقَالَ: يَا مُحَمَّدُ أَخْبِرْنِي عَنِ الْإِسْلَامِ، فَقَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: الْإِسْلَامُ أَنْ تَشْهَدَ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ وَتُقِيمَ الصَّلَاةَ وَتُؤْتِيَ الزَّكَاةَ وَتَصُومَ رَمَضَانَ وَتَحُجَّ الْبَيْتَ إِنِ اسْتَطَعْتَ إِلَيْهِ سَبِيلًا، قَالَ: صَدَقْتَ، فَعَجِبْنَا لَهُ يَسْأَلُهُ وَيُصَدِّقُهُ. قَالَ: فَأَخْبِرْنِي عَنِ الْإِيمَانِ، قَالَ: أَنْ تُؤْمِنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ، قَالَ: صَدَقْتَ. قَالَ: فَأَخْبِرْنِي عَنِ الْإِحْسَانِ، قَالَ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ. قَالَ: فَأَخْبِرْنِي عَنِ السَّاعَةِ، قَالَ: مَا الْمَسْؤُولُ عَنْهَا بِأَعْلَمَ مِنَ السَّائِلِ. قَالَ: فَأَخْبِرْنِي عَنْ أَمَارَاتِهَا، قَالَ: أَنْ تَلِدَ الْأَمَةُ رَبَّتَهَا، وَأَنْ تَرَى الْحُفَاةَ الْعُرَاةَ الْعَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي الْبُنْيَانِ. ثُمَّ انْطَلَقَ فَلَبِثْتُ مَلِيًّا، ثُمَّ قَالَ: يَا عُمَرُ أَتَدْرِي مَنِ السَّائِلُ؟ قُلْتُ: اللَّهُ وَرَسُولُهُ أَعْلَمُ. قَالَ: فَإِنَّهُ جِبْرِيلُ أَتَاكُمْ يُعَلِّمُكُمْ دِينَكُمْ.',
    translationId: 'Dari Umar radhiyallahu ‘anhu pula, ia berkata: Ketika kami duduk di dekat Rasulullah suatu hari, tiba-tiba datang seorang laki-laki berpakaian sangat putih dan berambut sangat hitam, tidak tampak bekas perjalanan padanya dan tak seorang pun dari kami mengenalnya. Ia duduk di hadapan Nabi, menyandarkan kedua lututnya ke lutut Nabi, meletakkan kedua telapak tangannya di atas pahanya, lalu bertanya: “Wahai Muhammad, kabarkan kepadaku tentang Islam.” Nabi menjawab: “Islam adalah engkau bersaksi bahwa tiada ilah selain Allah dan Muhammad adalah utusan Allah, mendirikan shalat, menunaikan zakat, berpuasa Ramadhan, dan berhaji ke Baitullah bila mampu.” Ia berkata: “Engkau benar.” Kami heran ia bertanya sekaligus membenarkan. Lalu ia bertanya tentang Iman: “Beriman kepada Allah, malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya, hari akhir, dan takdir baik maupun buruk.” Ia bertanya tentang Ihsan: “Engkau beribadah kepada Allah seakan melihat-Nya; jika tidak melihat-Nya maka sesungguhnya Dia melihatmu.” Ia bertanya tentang Kiamat dan tanda-tandanya: “Yang ditanya tidak lebih tahu dari yang bertanya...”. Setelah lelaki itu pergi, Nabi bersabda: “Wahai Umar, tahukah engkau siapa penanya itu? Ia adalah Jibril yang datang mengajarkan agama kalian.”',
    keyWords: [
      { match: 'رَجُلٌ', pegonRole: 'sopo', pegonMeaningId: 'wong lanang', irabRoleId: 'Fa’il (Marfu’ Dhammah)', ruleHintId: 'Pelaku dari fi’il طَلَعَ.', choices: ['رَجُلٌ', 'رَجُلًا', 'رَجُلٍ'] },
      { match: 'مُحَمَّدُ', pegonRole: '', pegonMeaningId: 'Muhammad', irabRoleId: 'Munada Mufrad ‘Alam (Mabni Dhammah)', ruleHintId: 'Munada mufrad ‘alam mabni dhammah TANPA tanwin.', choices: ['مُحَمَّدُ', 'مُحَمَّدٌ', 'مُحَمَّدًا'] },
      { match: 'تَشْهَدَ', pegonRole: '', pegonMeaningId: 'nyekseni', irabRoleId: 'Fi’il Mudhari’ Manshub', ruleHintId: 'Manshub oleh أَنْ dengan fathah.', choices: ['تَشْهَدَ', 'تَشْهَدُ', 'تَشْهَدْ'] },
    ],
  },
  {
    number: 3,
    titleId: 'Rukun Islam yang Lima',
    titleAr: 'بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ',
    narrator: 'HR. Bukhari & Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي عَبْدِ الرَّحْمَنِ عَبْدِ اللَّهِ بْنِ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَحَجِّ الْبَيْتِ، وَصَوْمِ رَمَضَانَ.',
    translationId: 'Dari Abu Abdurrahman Abdullah bin Umar bin al-Khaththab radhiyallahu ‘anhuma, ia berkata: Aku mendengar Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Islam dibangun di atas lima perkara: bersaksi bahwa tiada ilah selain Allah dan Muhammad adalah utusan Allah, mendirikan shalat, menunaikan zakat, berhaji ke Baitullah, dan berpuasa Ramadhan.”',
    keyWords: [
      { match: 'الْإِسْلَامُ', pegonRole: 'opo', pegonMeaningId: 'Islam', irabRoleId: 'Na’ibul Fa’il (Marfu’)', ruleHintId: 'بُنِيَ adalah fi’il majhul sehingga الْإِسْلَامُ menjadi na’ibul fa’il.', choices: ['الْإِسْلَامُ', 'الْإِسْلَامَ', 'الْإِسْلَامِ'] },
      { match: 'خَمْسٍ:', pegonRole: '', pegonMeaningId: 'lima', irabRoleId: 'Isim Majrur', ruleHintId: 'Majrur oleh huruf jar عَلَى.', choices: ['خَمْسٍ', 'خَمْسًا', 'خَمْسٌ'] },
      { match: 'رَمَضَانَ.', pegonRole: '', pegonMeaningId: 'Ramadhan', irabRoleId: 'Mudhaf Ilaih Majrur Fathah', ruleHintId: 'Mamnu’ min ash-sharf (diakhiri alif-nun tambahan).', choices: ['رَمَضَانَ', 'رَمَضَانِ', 'رَمَضَانٍ'] },
    ],
  },
  {
    number: 4,
    titleId: 'Tahapan Penciptaan & Takdir Manusia',
    titleAr: 'إِنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ',
    narrator: 'HR. Bukhari & Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي عَبْدِ الرَّحْمَنِ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ قَالَ: حَدَّثَنَا رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَهُوَ الصَّادِقُ الْمَصْدُوقُ: إِنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ فِي بَطْنِ أُمِّهِ أَرْبَعِينَ يَوْمًا نُطْفَةً، ثُمَّ يَكُونُ عَلَقَةً مِثْلَ ذَٰلِكَ، ثُمَّ يَكُونُ مُضْغَةً مِثْلَ ذَٰلِكَ، ثُمَّ يُرْسَلُ إِلَيْهِ الْمَلَكُ فَيَنْفُخُ فِيهِ الرُّوحَ، وَيُؤْمَرُ بِأَرْبَعِ كَلِمَاتٍ: بِكَتْبِ رِزْقِهِ، وَأَجَلِهِ، وَعَمَلِهِ، وَشَقِيٌّ أَوْ سَعِيدٌ. فَوَاللَّهِ الَّذِي لَا إِلَٰهَ غَيْرُهُ إِنَّ أَحَدَكُمْ لَيَعْمَلُ بِعَمَلِ أَهْلِ الْجَنَّةِ حَتَّى مَا يَكُونُ بَيْنَهُ وَبَيْنَهَا إِلَّا ذِرَاعٌ فَيَسْبِقُ عَلَيْهِ الْكِتَابُ فَيَعْمَلُ بِعَمَلِ أَهْلِ النَّارِ فَيَدْخُلُهَا، وَإِنَّ أَحَدَكُمْ لَيَعْمَلُ بِعَمَلِ أَهْلِ النَّارِ حَتَّى مَا يَكُونُ بَيْنَهُ وَبَيْنَهَا إِلَّا ذِرَاعٌ فَيَسْبِقُ عَلَيْهِ الْكِتَابُ فَيَعْمَلُ بِعَمَلِ أَهْلِ الْجَنَّةِ فَيَدْخُلُهَا.',
    translationId: 'Dari Abdullah bin Mas’ud radhiyallahu ‘anhu, ia berkata: Rasulullah shallallahu ‘alaihi wa sallam—beliau adalah orang yang jujur lagi dipercaya—bercerita kepada kami: “Sesungguhnya salah seorang di antara kalian dikumpulkan penciptaannya dalam perut ibunya selama 40 hari sebagai nutfah, lalu menjadi ‘alaqah selama itu pula, lalu menjadi mudghah selama itu pula, kemudian diutus kepadanya malaikat lalu ditiupkan ruh padanya dan diperintahkan mencatat empat perkara: rezekinya, ajalnya, amalnya, dan celaka atau bahagia. Demi Allah yang tiada ilah selain-Nya, sungguh salah seorang di antara kalian beramal dengan amalan ahli surga hingga jarak antara dirinya dan surga tinggal sehasta, lalu takdir mendahuluinya sehingga ia beramal amalan ahli neraka lalu memasukinya...”',
    keyWords: [
      { match: 'أَرْبَعِينَ', pegonRole: '', pegonMeaningId: 'patang puluh', irabRoleId: 'Zharf Zaman Manshub (Ya’)', ruleHintId: 'Mulhaq jamak mudzakkar salim, manshub dengan ya’.', choices: ['أَرْبَعِينَ', 'أَرْبَعُونَ', 'أَرْبَعَانِ'] },
      { match: 'يَوْمًا', pegonRole: '', pegonMeaningId: 'dino', irabRoleId: 'Tamyiz ‘Adad (Manshub)', ruleHintId: 'Ma’dud rentang 11–99 wajib mufrad manshub.', choices: ['يَوْمًا', 'يَوْمٍ', 'أَيَّامٍ'] },
      { match: 'الْمَلَكُ', pegonRole: 'opo', pegonMeaningId: 'malaikat', irabRoleId: 'Na’ibul Fa’il (Marfu’)', ruleHintId: 'Setelah fi’il majhul يُرْسَلُ.', choices: ['الْمَلَكُ', 'الْمَلَكَ', 'الْمَلَكِ'] },
    ],
  },
  {
    number: 5,
    titleId: 'Larangan Mengada-ada dalam Agama',
    titleAr: 'مَنْ أَحْدَثَ فِي أَمْرِنَا',
    narrator: 'HR. Bukhari & Muslim',
    level: 1,
    arabicFull: 'عَنْ أُمِّ الْمُؤْمِنِينَ أُمِّ عَبْدِ اللَّهِ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا قَالَتْ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: مَنْ أَحْدَثَ فِي أَمْرِنَا هَٰذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ. وَفِي رِوَايَةٍ لِمُسْلِمٍ: مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ.',
    translationId: 'Dari Ummul Mukminin Aisyah radhiyallahu ‘anha, ia berkata: Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Barang siapa mengada-adakan perkara baru dalam urusan (agama) kami ini yang bukan bagian darinya, maka ia tertolak.” Dalam riwayat Muslim: “Barang siapa melakukan suatu amalan yang tidak ada perintah kami atasnya, maka ia tertolak.”',
    keyWords: [
      { match: 'عَائِشَةَ', pegonRole: '', pegonMeaningId: 'Aisyah', irabRoleId: 'Badal Majrur (Mamnu’)', ruleHintId: 'Nama mu’annats termasuk mamnu’ min ash-sharf → majrur fathah.', choices: ['عَائِشَةَ', 'عَائِشَةِ', 'عَائِشَةٍ'] },
      { match: 'رَدٌّ.', pegonRole: 'iku', pegonMeaningId: 'ditolak', irabRoleId: 'Khabar (Marfu’ Dhammah)', ruleHintId: 'Khabar dari mubtada’ هُوَ.', choices: ['رَدٌّ', 'رَدًّا', 'رَدٍّ'] },
    ],
  },
  {
    number: 6,
    titleId: 'Halal, Haram & Perkara Syubhat',
    titleAr: 'الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ',
    narrator: 'HR. Bukhari & Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي عَبْدِ اللَّهِ النُّعْمَانِ بْنِ بَشِيرٍ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: إِنَّ الْحَلَالَ بَيِّنٌ وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الشُّبُهَاتِ فَقَدِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ، وَمَنْ وَقَعَ فِي الشُّبُهَاتِ وَقَعَ فِي الْحَرَامِ، كَالرَّاعِي يَرْعَى حَوْلَ الْحِمَى يُوشِكُ أَنْ يَرْتَعَ فِيهِ، أَلَا وَإِنَّ لِكُلِّ مَلِكٍ حِمًى، أَلَا وَإِنَّ حِمَى اللَّهِ مَحَارِمُهُ، أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ.',
    translationId: 'Dari Nu’man bin Basyir radhiyallahu ‘anhuma: Aku mendengar Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Sesungguhnya yang halal itu jelas dan yang haram itu jelas. Di antara keduanya ada perkara-perkara syubhat yang tidak diketahui oleh kebanyakan manusia. Barang siapa menjaga diri dari syubhat, maka ia telah membersihkan agama dan kehormatannya... Ketahuilah, di dalam jasad ada segumpal daging; bila ia baik maka baiklah seluruh jasad, dan bila ia rusak maka rusaklah seluruh jasad. Ketahuilah, itulah hati.”',
    keyWords: [
      { match: 'الْحَلَالَ', pegonRole: 'utawi', pegonMeaningId: 'perkoro halal', irabRoleId: 'Isim Inna (Manshub)', ruleHintId: 'Dinashabkan oleh إِنَّ dengan fathah.', choices: ['الْحَلَالَ', 'الْحَلَالُ', 'الْحَلَالِ'] },
      { match: 'بَيِّنٌ', pegonRole: 'iku', pegonMeaningId: 'jelas', irabRoleId: 'Khabar Inna (Marfu’)', ruleHintId: 'Dirafa’kan oleh إِنَّ dengan dhammah.', choices: ['بَيِّنٌ', 'بَيِّنًا', 'بَيِّنٍ'] },
      { match: 'كُلُّهُ،', pegonRole: '', pegonMeaningId: 'sekabehane', irabRoleId: 'Taukid Ma’nawi (Marfu’)', ruleHintId: 'Mengikuti الْجَسَدُ yang marfu’ sebagai fa’il.', choices: ['كُلُّهُ', 'كُلَّهُ', 'كُلِّهِ'] },
    ],
  },
  {
    number: 7,
    titleId: 'Agama adalah Nasihat',
    titleAr: 'الدِّينُ النَّصِيحَةُ',
    narrator: 'HR. Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي رُقَيَّةَ تَمِيمِ بْنِ أَوْسٍ الدَّارِيِّ رَضِيَ اللَّهُ عَنْهُ أَنَّ النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ، وَلِكِتَابِهِ، وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ، وَعَامَّتِهِمْ.',
    translationId: 'Dari Tamim bin Aus ad-Dari radhiyallahu ‘anhu bahwa Nabi shallallahu ‘alaihi wa sallam bersabda: “Agama itu adalah nasihat.” Kami bertanya: “Untuk siapa?” Beliau bersabda: “Untuk Allah, Kitab-Nya, Rasul-Nya, para pemimpin kaum muslimin, dan kaum muslimin pada umumnya.”',
    keyWords: [
      { match: 'الدِّينُ', pegonRole: 'utawi', pegonMeaningId: 'agomo', irabRoleId: 'Mubtada’ (Marfu’)', ruleHintId: 'Isim ma’rifah di awal jumlah ismiyyah.', choices: ['الدِّينُ', 'الدِّينَ', 'الدِّينِ'] },
      { match: 'النَّصِيحَةُ.', pegonRole: 'iku', pegonMeaningId: 'pitutur', irabRoleId: 'Khabar (Marfu’)', ruleHintId: 'Khabar ma’rifah memberi faedah pembatasan (qashr).', choices: ['النَّصِيحَةُ', 'النَّصِيحَةَ', 'النَّصِيحَةِ'] },
    ],
  },
  {
    number: 8,
    titleId: 'Kehormatan Darah & Harta Muslim',
    titleAr: 'أُمِرْتُ أَنْ أُقَاتِلَ النَّاسَ',
    narrator: 'HR. Bukhari & Muslim',
    level: 2,
    arabicFull: 'عَنِ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: أُمِرْتُ أَنْ أُقَاتِلَ النَّاسَ حَتَّى يَشْهَدُوا أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَيُقِيمُوا الصَّلَاةَ، وَيُؤْتُوا الزَّكَاةَ، فَإِذَا فَعَلُوا ذَٰلِكَ عَصَمُوا مِنِّي دِمَاءَهُمْ وَأَمْوَالَهُمْ إِلَّا بِحَقِّ الْإِسْلَامِ، وَحِسَابُهُمْ عَلَى اللَّهِ تَعَالَى.',
    translationId: 'Dari Ibnu Umar radhiyallahu ‘anhuma bahwa Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Aku diperintahkan untuk memerangi manusia hingga mereka bersaksi tiada ilah selain Allah dan Muhammad utusan Allah, mendirikan shalat, dan menunaikan zakat. Jika mereka melakukan hal itu, darah dan harta mereka terlindungi dariku kecuali dengan hak Islam, dan perhitungan mereka ada pada Allah Ta’ala.”',
    keyWords: [
      { match: 'يَشْهَدُوا', pegonRole: '', pegonMeaningId: 'nyekseni', irabRoleId: 'Af’alul Khamsah Manshub (Hadzfun Nun)', ruleHintId: 'Manshub oleh أَنْ mudhmarah setelah حَتَّى.', choices: ['يَشْهَدُوا', 'يَشْهَدُونَ', 'يَشْهَدُ'] },
      { match: 'دِمَاءَهُمْ', pegonRole: 'ing', pegonMeaningId: 'getih-getihe', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il عَصَمُوا.', choices: ['دِمَاءَهُمْ', 'دِمَاؤُهُمْ', 'دِمَائِهِمْ'] },
    ],
  },
  {
    number: 9,
    titleId: 'Meninggalkan Larangan & Melaksanakan Perintah',
    titleAr: 'مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ',
    narrator: 'HR. Bukhari & Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ عَبْدِ الرَّحْمَنِ بْنِ صَخْرٍ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ، وَمَا أَمَرْتُكُمْ بِهِ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ، فَإِنَّمَا أَهْلَكَ الَّذِينَ مِنْ قَبْلِكُمْ كَثْرَةُ مَسَائِلِهِمْ وَاخْتِلَافُهُمْ عَلَى أَنْبِيَائِهِمْ.',
    translationId: 'Dari Abu Hurairah Abdurrahman bin Shakhr radhiyallahu ‘anhu: Aku mendengar Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Apa saja yang aku larang bagi kalian, maka jauhilah. Dan apa saja yang aku perintahkan kepada kalian, maka lakukanlah semampu kalian. Sesungguhnya yang membinasakan umat sebelum kalian adalah banyaknya pertanyaan mereka dan perselisihan mereka terhadap nabi-nabi mereka.”',
    keyWords: [
      { match: 'كَثْرَةُ', pegonRole: 'opo', pegonMeaningId: 'akehe', irabRoleId: 'Fa’il (Marfu’ Dhammah)', ruleHintId: 'Pelaku yang membinasakan (fi’il أَهْلَكَ); maf’ulnya الَّذِينَ.', choices: ['كَثْرَةُ', 'كَثْرَةَ', 'كَثْرَةِ'] },
      { match: 'مَسَائِلِهِمْ', pegonRole: '', pegonMeaningId: 'pitakone', irabRoleId: 'Mudhaf Ilaih (Majrur Kasrah)', ruleHintId: 'Mamnu’ bersambung dhamir idhafah → kasrah.', choices: ['مَسَائِلِهِمْ', 'مَسَائِلَهُمْ', 'مَسَائِلُهُمْ'] },
    ],
  },
  {
    number: 10,
    titleId: 'Makan yang Halal & Terkabulnya Doa',
    titleAr: 'إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا',
    narrator: 'HR. Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا، وَإِنَّ اللَّهَ أَمَرَ الْمُؤْمِنِينَ بِمَا أَمَرَ بِهِ الْمُرْسَلِينَ، فَقَالَ تَعَالَى: {يَا أَيُّهَا الرُّسُلُ كُلُوا مِنَ الطَّيِّبَاتِ وَاعْمَلُوا صَالِحًا}، وَقَالَ تَعَالَى: {يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ}. ثُمَّ ذَكَرَ الرَّجُلَ يُطِيلُ السَّفَرَ أَشْعَثَ أَغْبَرَ يَمُدُّ يَدَيْهِ إِلَى السَّمَاءِ: يَا رَبِّ يَا رَبِّ، وَمَطْعَمُهُ حَرَامٌ، وَمَشْرَبُهُ حَرَامٌ، وَمَلْبَسُهُ حَرَامٌ، وَغُذِيَ بِالْحَرَامِ، فَأَنَّى يُسْتَجَابُ لَهُ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu: Rasulullah bersabda: “Sesungguhnya Allah Maha Baik dan tidak menerima kecuali yang baik. Sesungguhnya Allah memerintahkan orang beriman dengan apa yang Dia perintahkan kepada para rasul...” Kemudian beliau menyebut seorang lelaki yang menempuh perjalanan jauh, rambutnya kusut dan berdebu, menengadahkan kedua tangannya ke langit: “Ya Rabb, Ya Rabb,” sedangkan makanannya haram, minumannya haram, pakaiannya haram, dan diberi makan dengan yang haram—maka bagaimana mungkin doanya dikabulkan?',
    keyWords: [
      { match: 'طَيِّبٌ', pegonRole: 'iku', pegonMeaningId: 'bagus/suci', irabRoleId: 'Khabar Inna (Marfu’)', ruleHintId: 'Dirafa’kan oleh إِنَّ.', choices: ['طَيِّبٌ', 'طَيِّبًا', 'طَيِّبٍ'] },
      { match: 'الْمُؤْمِنِينَ', pegonRole: 'ing', pegonMeaningId: 'wong mukmin', irabRoleId: 'Maf’ul Bih (Manshub Ya’)', ruleHintId: 'Jamak mudzakkar salim manshub dengan ya’.', choices: ['الْمُؤْمِنِينَ', 'الْمُؤْمِنُونَ', 'الْمُؤْمِنُ'] },
      { match: 'يَدَيْهِ', pegonRole: 'ing', pegonMeaningId: 'tangane loro', irabRoleId: 'Mutsanna Manshub (Ya’)', ruleHintId: 'Nun mutsanna dibuang karena idhafah.', choices: ['يَدَيْهِ', 'يَدَاهُ', 'يَدَيْنِ'] },
    ],
  },
  {
    number: 11,
    titleId: 'Tinggalkan Keraguan Menuju Keyakinan',
    titleAr: 'دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ',
    narrator: 'HR. Tirmidzi & Nasa’i',
    level: 1,
    arabicFull: 'عَنْ أَبِي مُحَمَّدٍ الْحَسَنِ بْنِ عَلِيِّ بْنِ أَبِي طَالِبٍ سِبْطِ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَرَيْحَانَتِهِ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: حَفِظْتُ مِنْ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ.',
    translationId: 'Dari Abu Muhammad al-Hasan bin Ali bin Abi Thalib radhiyallahu ‘anhuma, cucu dan kesayangan Rasulullah, ia berkata: Aku menghafal dari Rasulullah shallallahu ‘alaihi wa sallam: “Tinggalkanlah apa yang meragukanmu menuju apa yang tidak meragukanmu.”',
    keyWords: [
      { match: 'دَعْ', pegonRole: '', pegonMeaningId: 'tinggalen', irabRoleId: 'Fi’il Amr (Mabni Sukun)', ruleHintId: 'Fi’il amr dari وَدَعَ.', choices: ['دَعْ', 'دَعُ', 'دَعَ'] },
      { match: 'الْحَسَنِ', pegonRole: '', pegonMeaningId: 'Hasan', irabRoleId: 'Badal Majrur', ruleHintId: 'Mengikuti أَبِي مُحَمَّدٍ.', choices: ['الْحَسَنِ', 'الْحَسَنُ', 'الْحَسَنَ'] },
    ],
  },
  {
    number: 12,
    titleId: 'Meninggalkan Perkara yang Tak Bermanfaat',
    titleAr: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ',
    narrator: 'HR. Tirmidzi',
    level: 1,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu: Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Di antara tanda kebaikan Islam seseorang adalah ia meninggalkan apa yang tidak bermanfaat baginya.”',
    keyWords: [
      { match: 'تَرْكُهُ', pegonRole: 'utawi', pegonMeaningId: 'ninggale', irabRoleId: 'Mubtada’ Mu’akhkhar (Marfu’)', ruleHintId: 'Khabar muqaddamnya syibhul jumlah مِنْ حُسْنِ.', choices: ['تَرْكُهُ', 'تَرْكَهُ', 'تَرْكِهِ'] },
      { match: 'الْمَرْءِ', pegonRole: '', pegonMeaningId: 'manungso', irabRoleId: 'Mudhaf Ilaih (Majrur)', ruleHintId: 'Dijarkan oleh إِسْلَامِ.', choices: ['الْمَرْءِ', 'الْمَرْءُ', 'الْمَرْءَ'] },
    ],
  },
  {
    number: 13,
    titleId: 'Mencintai Saudara seperti Diri Sendiri',
    titleAr: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ',
    narrator: 'HR. Bukhari & Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي حَمْزَةَ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللَّهُ عَنْهُ خَادِمِ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ.',
    translationId: 'Dari Anas bin Malik radhiyallahu ‘anhu, pelayan Rasulullah, dari Nabi shallallahu ‘alaihi wa sallam: “Tidak sempurna iman salah seorang di antara kalian hingga ia mencintai bagi saudaranya apa yang ia cintai bagi dirinya sendiri.”',
    keyWords: [
      { match: 'يُحِبَّ', pegonRole: '', pegonMeaningId: 'seneng', irabRoleId: 'Fi’il Mudhari’ Manshub', ruleHintId: 'Manshub oleh أَنْ mudhmarah setelah حَتَّى.', choices: ['يُحِبَّ', 'يُحِبُّ', 'يُحِبْ'] },
      { match: 'لِأَخِيهِ', pegonRole: '', pegonMeaningId: 'marang sedulure', irabRoleId: 'Asma’ul Khamsah Majrur (Ya’)', ruleHintId: 'Dijarkan Lam dengan tanda Ya’.', choices: ['لِأَخِيهِ', 'لِأَخُوهُ', 'لِأَخَاهُ'] },
    ],
  },
  {
    number: 14,
    titleId: 'Keharaman Darah Seorang Muslim',
    titleAr: 'لَا يَحِلُّ دَمُ امْرِئٍ مُسْلِمٍ',
    narrator: 'HR. Bukhari & Muslim',
    level: 2,
    arabicFull: 'عَنِ ابْنِ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: لَا يَحِلُّ دَمُ امْرِئٍ مُسْلِمٍ يَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَنِّي رَسُولُ اللَّهِ إِلَّا بِإِحْدَى ثَلَاثٍ: الثَّيِّبُ الزَّانِي، وَالنَّفْسُ بِالنَّفْسِ، وَالتَّارِكُ لِدِينِهِ الْمُفَارِقُ لِلْجَمَاعَةِ.',
    translationId: 'Dari Ibnu Mas’ud radhiyallahu ‘anhu: Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Tidak halal darah seorang muslim yang bersaksi tiada ilah selain Allah dan aku utusan Allah kecuali karena satu dari tiga perkara: orang yang sudah menikah yang berzina, jiwa dibalas dengan jiwa (qishash), dan orang yang meninggalkan agamanya lagi memisahkan diri dari jamaah.”',
    keyWords: [
      { match: 'دَمُ', pegonRole: 'opo', pegonMeaningId: 'getih', irabRoleId: 'Fa’il (Marfu’ Dhammah)', ruleHintId: 'Pelaku fi’il يَحِلُّ; mudhaf tanpa tanwin.', choices: ['دَمُ', 'دَمَ', 'دَمِ'] },
      { match: 'مُسْلِمٍ', pegonRole: '', pegonMeaningId: 'kang islam', irabRoleId: 'Na’at Majrur', ruleHintId: 'Menyifati امْرِئٍ.', choices: ['مُسْلِمٍ', 'مُسْلِمٌ', 'مُسْلِمًا'] },
    ],
  },
  {
    number: 15,
    titleId: 'Berkata Baik, Memuliakan Tetangga & Tamu',
    titleAr: 'فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    narrator: 'HR. Bukhari & Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu: Rasulullah bersabda: “Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam. Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tetangganya. Dan barang siapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tamunya.”',
    keyWords: [
      { match: 'فَلْيَقُلْ', pegonRole: '', pegonMeaningId: 'mongko becik ngucapo', irabRoleId: 'Fi’il Mudhari’ Majzum (Lam Amr)', ruleHintId: 'Dijazmkan Lam al-Amr dengan sukun.', choices: ['فَلْيَقُلْ', 'فَلْيَقُولُ', 'فَلْيَقُولَ'] },
      { match: 'خَيْرًا', pegonRole: 'ing', pegonMeaningId: 'kabecikan', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari يَقُلْ.', choices: ['خَيْرًا', 'خَيْرٌ', 'خَيْرٍ'] },
    ],
  },
  {
    number: 16,
    titleId: 'Jangan Marah!',
    titleAr: 'لَا تَغْضَبْ',
    narrator: 'HR. Bukhari',
    level: 1,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ أَنَّ رَجُلًا قَالَ لِلنَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: أَوْصِنِي. قَالَ: لَا تَغْضَبْ، فَرَدَّدَ مِرَارًا، قَالَ: لَا تَغْضَبْ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu bahwa seorang laki-laki berkata kepada Nabi shallallahu ‘alaihi wa sallam: “Berilah aku wasiat.” Beliau bersabda: “Jangan marah!” Lelaki itu mengulangi permintaannya beberapa kali, beliau tetap bersabda: “Jangan marah!”',
    keyWords: [
      { match: 'تَغْضَبْ،', pegonRole: '', pegonMeaningId: 'muring-muring', irabRoleId: 'Fi’il Mudhari’ Majzum (Laa Nahiyah)', ruleHintId: 'Dijazmkan oleh لَا ناهية dengan tanda sukun.', choices: ['تَغْضَبْ', 'تَغْضَبُ', 'تَغْضَبَ'] },
      { match: 'رَجُلًا', pegonRole: '', pegonMeaningId: 'wong lanang', irabRoleId: 'Isim Anna (Manshub)', ruleHintId: 'Dinashabkan oleh أَنَّ.', choices: ['رَجُلًا', 'رَجُلٌ', 'رَجُلٍ'] },
    ],
  },
  {
    number: 17,
    titleId: 'Kewajiban Berbuat Ihsan dalam Segala Hal',
    titleAr: 'إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ',
    narrator: 'HR. Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي يَعْلَى شَدَّادِ بْنِ أَوْسٍ رَضِيَ اللَّهُ عَنْهُ عَنْ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ، فَإِذَا قَتَلْتُمْ فَأَحْسِنُوا الْقِتْلَةَ، وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذِّبْحَةَ، وَلْيُحِدَّ أَحَدُكُمْ شَفْرَتَهُ، وَلْيُرِحْ ذَبِيحَتَهُ.',
    translationId: 'Dari Syaddad bin Aus radhiyallahu ‘anhu dari Rasulullah: “Sesungguhnya Allah mewajibkan berbuat ihsan atas segala sesuatu. Jika kalian membunuh maka baguskanlah caranya, dan jika kalian menyembelih maka baguskanlah sembelihannya; hendaklah salah seorang menajamkan pisaunya dan menenangkan hewan sembelihannya.”',
    keyWords: [
      { match: 'الْإِحْسَانَ', pegonRole: 'ing', pegonMeaningId: 'kabecikan', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il كَتَبَ.', choices: ['الْإِحْسَانَ', 'الْإِحْسَانُ', 'الْإِحْسَانِ'] },
      { match: 'وَلْيُرِحْ', pegonRole: '', pegonMeaningId: 'gawe nyaman', irabRoleId: 'Fi’il Mudhari’ Majzum (Lam Amr)', ruleHintId: 'Dijazmkan dengan sukun (asal يُرِيحُ).', choices: ['وَلْيُرِحْ', 'وَلْيُرِيحُ', 'وَلْيُرِحُ'] },
    ],
  },
  {
    number: 18,
    titleId: 'Takwa, Menghapus Keburukan & Akhlak Mulia',
    titleAr: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ',
    narrator: 'HR. Tirmidzi',
    level: 1,
    arabicFull: 'عَنْ أَبِي ذَرٍّ جُنْدَبِ بْنِ جُنَادَةَ، وَأَبِي عَبْدِ الرَّحْمَنِ مُعَاذِ بْنِ جَبَلٍ رَضِيَ اللَّهُ عَنْهُمَا عَنْ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ.',
    translationId: 'Dari Abu Dzarr dan Mu’adz bin Jabal radhiyallahu ‘anhuma: Rasulullah bersabda: “Bertakwalah kepada Allah di mana pun engkau berada, iringilah keburukan dengan kebaikan niscaya ia menghapusnya, dan pergaulilah manusia dengan akhlak yang baik.”',
    keyWords: [
      { match: 'اتَّقِ', pegonRole: '', pegonMeaningId: 'wediyo', irabRoleId: 'Fi’il Amr (Hadzfu Harfil ‘Illah)', ruleHintId: 'Fi’il amr dari اِتَّقَى: ya di akhir dibuang.', choices: ['اتَّقِ', 'اتَّقِي', 'اتَّقَ'] },
      { match: 'تَمْحُهَا،', pegonRole: '', pegonMeaningId: 'ngilangi', irabRoleId: 'Jawab Thalab (Majzum Hadzful Waw)', ruleHintId: 'Jawab amr majzum; waw akhir dari تَمْحُو dibuang.', choices: ['تَمْحُهَا', 'تَمْحُوهَا', 'تَمْحِهَا'] },
    ],
  },
  {
    number: 19,
    titleId: 'Jagalah Allah, Niscaya Allah Menjagamu',
    titleAr: 'احْفَظِ اللَّهَ يَحْفَظْكَ',
    narrator: 'HR. Tirmidzi',
    level: 2,
    arabicFull: 'عَنْ أَبِي الْعَبَّاسِ عَبْدِ اللَّهِ بْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: كُنْتُ خَلْفَ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَوْمًا، فَقَالَ: يَا غُلَامُ، إِنِّي أُعَلِّمُكَ كَلِمَاتٍ: احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ، إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ، وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ، وَاعْلَمْ أَنَّ الْأُمَّةَ لَوِ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ، وَإِنِ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ بِشَيْءٍ لَمْ يَضُرُّوكَ إِلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْكَ، رُفِعَتِ الْأَقْلَامُ وَجَفَّتِ الصُّحُفُ.',
    translationId: 'Dari Abdullah bin Abbas radhiyallahu ‘anhuma: Suatu hari aku dibonceng Nabi, lalu beliau bersabda: “Wahai nak, sungguh aku ajarkan kepadamu beberapa kalimat: jagalah Allah niscaya Allah menjagamu, jagalah Allah niscaya engkau mendapati-Nya di hadapanmu. Bila engkau meminta maka mintalah kepada Allah, bila memohon pertolongan maka mohonlah kepada Allah. Ketahuilah, andai seluruh umat bersatu untuk memberimu manfaat... pena telah diangkat dan lembaran telah kering.”',
    keyWords: [
      { match: 'غُلَامُ،', pegonRole: '', pegonMeaningId: 'bocah', irabRoleId: 'Munada Nakirah Maqshudah', ruleHintId: 'Mabni di atas dhammah tanpa tanwin.', choices: ['غُلَامُ', 'غُلَامٌ', 'غُلَامًا'] },
      { match: 'كَلِمَاتٍ:', pegonRole: 'ing', pegonMeaningId: 'kalimat-kalimat', irabRoleId: 'Maf’ul Bih 2 (Kasrah Niyabah)', ruleHintId: 'Jamak mu’annats salim manshub dengan kasrah.', choices: ['كَلِمَاتٍ', 'كَلِمَاتًا', 'كَلِمَاتٌ'] },
      { match: 'يَحْفَظْكَ،', pegonRole: '', pegonMeaningId: 'njogo siro', irabRoleId: 'Jawab Thalab (Majzum Sukun)', ruleHintId: 'Majzum karena jatuh sebagai jawab fi’il amr احْفَظِ.', choices: ['يَحْفَظْكَ', 'يَحْفَظُكَ', 'يَحْفَظَكَ'] },
    ],
  },
  {
    number: 20,
    titleId: 'Jika Tak Punya Malu, Berbuatlah Sesukamu',
    titleAr: 'إِذَا لَمْ تَسْتَحِ فَاصْنَعْ مَا شِئْتَ',
    narrator: 'HR. Bukhari',
    level: 1,
    arabicFull: 'عَنْ أَبِي مَسْعُودٍ عُقْبَةَ بْنِ عَمْرٍو الْأَنْصَارِيِّ الْبَدْرِيِّ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: إِنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلَامِ النُّبُوَّةِ الْأُولَى: إِذَا لَمْ تَسْتَحِ فَاصْنَعْ مَا شِئْتَ.',
    translationId: 'Dari Abu Mas’ud Uqbah bin Amr al-Anshari radhiyallahu ‘anhu: Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Sesungguhnya di antara perkataan kenabian terdahulu yang sampai kepada manusia adalah: jika engkau tidak malu, maka berbuatlah sesukamu.”',
    keyWords: [
      { match: 'تَسْتَحِ', pegonRole: '', pegonMeaningId: 'isin', irabRoleId: 'Fi’il Mudhari’ Majzum (Hadzful Ya’)', ruleHintId: 'Dijazmkan لَمْ; ya akhir dari تَسْتَحِي dibuang.', choices: ['تَسْتَحِ', 'تَسْتَحِي', 'تَسْتَحْ'] },
      { match: 'النَّاسُ', pegonRole: 'sopo', pegonMeaningId: 'menungso', irabRoleId: 'Fa’il (Marfu’)', ruleHintId: 'Pelaku fi’il أَدْرَكَ.', choices: ['النَّاسُ', 'النَّاسَ', 'النَّاسِ'] },
    ],
  },
  {
    number: 21,
    titleId: 'Katakan Aku Beriman, Lalu Istiqamah',
    titleAr: 'قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ',
    narrator: 'HR. Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي عَمْرٍو وَقِيلَ أَبِي عَمْرَةَ سُفْيَانَ بْنِ عَبْدِ اللَّهِ رَضِيَ اللَّهُ عَنْهُ قَالَ: قُلْتُ يَا رَسُولَ اللَّهِ، قُلْ لِي فِي الْإِسْلَامِ قَوْلًا لَا أَسْأَلُ عَنْهُ أَحَدًا غَيْرَكَ. قَالَ: قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ.',
    translationId: 'Dari Sufyan bin Abdullah radhiyallahu ‘anhu: Aku berkata: “Wahai Rasulullah, katakan kepadaku satu perkataan dalam Islam yang tak perlu aku tanyakan lagi kepada selainmu.” Beliau bersabda: “Katakanlah: Aku beriman kepada Allah, kemudian istiqamahlah!”',
    keyWords: [
      { match: 'رَسُولَ', pegonRole: '', pegonMeaningId: 'utusan', irabRoleId: 'Munada Mudhaf (Manshub)', ruleHintId: 'Munada mudhaf wajib manshub dengan fathah.', choices: ['رَسُولَ', 'رَسُولُ', 'رَسُولِ'] },
      { match: 'اسْتَقِمْ.', pegonRole: '', pegonMeaningId: 'jejeg', irabRoleId: 'Fi’il Amr (Mabni Sukun)', ruleHintId: 'Ya tengah dibuang karena iltiqa’ as-sakinayn.', choices: ['اسْتَقِمْ', 'اسْتَقِيمُ', 'اسْتَقَمْ'] },
    ],
  },
  {
    number: 22,
    titleId: 'Jalan Mudah Menuju Surga',
    titleAr: 'أَرَأَيْتَ إِذَا صَلَّيْتُ الْمَكْتُوبَاتِ',
    narrator: 'HR. Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي عَبْدِ اللَّهِ جَابِرِ بْنِ عَبْدِ اللَّهِ الْأَنْصَارِيِّ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَجُلًا سَأَلَ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فَقَالَ: أَرَأَيْتَ إِذَا صَلَّيْتُ الْمَكْتُوبَاتِ، وَصُمْتُ رَمَضَانَ، وَأَحْلَلْتُ الْحَلَالَ، وَحَرَّمْتُ الْحَرَامَ، وَلَمْ أَزِدْ عَلَى ذَٰلِكَ شَيْئًا، أَأَدْخُلُ الْجَنَّةَ؟ قَالَ: نَعَمْ.',
    translationId: 'Dari Jabir bin Abdullah radhiyallahu ‘anhuma: Seorang lelaki bertanya kepada Rasulullah: “Bagaimana pendapatmu jika aku mengerjakan shalat-shalat wajib, berpuasa Ramadhan, menghalalkan yang halal, mengharamkan yang haram, dan tidak menambah sedikit pun dari itu; apakah aku masuk surga?” Beliau menjawab: “Ya.”',
    keyWords: [
      { match: 'الْمَكْتُوبَاتِ،', pegonRole: 'ing', pegonMeaningId: 'sholat wajib', irabRoleId: 'Maf’ul Bih (Kasrah Niyabah)', ruleHintId: 'Jamak mu’annats salim manshub dengan kasrah.', choices: ['الْمَكْتُوبَاتِ', 'الْمَكْتُوبَاتَ', 'الْمَكْتُوبَاتُ'] },
      { match: 'أَزِدْ', pegonRole: '', pegonMeaningId: 'nambahi', irabRoleId: 'Fi’il Mudhari’ Majzum', ruleHintId: 'Dijazmkan لَمْ (ya tengah dibuang).', choices: ['أَزِدْ', 'أَزِيدُ', 'أَزِدُ'] },
    ],
  },
  {
    number: 23,
    titleId: 'Kesucian adalah Separuh Iman',
    titleAr: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
    narrator: 'HR. Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي مَالِكٍ الْحَارِثِ بْنِ عَاصِمٍ الْأَشْعَرِيِّ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: الطُّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلَآنِ مَا بَيْنَ السَّمَاوَاتِ وَالْأَرْضِ، وَالصَّلَاةُ نُورٌ، وَالصَّدَقَةُ بُرْهَانٌ، وَالصَّبْرُ ضِيَاءٌ، وَالْقُرْآنُ حُجَّةٌ لَكَ أَوْ عَلَيْكَ، كُلُّ النَّاسِ يَغْدُو فَبَائِعٌ نَفْسَهُ فَمُعْتِقُهَا أَوْ مُوبِقُهَا.',
    translationId: 'Dari al-Harits bin Ashim al-Asy’ari radhiyallahu ‘anhu: Rasulullah bersabda: “Kesucian adalah separuh iman, alhamdulillah memenuhi timbangan, subhanallah walhamdulillah memenuhi antara langit dan bumi, shalat adalah cahaya, sedekah adalah bukti, sabar adalah sinar, Al-Qur’an adalah hujjah bagimu atau atasmu. Setiap manusia berangkat pagi, ada yang menjual dirinya lalu memerdekakannya atau membinasakannya.”',
    keyWords: [
      { match: 'الطُّهُورُ', pegonRole: 'utawi', pegonMeaningId: 'sesuci', irabRoleId: 'Mubtada’ (Marfu’)', ruleHintId: 'Subjek jumlah ismiyyah.', choices: ['الطُّهُورُ', 'الطُّهُورَ', 'الطُّهُورِ'] },
      { match: 'تَمْلَآنِ', pegonRole: '', pegonMeaningId: 'ngebaki', irabRoleId: 'Af’alul Khamsah Marfu’ (Tsubutun Nun)', ruleHintId: 'Rafa’ dengan tetapnya nun.', choices: ['تَمْلَآنِ', 'تَمْلَآ', 'تَمْلَأُ'] },
    ],
  },
  {
    number: 24,
    titleId: 'Haramnya Kezaliman (Hadits Qudsi)',
    titleAr: 'يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ',
    narrator: 'HR. Muslim',
    level: 3,
    arabicFull: 'عَنْ أَبِي ذَرٍّ الْغِفَارِيِّ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فِيمَا يَرْوِيهِ عَنْ رَبِّهِ عَزَّ وَجَلَّ أَنَّهُ قَالَ: يَا عِبَادِي، إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا فَلَا تَظَالَمُوا. يَا عِبَادِي، كُلُّكُمْ ضَالٌّ إِلَّا مَنْ هَدَيْتُهُ فَاسْتَهْدُونِي أَهْدِكُمْ. يَا عِبَادِي، كُلُّكُمْ جَائِعٌ إِلَّا مَنْ أَطْعَمْتُهُ فَاسْتَطْعِمُونِي أُطْعِمْكُمْ. يَا عِبَادِي، كُلُّكُمْ عَارٍ إِلَّا مَنْ كَسَوْتُهُ فَاسْتَكْسُونِي أَكْسُكُمْ. يَا عِبَادِي، إِنَّكُمْ تُخْطِئُونَ بِاللَّيْلِ وَالنَّهَارِ وَأَنَا أَغْفِرُ الذُّنُوبَ جَمِيعًا فَاسْتَغْفِرُونِي أَغْفِرْ لَكُمْ. يَا عِبَادِي، إِنَّكُمْ لَنْ تَبْلُغُوا ضَرِّي فَتَضُرُّونِي وَلَنْ تَبْلُغُوا نَفْعِي فَتَنْفَعُونِي. يَا عِبَادِي، لَوْ أَنَّ أَوَّلَكُمْ وَآخِرَكُمْ وَإِنْسَكُمْ وَجِنَّكُمْ كَانُوا عَلَى أَتْقَى قَلْبِ رَجُلٍ وَاحِدٍ مِنْكُمْ مَا زَادَ ذَٰلِكَ فِي مُلْكِي شَيْئًا... يَا عِبَادِي، إِنَّمَا هِيَ أَعْمَالُكُمْ أُحْصِيهَا لَكُمْ ثُمَّ أُوَفِّيكُمْ إِيَّاهَا، فَمَنْ وَجَدَ خَيْرًا فَلْيَحْمَدِ اللَّهَ، وَمَنْ وَجَدَ غَيْرَ ذَٰلِكَ فَلَا يَلُومَنَّ إِلَّا نَفْسَهُ.',
    translationId: 'Dari Abu Dzarr al-Ghifari radhiyallahu ‘anhu dari Nabi dalam riwayat dari Rabb-nya (Hadits Qudsi): “Wahai hamba-hamba-Ku, sesungguhnya Aku mengharamkan kezaliman atas diri-Ku dan Aku menjadikannya haram di antara kalian, maka janganlah saling menzalimi. Kalian semua tersesat kecuali yang Aku beri hidayah... Kalian semua berbuat salah siang dan malam, sedangkan Aku mengampuni seluruh dosa, maka mohonlah ampun kepada-Ku niscaya Aku mengampuni kalian... Barang siapa mendapati kebaikan hendaklah memuji Allah, dan barang siapa mendapati selain itu maka janganlah mencela kecuali dirinya sendiri.”',
    keyWords: [
      { match: 'الظُّلْمَ', pegonRole: 'ing', pegonMeaningId: 'penganiayaan', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il حَرَّمْتُ.', choices: ['الظُّلْمَ', 'الظُّلْمُ', 'الظُّلْمِ'] },
      { match: 'أَهْدِكُمْ.', pegonRole: '', pegonMeaningId: 'paring pituduh', irabRoleId: 'Jawab Thalab (Majzum Hadzful Ya’)', ruleHintId: 'Ya akhir dari أَهْدِي dibuang karena majzum.', choices: ['أَهْدِكُمْ', 'أَهْدِيكُمْ', 'أَهْدُكُمْ'] },
      { match: 'تَبْلُغُوا', pegonRole: '', pegonMeaningId: 'tekan', irabRoleId: 'Af’alul Khamsah Manshub', ruleHintId: 'Manshub oleh لَنْ (buang nun).', choices: ['تَبْلُغُوا', 'تَبْلُغُونَ', 'تَبْلُغُ'] },
    ],
  },
  {
    number: 25,
    titleId: 'Bersedekah Tidak Harus dengan Harta',
    titleAr: 'ذَهَبَ أَهْلُ الدُّثُورِ بِالْأُجُورِ',
    narrator: 'HR. Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي ذَرٍّ رَضِيَ اللَّهُ عَنْهُ أَيْضًا أَنَّ نَاسًا مِنْ أَصْحَابِ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالُوا لِلنَّبِيِّ: يَا رَسُولَ اللَّهِ، ذَهَبَ أَهْلُ الدُّثُورِ بِالْأُجُورِ، يُصَلُّونَ كَمَا نُصَلِّي، وَيَصُومُونَ كَمَا نَصُومُ، وَيَتَصَدَّقُونَ بِفُضُولِ أَمْوَالِهِمْ. قَالَ: أَوَلَيْسَ قَدْ جَعَلَ اللَّهُ لَكُمْ مَا تَصَّدَّقُونَ؟ إِنَّ بِكُلِّ تَسْبِيحَةٍ صَدَقَةً، وَكُلِّ تَكْبِيرَةٍ صَدَقَةً، وَكُلِّ تَحْمِيدَةٍ صَدَقَةً، وَكُلِّ تَهْلِيلَةٍ صَدَقَةً، وَأَمْرٌ بِالْمَعْرُوفِ صَدَقَةٌ، وَنَهْيٌ عَنِ الْمُنْكَرِ صَدَقَةٌ، وَفِي بُضْعِ أَحَدِكُمْ صَدَقَةٌ. قَالُوا: يَا رَسُولَ اللَّهِ، أَيَأْتِي أَحَدُنَا شَهْوَتَهُ وَيَكُونُ لَهُ فِيهَا أَجْرٌ؟ قَالَ: أَرَأَيْتُمْ لَوْ وَضَعَهَا فِي حَرَامٍ أَكَانَ عَلَيْهِ وِزْرٌ؟ فَكَذَٰلِكَ إِذَا وَضَعَهَا فِي الْحَلَالِ كَانَ لَهُ أَجْرٌ.',
    translationId: 'Dari Abu Dzarr radhiyallahu ‘anhu: Beberapa sahabat berkata: “Wahai Rasulullah, orang-orang kaya telah memborong pahala; mereka shalat seperti kami, puasa seperti kami, dan bersedekah dengan kelebihan harta mereka.” Beliau bersabda: “Bukankah Allah telah menjadikan bagi kalian apa yang dapat kalian sedekahkan? Setiap tasbih adalah sedekah, setiap takbir sedekah, setiap tahmid sedekah, setiap tahlil sedekah, amar ma’ruf sedekah, nahi mungkar sedekah...”',
    keyWords: [
      { match: 'أَهْلُ', pegonRole: 'sopo', pegonMeaningId: 'wong kang nduweni', irabRoleId: 'Fa’il (Marfu’ Mudhaf)', ruleHintId: 'Pelaku fi’il ذَهَبَ.', choices: ['أَهْلُ', 'أَهْلَ', 'أَهْلِ'] },
      { match: 'صَدَقَةً،', pegonRole: '', pegonMeaningId: 'shodaqoh', irabRoleId: 'Isim Inna Mu’akhkhar (Manshub)', ruleHintId: 'Khabar muqaddamnya بِكُلِّ تَسْبِيحَةٍ.', choices: ['صَدَقَةً', 'صَدَقَةٌ', 'صَدَقَةٍ'] },
    ],
  },
  {
    number: 26,
    titleId: 'Sedekah Setiap Persendian Tubuh',
    titleAr: 'كُلُّ سُلَامَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ',
    narrator: 'HR. Bukhari & Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: كُلُّ سُلَامَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ، كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ، تَعْدِلُ بَيْنَ اثْنَيْنِ صَدَقَةٌ، وَتُعِينُ الرَّجُلَ فِي دَابَّتِهِ فَتَحْمِلُهُ عَلَيْهَا أَوْ تَرْفَعُ لَهُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَبِكُلِّ خَطْوَةٍ تَمْشِيهَا إِلَى الصَّلَاةِ صَدَقَةٌ، وَتُمِيطُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu: Rasulullah bersabda: “Setiap ruas tulang manusia wajib bersedekah setiap hari matahari terbit. Engkau mendamaikan dua orang adalah sedekah, membantu seseorang naik ke tunggangannya atau mengangkatkan barangnya adalah sedekah, perkataan yang baik adalah sedekah, setiap langkah menuju shalat adalah sedekah, dan menyingkirkan gangguan dari jalan adalah sedekah.”',
    keyWords: [
      { match: 'اثْنَيْنِ', pegonRole: '', pegonMeaningId: 'wong loro', irabRoleId: 'Mudhaf Ilaih (Majrur Ya’)', ruleHintId: 'Mulhaq mutsanna majrur dengan ya’.', choices: ['اثْنَيْنِ', 'اثْنَانِ', 'اثْنَتَانِ'] },
      { match: 'الطَّيِّبَةُ', pegonRole: '', pegonMeaningId: 'kang bagus', irabRoleId: 'Na’at (Marfu’)', ruleHintId: 'Mengikuti الْكَلِمَةُ.', choices: ['الطَّيِّبَةُ', 'الطَّيِّبَةَ', 'الطَّيِّبَةِ'] },
    ],
  },
  {
    number: 27,
    titleId: 'Kebaikan adalah Akhlak Mulia',
    titleAr: 'الْبِرُّ حُسْنُ الْخُلُقِ',
    narrator: 'HR. Muslim',
    level: 1,
    arabicFull: 'عَنِ النَّوَّاسِ بْنِ سَمْعَانَ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: الْبِرُّ حُسْنُ الْخُلُقِ، وَالْإِثْمُ مَا حَاكَ فِي نَفْسِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ. وَعَنْ وَابِصَةَ بْنِ مَعْبَدٍ قَالَ: أَتَيْتُ رَسُولَ اللَّهِ فَقَالَ: جِئْتَ تَسْأَلُ عَنِ الْبِرِّ؟ قُلْتُ: نَعَمْ. قَالَ: اسْتَفْتِ قَلْبَكَ، الْبِرُّ مَا اطْمَأَنَّتْ إِلَيْهِ النَّفْسُ وَاطْمَأَنَّ إِلَيْهِ الْقَلْبُ، وَالْإِثْمُ مَا حَاكَ فِي النَّفْسِ وَتَرَدَّدَ فِي الصَّدْرِ وَإِنْ أَفْتَاكَ النَّاسُ وَأَفْتَوْكَ.',
    translationId: 'Dari an-Nawwas bin Sam’an radhiyallahu ‘anhu: “Kebaikan adalah akhlak yang mulia, dan dosa adalah apa yang mengganjal di hatimu serta engkau tidak suka manusia mengetahuinya.” Dan dari Wabishah: “Mintalah fatwa pada hatimu; kebaikan adalah yang menenangkan jiwa dan hati, sedangkan dosa adalah yang meresahkan jiwa walau manusia memberimu fatwa.”',
    keyWords: [
      { match: 'الْبِرُّ', pegonRole: 'utawi', pegonMeaningId: 'kabecikan', irabRoleId: 'Mubtada’ (Marfu’)', ruleHintId: 'Subjek jumlah ismiyyah.', choices: ['الْبِرُّ', 'الْبِرَّ', 'الْبِرِّ'] },
      { match: 'اسْتَفْتِ', pegonRole: '', pegonMeaningId: 'njaluo fatwa', irabRoleId: 'Fi’il Amr (Hadzful Ya’)', ruleHintId: 'Fi’il amr dari اِسْتَفْتَى: ya akhir dibuang.', choices: ['اسْتَفْتِ', 'اسْتَفْتِي', 'اسْتَفْتَ'] },
    ],
  },
  {
    number: 28,
    titleId: 'Berpegang pada Sunnah & Khulafa’ ar-Rasyidin',
    titleAr: 'عَلَيْكُمْ بِسُنَّتِي',
    narrator: 'HR. Abu Dawud & Tirmidzi',
    level: 2,
    arabicFull: 'عَنْ أَبِي نَجِيحٍ الْعِرْبَاضِ بْنِ سَارِيَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: وَعَظَنَا رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مَوْعِظَةً وَجِلَتْ مِنْهَا الْقُلُوبُ، وَذَرَفَتْ مِنْهَا الْعُيُونُ، فَقُلْنَا: يَا رَسُولَ اللَّهِ، كَأَنَّهَا مَوْعِظَةُ مُوَدِّعٍ فَأَوْصِنَا. قَالَ: أُوصِيكُمْ بِتَقْوَى اللَّهِ عَزَّ وَجَلَّ، وَالسَّمْعِ وَالطَّاعَةِ وَإِنْ تَأَمَّرَ عَلَيْكُمْ عَبْدٌ، فَإِنَّهُ مَنْ يَعِشْ مِنْكُمْ فَسَيَرَى اخْتِلَافًا كَثِيرًا، فَعَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الرَّاشِدِينَ الْمَهْدِيِّينَ، عَضُّوا عَلَيْهَا بِالنَّوَاجِذِ، وَإِيَّاكُمْ وَمُحْدَثَاتِ الْأُمُورِ، فَإِنَّ كُلَّ بِدْعَةٍ ضَلَالَةٌ.',
    translationId: 'Dari al-Irbadh bin Sariyah radhiyallahu ‘anhu: Rasulullah menasihati kami dengan nasihat yang menggetarkan hati dan meneteskan air mata... Beliau bersabda: “Aku wasiatkan kalian agar bertakwa kepada Allah, mendengar dan taat walau dipimpin seorang budak. Sungguh siapa yang hidup sepeninggalku akan melihat banyak perselisihan; maka berpeganglah pada sunnahku dan sunnah Khulafa’ ar-Rasyidin yang mendapat petunjuk, gigitlah dengan gigi geraham.”',
    keyWords: [
      { match: 'مَوْعِظَةً', pegonRole: 'klawan', pegonMeaningId: 'pitutur', irabRoleId: 'Maf’ul Mutlaq (Manshub)', ruleHintId: 'Mashdar dari akar yang sama dengan وَعَظَنَا.', choices: ['مَوْعِظَةً', 'مَوْعِظَةٌ', 'مَوْعِظَةٍ'] },
      { match: 'يَعِشْ', pegonRole: '', pegonMeaningId: 'urip', irabRoleId: 'Fi’il Syarat Majzum', ruleHintId: 'Majzum oleh مَنْ syarthiyyah (ya tengah dibuang).', choices: ['يَعِشْ', 'يَعِيشُ', 'يَعِشُ'] },
      { match: 'الْخُلَفَاءِ', pegonRole: '', pegonMeaningId: 'para khalifah', irabRoleId: 'Mudhaf Ilaih (Majrur Kasrah)', ruleHintId: 'Mamnu’ bersambung ال → kembali majrur kasrah.', choices: ['الْخُلَفَاءِ', 'الْخُلَفَاءَ', 'الْخُلَفَاءُ'] },
    ],
  },
  {
    number: 29,
    titleId: 'Pintu-Pintu Kebaikan & Menjaga Lisan',
    titleAr: 'أَبْوَابُ الْخَيْرِ',
    narrator: 'HR. Tirmidzi',
    level: 3,
    arabicFull: 'عَنْ مُعَاذِ بْنِ جَبَلٍ رَضِيَ اللَّهُ عَنْهُ قَالَ: قُلْتُ يَا رَسُولَ اللَّهِ، أَخْبِرْنِي بِعَمَلٍ يُدْخِلُنِي الْجَنَّةَ وَيُبَاعِدُنِي عَنِ النَّارِ. قَالَ: لَقَدْ سَأَلْتَ عَنْ عَظِيمٍ، وَإِنَّهُ لَيَسِيرٌ عَلَى مَنْ يَسَّرَهُ اللَّهُ تَعَالَى عَلَيْهِ: تَعْبُدُ اللَّهَ لَا تُشْرِكُ بِهِ شَيْئًا، وَتُقِيمُ الصَّلَاةَ، وَتُؤْتِي الزَّكَاةَ، وَتَصُومُ رَمَضَانَ، وَتَحُجُّ الْبَيْتَ. ثُمَّ قَالَ: أَلَا أَدُلُّكَ عَلَى أَبْوَابِ الْخَيْرِ؟ الصَّوْمُ جُنَّةٌ، وَالصَّدَقَةُ تُطْفِئُ الْخَطِيئَةَ كَمَا يُطْفِئُ الْمَاءُ النَّارَ، وَصَلَاةُ الرَّجُلِ فِي جَوْفِ اللَّيْلِ... ثُمَّ قَالَ: أَلَا أُخْبِرُكَ بِمَلَاكِ ذَٰلِكَ كُلِّهِ؟ قُلْتُ: بَلَى يَا رَسُولَ اللَّهِ، فَأَخَذَ بِلِسَانِهِ وَقَالَ: كُفَّ عَلَيْكَ هَٰذَا. قُلْتُ: يَا نَبِيَّ اللَّهِ وَإِنَّا لَمُؤَاخَذُونَ بِمَا نَتَكَلَّمُ بِهِ؟ فَقَالَ: ثَكِلَتْكَ أُمُّكَ يَا مُعَاذُ، وَهَلْ يَكُبُّ النَّاسَ فِي النَّارِ عَلَى وُجُوهِهِمْ إِلَّا حَصَائِدُ أَلْسِنَتِهِمْ.',
    translationId: 'Dari Mu’adz bin Jabal radhiyallahu ‘anhu: Aku meminta Rasulullah memberitahu amalan yang memasukkanku ke surga dan menjauhkanku dari neraka. Beliau menyebut tauhid, shalat, zakat, puasa, haji, lalu pintu-pintu kebaikan (puasa sebagai perisai, sedekah memadamkan dosa, shalat malam). Terakhir beliau memegang lisannya dan bersabda: “Tahanlah ini!” Bukankah tidak ada yang menyungkurkan manusia ke neraka kecuali hasil panen lisan mereka?',
    keyWords: [
      { match: 'جُنَّةٌ،', pegonRole: 'iku', pegonMeaningId: 'tameng', irabRoleId: 'Khabar (Marfu’)', ruleHintId: 'Khabar dari الصَّوْمُ.', choices: ['جُنَّةٌ', 'جُنَّةً', 'جُنَّةٍ'] },
      { match: 'حَصَائِدُ', pegonRole: 'opo', pegonMeaningId: 'panenane', irabRoleId: 'Fa’il (Marfu’ Dhammah tanpa tanwin)', ruleHintId: 'Istitsna mufarragh: pelaku fi’il يَكُبُّ.', choices: ['حَصَائِدُ', 'حَصَائِدَ', 'حَصَائِدٌ'] },
    ],
  },
  {
    number: 30,
    titleId: 'Batas-Batas Hukum Allah (Hudud)',
    titleAr: 'إِنَّ اللَّهَ فَرَضَ فَرَائِضَ فَلَا تُضَيِّعُوهَا',
    narrator: 'HR. Daraquthni',
    level: 2,
    arabicFull: 'عَنْ أَبِي ثَعْلَبَةَ الْخُشَنِيِّ جُرْثُومِ بْنِ نَاشِرٍ رَضِيَ اللَّهُ عَنْهُ عَنْ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: إِنَّ اللَّهَ تَعَالَى فَرَضَ فَرَائِضَ فَلَا تُضَيِّعُوهَا، وَحَدَّ حُدُودًا فَلَا تَعْتَدُوهَا، وَحَرَّمَ أَشْيَاءَ فَلَا تَنْتَهِكُوهَا، وَسَكَتَ عَنْ أَشْيَاءَ رَحْمَةً لَكُمْ غَيْرَ نِسْيَانٍ فَلَا تَبْحَثُوا عَنْهَا.',
    translationId: 'Dari Abu Tsa’labah al-Khusyani radhiyallahu ‘anhu: Rasulullah bersabda: “Sesungguhnya Allah telah mewajibkan kewajiban-kewajiban maka jangan kalian sia-siakan, menetapkan batasan-batasan maka jangan kalian lampaui, mengharamkan beberapa perkara maka jangan kalian langgar, dan mendiamkan beberapa perkara sebagai rahmat bagi kalian bukan karena lupa maka jangan kalian utak-atik.”',
    keyWords: [
      { match: 'فَرَائِضَ', pegonRole: 'ing', pegonMeaningId: 'kewajiban-kewajiban', irabRoleId: 'Maf’ul Bih (Mamnu’ tanpa tanwin)', ruleHintId: 'Shighat muntahal jumu’ manshub fathah tanpa tanwin.', choices: ['فَرَائِضَ', 'فَرَائِضًا', 'فَرَائِضُ'] },
      { match: 'رَحْمَةً', pegonRole: 'kerono', pegonMeaningId: 'welas asih', irabRoleId: 'Maf’ul li-Ajlih (Manshub)', ruleHintId: 'Menjelaskan sebab Allah mendiamkan.', choices: ['رَحْمَةً', 'رَحْمَةٌ', 'رَحْمَةٍ'] },
    ],
  },
  {
    number: 31,
    titleId: 'Zuhud di Dunia & di Hadapan Manusia',
    titleAr: 'ازْهَدْ فِي الدُّنْيَا يُحِبَّكَ اللَّهُ',
    narrator: 'HR. Ibnu Majah',
    level: 1,
    arabicFull: 'عَنْ أَبِي الْعَبَّاسِ سَهْلِ بْنِ سَعْدٍ السَّاعِدِيِّ رَضِيَ اللَّهُ عَنْهُ قَالَ: جَاءَ رَجُلٌ إِلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فَقَالَ: يَا رَسُولَ اللَّهِ دُلَّنِي عَلَى عَمَلٍ إِذَا عَمِلْتُهُ أَحَبَّنِيَ اللَّهُ وَأَحَبَّنِيَ النَّاسُ، فَقَالَ: ازْهَدْ فِي الدُّنْيَا يُحِبَّكَ اللَّهُ، وَازْهَدْ فِيمَا عِنْدَ النَّاسِ يُحِبَّكَ النَّاسُ.',
    translationId: 'Dari Sahl bin Sa’d as-Sa’idi radhiyallahu ‘anhu: Seorang lelaki meminta ditunjukkan amalan yang membuatnya dicintai Allah dan manusia. Nabi bersabda: “Zuhudlah terhadap dunia niscaya Allah mencintaimu, dan zuhudlah terhadap apa yang dimiliki manusia niscaya manusia mencintaimu.”',
    keyWords: [
      { match: 'يُحِبَّكَ', pegonRole: '', pegonMeaningId: 'demen ing siro', irabRoleId: 'Jawab Thalab (Majzum)', ruleHintId: 'Majzum sukun yang difathahkan karena idgham.', choices: ['يُحِبَّكَ', 'يُحِبُّكَ', 'يُحِبُكَ'] },
      { match: 'الدُّنْيَا', pegonRole: '', pegonMeaningId: 'donyo', irabRoleId: 'Isim Maqshur Majrur (Muqaddarah)', ruleHintId: 'Tanda jar dikira-kirakan karena alif lazimah.', choices: ['الدُّنْيَا', 'الدُّنْيَاِ', 'الدُّنْيَاَ'] },
    ],
  },
  {
    number: 32,
    titleId: 'Larangan Membahayakan Diri & Orang Lain',
    titleAr: 'لَا ضَرَرَ وَلَا ضِرَارَ',
    narrator: 'HR. Ibnu Majah & Malik',
    level: 1,
    arabicFull: 'عَنْ أَبِي سَعِيدٍ سَعْدِ بْنِ مَالِكِ بْنِ سِنَانٍ الْخُدْرِيِّ رَضِيَ اللَّهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: لَا ضَرَرَ وَلَا ضِرَارَ.',
    translationId: 'Dari Abu Sa’id al-Khudri radhiyallahu ‘anhu bahwa Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Tidak boleh ada bahaya dan tidak boleh saling membahayakan.”',
    keyWords: [
      { match: 'ضَرَرَ', pegonRole: 'utawi', pegonMeaningId: 'bebaya', irabRoleId: 'Isim La Nafiyah lil-Jins (Mabni Fathah)', ruleHintId: 'Mufrad → mabni fathah tanpa tanwin.', choices: ['ضَرَرَ', 'ضَرَرٌ', 'ضَرَرًا'] },
      { match: 'ضِرَارَ.', pegonRole: '', pegonMeaningId: 'mbebayani', irabRoleId: 'Isim La ke-2 (Mabni Fathah)', ruleHintId: 'Sama-sama isim La mufrad tanpa tanwin.', choices: ['ضِرَارَ', 'ضِرَارٌ', 'ضِرَارًا'] },
    ],
  },
  {
    number: 33,
    titleId: 'Bukti bagi Penuntut, Sumpah bagi Termohon',
    titleAr: 'الْبَيِّنَةُ عَلَى الْمُدَّعِي',
    narrator: 'HR. Baihaqi',
    level: 2,
    arabicFull: 'عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: لَوْ يُعْطَى النَّاسُ بِدَعْوَاهُمْ لَادَّعَى رِجَالٌ أَمْوَالَ قَوْمٍ وَدِمَاءَهُمْ، لَٰكِنِ الْبَيِّنَةُ عَلَى الْمُدَّعِي وَالْيَمِينُ عَلَى مَنْ أَنْكَرَ.',
    translationId: 'Dari Ibnu Abbas radhiyallahu ‘anhuma: Rasulullah bersabda: “Andai setiap manusia diberi sesuai tuntutannya, niscaya orang-orang akan mengklaim harta dan darah suatu kaum. Akan tetapi, bukti wajib atas penuntut, dan sumpah wajib atas yang mengingkari.”',
    keyWords: [
      { match: 'الْبَيِّنَةُ', pegonRole: 'utawi', pegonMeaningId: 'bukti', irabRoleId: 'Mubtada’ (Marfu’)', ruleHintId: 'Setelah لٰكِنْ sukun (tidak beramal).', choices: ['الْبَيِّنَةُ', 'الْبَيِّنَةَ', 'الْبَيِّنَةِ'] },
      { match: 'أَمْوَالَ', pegonRole: 'ing', pegonMeaningId: 'bondho-bondho', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il ادَّعَى.', choices: ['أَمْوَالَ', 'أَمْوَالُ', 'أَمْوَالِ'] },
    ],
  },
  {
    number: 34,
    titleId: 'Tiga Tahapan Mengubah Kemungkaran',
    titleAr: 'مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ',
    narrator: 'HR. Muslim',
    level: 1,
    arabicFull: 'عَنْ أَبِي سَعِيدٍ الْخُدْرِيِّ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ بِيَدِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِلِسَانِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِقَلْبِهِ، وَذَٰلِكَ أَضْعَفُ الْإِيمَانِ.',
    translationId: 'Dari Abu Sa’id al-Khudri radhiyallahu ‘anhu: “Barang siapa di antara kalian melihat kemungkaran hendaklah ia mengubahnya dengan tangannya; jika tidak mampu maka dengan lisannya; jika tidak mampu maka dengan hatinya, dan itulah selemah-lemah iman.”',
    keyWords: [
      { match: 'مُنْكَرًا', pegonRole: 'ing', pegonMeaningId: 'kemungkaran', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il رَأَى.', choices: ['مُنْكَرًا', 'مُنْكَرٌ', 'مُنْكَرٍ'] },
      { match: 'يَسْتَطِعْ', pegonRole: '', pegonMeaningId: 'mampu', irabRoleId: 'Fi’il Mudhari’ Majzum (Sukun)', ruleHintId: 'Dijazmkan لَمْ; ya dibuang karena bertemunya 2 sukun.', choices: ['يَسْتَطِعْ', 'يَسْتَطِيعُ', 'يَسْتَطِعُ'] },
    ],
  },
  {
    number: 35,
    titleId: 'Persaudaraan Sesama Muslim',
    titleAr: 'لَا تَحَاسَدُوا وَلَا تَنَاجَشُوا',
    narrator: 'HR. Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَلَا يَبِعْ بَعْضُكُمْ عَلَى بَيْعِ بَعْضٍ، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا. الْمُسْلِمُ أَخُو الْمُسْلِمِ: لَا يَظْلِمُهُ، وَلَا يَخْذُلُهُ، وَلَا يَكْذِبُهُ، وَلَا يَحْقِرُهُ. التَّقْوَى هَاهُنَا—وَيُشِيرُ إِلَى صَدْرِهِ ثَلَاثَ مَرَّاتٍ—بِحَسْبِ امْرِئٍ مِنَ الشَّرِّ أَنْ يَحْقِرَ أَخَاهُ الْمُسْلِمَ. كُلُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ حَرَامٌ: دَمُهُ، وَمَالُهُ، وَعِرْضُهُ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu: “Jangan saling mendengki, jangan saling menawar tipu, jangan saling membenci, jangan saling membelakangi, jangan menjual di atas jualan saudaranya, dan jadilah hamba Allah yang bersaudara! Seorang muslim adalah saudara muslim lainnya: tidak menzaliminya, tidak menelantarkannya, tidak mendustainya, dan tidak merendahkannya. Takwa itu di sini (seraya menunjuk dadanya tiga kali)...”',
    keyWords: [
      { match: 'إِخْوَانًا.', pegonRole: '', pegonMeaningId: 'sedulur', irabRoleId: 'Khabar Kana (Manshub)', ruleHintId: 'Dinashabkan fi’il amr كُونُوا.', choices: ['إِخْوَانًا', 'إِخْوَانٌ', 'إِخْوَانٍ'] },
      { match: 'أَخُو', pegonRole: 'iku', pegonMeaningId: 'sedulure', irabRoleId: 'Asma’ul Khamsah Marfu’ (Waw)', ruleHintId: 'Khabar dari الْمُسْلِمُ.', choices: ['أَخُو', 'أَخَا', 'أَخِي'] },
      { match: 'أَخَاهُ', pegonRole: 'ing', pegonMeaningId: 'sedulure', irabRoleId: 'Asma’ul Khamsah Manshub (Alif)', ruleHintId: 'Maf’ul bih dari يَحْقِرَ.', choices: ['أَخَاهُ', 'أَخُوهُ', 'أَخِيهِ'] },
    ],
  },
  {
    number: 36,
    titleId: 'Meringankan Kesulitan Sesama & Menuntut Ilmu',
    titleAr: 'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً',
    narrator: 'HR. Muslim',
    level: 2,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ فِي الدُّنْيَا وَالْآخِرَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ، وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ، وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ يَتْلُونَ كِتَابَ اللَّهِ وَيَتَدَارَسُونَهُ بَيْنَهُمْ إِلَّا نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ، وَغَشِيَتْهُمُ الرَّحْمَةُ، وَحَفَّتْهُمُ الْمَلَائِكَةُ، وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ، وَمَنْ بَطَّأَ بِهِ عَمَلُهُ لَمْ يُسْرِعْ بِهِ نَسَبُهُ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu: “Barang siapa melapangkan satu kesusahan dunia seorang mukmin, Allah akan melapangkan kesusahannya pada hari kiamat... Allah selalu menolong hamba selama hamba menolong saudaranya. Barang siapa menempuh jalan untuk mencari ilmu, Allah mudahkan baginya jalan menuju surga... Barang siapa lambat amalnya, nasabnya tidak akan mempercepatnya.”',
    keyWords: [
      { match: 'كُرْبَةً', pegonRole: 'ing', pegonMeaningId: 'kesusahan', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il نَفَّسَ.', choices: ['كُرْبَةً', 'كُرْبَةٌ', 'كُرْبَةٍ'] },
      { match: 'السَّكِينَةُ،', pegonRole: 'opo', pegonMeaningId: 'katentreman', irabRoleId: 'Fa’il (Marfu’)', ruleHintId: 'Pelaku dari نَزَلَتْ.', choices: ['السَّكِينَةُ', 'السَّكِينَةَ', 'السَّكِينَةِ'] },
    ],
  },
  {
    number: 37,
    titleId: 'Pencatatan Kebaikan dan Keburukan',
    titleAr: 'إِنَّ اللَّهَ كَتَبَ الْحَسَنَاتِ وَالسَّيِّئَاتِ',
    narrator: 'HR. Bukhari & Muslim',
    level: 2,
    arabicFull: 'عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا عَنْ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فِيمَا يَرْوِيهِ عَنْ رَبِّهِ تَبَارَكَ وَتَعَالَى قَالَ: إِنَّ اللَّهَ كَتَبَ الْحَسَنَاتِ وَالسَّيِّئَاتِ ثُمَّ بَيَّنَ ذَٰلِكَ: فَمَنْ هَمَّ بِحَسَنَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ عِنْدَهُ حَسَنَةً كَامِلَةً، وَإِنْ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ عِنْدَهُ عَشْرَ حَسَنَاتٍ إِلَى سَبْعِ مِائَةِ ضِعْفٍ إِلَى أَضْعَافٍ كَثِيرَةٍ، وَإِنْ هَمَّ بِسَيِّئَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ عِنْدَهُ حَسَنَةً كَامِلَةً، وَإِنْ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ سَيِّئَةً وَاحِدَةً.',
    translationId: 'Dari Ibnu Abbas radhiyallahu ‘anhuma (Hadits Qudsi): “Sesungguhnya Allah mencatat kebaikan dan keburukan: barang siapa berniat kebaikan namun tidak jadi mengerjakannya, Allah mencatat satu kebaikan sempurna; bila mengerjakannya, Allah mencatat 10 hingga 700 kali lipat bahkan lebih. Dan barang siapa berniat keburukan namun tidak mengerjakannya, dicatat satu kebaikan sempurna; bila mengerjakannya, hanya dicatat satu keburukan.”',
    keyWords: [
      { match: 'الْحَسَنَاتِ', pegonRole: 'ing', pegonMeaningId: 'kebecikan-kebecikan', irabRoleId: 'Maf’ul Bih (Kasrah Niyabah)', ruleHintId: 'Jamak mu’annats salim manshub dengan kasrah.', choices: ['الْحَسَنَاتِ', 'الْحَسَنَاتَ', 'الْحَسَنَاتُ'] },
      { match: 'عَشْرَ', pegonRole: '', pegonMeaningId: 'sepuluh', irabRoleId: 'Maf’ul Bih 2 (Mudhaf)', ruleHintId: 'حَسَنَة mu’annats → bilangan 10 mudzakkar tanpa ta marbuta.', choices: ['عَشْرَ', 'عَشْرَةَ', 'عَشْرٌ'] },
    ],
  },
  {
    number: 38,
    titleId: 'Wali Allah & Amalan Mendekatkan Diri',
    titleAr: 'مَنْ عَادَى لِي وَلِيًّا',
    narrator: 'HR. Bukhari',
    level: 2,
    arabicFull: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: إِنَّ اللَّهَ تَعَالَى قَالَ: مَنْ عَادَى لِي وَلِيًّا فَقَدْ آذَنْتُهُ بِالْحَرْبِ، وَمَا تَقَرَّبَ إِلَيَّ عَبْدِي بِشَيْءٍ أَحَبَّ إِلَيَّ مِمَّا افْتَرَضْتُ عَلَيْهِ، وَمَا يَزَالُ عَبْدِي يَتَقَرَّبُ إِلَيَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ، فَإِذَا أَحْبَبْتُهُ كُنْتُ سَمْعَهُ الَّذِي يَسْمَعُ بِهِ، وَبَصَرَهُ الَّذِي يُبْصِرُ بِهِ، وَيَدَهُ الَّتِي يَبْطِشُ بِهَا، وَرِجْلَهُ الَّتِي يَمْشِي بِهَا، وَلَئِنْ سَأَلَنِي لَأُعْطِيَنَّهُ، وَلَئِنِ اسْتَعَاذَنِي لَأُعِيذَنَّهُ.',
    translationId: 'Dari Abu Hurairah radhiyallahu ‘anhu (Hadits Qudsi): “Barang siapa memusuhi wali-Ku, maka Aku umumkan perang kepadanya. Tidaklah hamba-Ku mendekat kepada-Ku dengan sesuatu yang lebih Aku cintai daripada yang Aku wajibkan; dan hamba-Ku senantiasa mendekat dengan amalan sunnah hingga Aku mencintainya...”',
    keyWords: [
      { match: 'أَحَبَّ', pegonRole: '', pegonMeaningId: 'luwih disenengi', irabRoleId: 'Na’at Majrur (Mamnu’ Fathah)', ruleHintId: 'Wazan أَفْعَل (mamnu’ min ash-sharf) menyifati شَيْءٍ majrur.', choices: ['أَحَبَّ', 'أَحَبِّ', 'أَحَبٍّ'] },
      { match: 'أُحِبَّهُ،', pegonRole: '', pegonMeaningId: 'demen ing dheweke', irabRoleId: 'Fi’il Mudhari’ Manshub', ruleHintId: 'Manshub oleh أَنْ mudhmarah setelah حَتَّى.', choices: ['أُحِبَّهُ', 'أُحِبُّهُ', 'أُحِبْهُ'] },
    ],
  },
  {
    number: 39,
    titleId: 'Diangkatnya Dosa karena Khilaf, Lupa & Dipaksa',
    titleAr: 'إِنَّ اللَّهَ تَجَاوَزَ لِي عَنْ أُمَّتِي',
    narrator: 'HR. Ibnu Majah & Baihaqi',
    level: 1,
    arabicFull: 'عَنِ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: إِنَّ اللَّهَ تَجَاوَزَ لِي عَنْ أُمَّتِي الْخَطَأَ وَالنِّسْيَانَ وَمَا اسْتُكْرِهُوا عَلَيْهِ.',
    translationId: 'Dari Ibnu Abbas radhiyallahu ‘anhuma: Rasulullah shallallahu ‘alaihi wa sallam bersabda: “Sesungguhnya Allah memaafkan bagiku dari umatku: kesalahan (tidak sengaja), lupa, dan apa yang mereka dipaksa melakukannya.”',
    keyWords: [
      { match: 'الْخَطَأَ', pegonRole: 'ing', pegonMeaningId: 'kliru', irabRoleId: 'Maf’ul Bih (Manshub)', ruleHintId: 'Objek dari fi’il تَجَاوَزَ.', choices: ['الْخَطَأَ', 'الْخَطَأُ', 'الْخَطَأِ'] },
      { match: 'وَالنِّسْيَانَ', pegonRole: 'lan', pegonMeaningId: 'lali', irabRoleId: 'Ma’thuf (Manshub)', ruleHintId: 'Mengikuti الْخَطَأَ melalui waw ‘athaf.', choices: ['وَالنِّسْيَانَ', 'وَالنِّسْيَانُ', 'وَالنِّسْيَانِ'] },
    ],
  },
  {
    number: 40,
    titleId: 'Jadilah di Dunia Seperti Orang Asing',
    titleAr: 'كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ',
    narrator: 'HR. Bukhari',
    level: 1,
    arabicFull: 'عَنِ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: أَخَذَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ بِمَنْكِبِي فَقَالَ: كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ. وَكَانَ ابْنُ عُمَرَ يَقُولُ: إِذَا أَمْسَيْتَ فَلَا تَنْتَظِرِ الصَّبَاحَ، وَإِذَا أَصْبَحْتَ فَلَا تَنْتَظِرِ الْمَسَاءَ، وَخُذْ مِنْ صِحَّتِكَ لِمَرَضِكَ، وَمِنْ حَيَاتِكَ لِمَوْتِكَ.',
    translationId: 'Dari Ibnu Umar radhiyallahu ‘anhuma: Rasulullah memegang pundakku lalu bersabda: “Jadilah engkau di dunia seperti orang asing atau penyeberang jalan.” Ibnu Umar pun berkata: “Bila engkau di waktu sore jangan menunggu pagi, dan bila di waktu pagi jangan menunggu sore; ambillah bekal dari sehatmu untuk sakitmu dan dari hidupmu untuk matimu.”',
    keyWords: [
      { match: 'غَرِيبٌ', pegonRole: 'iku', pegonMeaningId: 'wong asing', irabRoleId: 'Khabar Ka’anna (Marfu’)', ruleHintId: 'كأَنَّ saudari إِنَّ: menashabkan isim (كَ) dan merafa’kan khabar (غَرِيبٌ).', choices: ['غَرِيبٌ', 'غَرِيبًا', 'غَرِيبٍ'] },
      { match: 'تَنْتَظِرِ', pegonRole: '', pegonMeaningId: 'ngenteni', irabRoleId: 'Fi’il Mudhari’ Majzum', ruleHintId: 'Sukun dikasrah karena iltiqa’ as-sakinayn.', choices: ['تَنْتَظِرِ', 'تَنْتَظِرُ', 'تَنْتَظِرَ'] },
    ],
  },
  {
    number: 41,
    titleId: 'Menundukkan Hawa Nafsu Mengikuti Wahyu',
    titleAr: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يَكُونَ هَوَاهُ تَبَعًا',
    narrator: 'Hadits Hasan Shahih (Kitab Al-Hujjah)',
    level: 1,
    arabicFull: 'عَنْ أَبِي مُحَمَّدٍ عَبْدِ اللَّهِ بْنِ عَمْرِو بْنِ الْعَاصِ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يَكُونَ هَوَاهُ تَبَعًا لِمَا جِئْتُ بِهِ.',
    translationId: 'Dari Abdullah bin Amr bin al-Ash radhiyallahu ‘anhuma: Rasulullah bersabda: “Tidak sempurna iman salah seorang di antara kalian hingga hawa nafsunya mengikuti apa yang aku bawa.”',
    keyWords: [
      { match: 'هَوَاهُ', pegonRole: 'opo', pegonMeaningId: 'hawa nafsune', irabRoleId: 'Isim Yakuna (Marfu’ Muqaddarah)', ruleHintId: 'Isim maqshur: dhammah muqaddarah.', choices: ['هَوَاهُ', 'هَوَيُهُ', 'هَوِيهِ'] },
      { match: 'تَبَعًا', pegonRole: 'iku', pegonMeaningId: 'kang manut', irabRoleId: 'Khabar Yakuna (Manshub)', ruleHintId: 'Dinashabkan oleh fi’il nasikh يَكُونَ.', choices: ['تَبَعًا', 'تَبَعٌ', 'تَبَعٍ'] },
    ],
  },
  {
    number: 42,
    titleId: 'Luasnya Ampunan Allah (Hadits Qudsi)',
    titleAr: 'يَا ابْنَ آدَمَ إِنَّكَ مَا دَعَوْتَنِي',
    narrator: 'HR. Tirmidzi',
    level: 2,
    arabicFull: 'عَنْ أَنَسٍ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: قَالَ اللَّهُ تَعَالَى: يَا ابْنَ آدَمَ، إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ مِنْكَ وَلَا أُبَالِي. يَا ابْنَ آدَمَ، لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ. يَا ابْنَ آدَمَ، إِنَّكَ لَوْ أَتَيْتَنِي بِقُرَابِ الْأَرْضِ خَطَايَا ثُمَّ لَقِيتَنِي لَا تُشْرِكُ بِي شَيْئًا لَأَتَيْتُكَ بِقُرَابِهَا مَغْفِرَةً.',
    translationId: 'Dari Anas radhiyallahu ‘anhu: Allah Ta’ala berfirman: “Wahai anak Adam, selama engkau berdoa dan berharap kepada-Ku, Aku ampuni dosa-dosamu yang telah lalu dan Aku tidak peduli. Wahai anak Adam, andaikan dosa-dosamu mencapai awan di langit lalu engkau memohon ampun kepada-Ku, Aku ampuni. Wahai anak Adam, andaikan engkau mendatangi-Ku dengan dosa sepenuh bumi lalu menemui-Ku tanpa menyekutukan-Ku sedikit pun, niscaya Aku mendatangimu dengan ampunan sepenuh bumi pula.”',
    keyWords: [
      { match: 'ابْنَ', pegonRole: '', pegonMeaningId: 'anak', irabRoleId: 'Munada Mudhaf (Manshub)', ruleHintId: 'Munada mudhaf wajib manshub dengan fathah.', choices: ['ابْنَ', 'ابْنُ', 'ابْنِ'] },
      { match: 'ذُنُوبُكَ', pegonRole: 'opo', pegonMeaningId: 'doso-dosomu', irabRoleId: 'Fa’il (Marfu’)', ruleHintId: 'Pelaku fi’il بَلَغَتْ.', choices: ['ذُنُوبُكَ', 'ذُنُوبَكَ', 'ذُنُوبِكَ'] },
      { match: 'مَغْفِرَةً.', pegonRole: '', pegonMeaningId: 'pangapuro', irabRoleId: 'Tamyiz (Manshub)', ruleHintId: 'Menjelaskan isi dari قُرَابِهَا.', choices: ['مَغْفِرَةً', 'مَغْفِرَةٌ', 'مَغْفِرَةٍ'] },
    ],
  },
];
