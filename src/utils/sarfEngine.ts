export interface VerbPreset {
  id: string;
  label: string;
  babLabel: string;
  category: 'shahih' | 'mutal' | 'mazid';
  meaningId: string;
  rootAr: string;
  istilahi: {
    madhiMaruf: string;
    mudhariMaruf: string;
    madhiMajhul: string;
    mudhariMajhul: string;
    mashdar: string;
    isimFail: string;
    isimMaful: string;
    amr: string;
    nahyi: string;
    isimMakan: string;
  };
  madhi14: string[];
  mudhari14: string[];
  amr6: { dhamir: string; form: string }[];
}

export const DHAMIR_14 = [
  { key: 'huwa', ar: 'هُوَ', id: 'Dia (lk 1)' },
  { key: 'huma-m', ar: 'هُمَا (م)', id: 'Mereka (lk 2)' },
  { key: 'hum', ar: 'هُمْ', id: 'Mereka (lk 3+)' },
  { key: 'hiya', ar: 'هِيَ', id: 'Dia (pr 1)' },
  { key: 'huma-f', ar: 'هُمَا (ث)', id: 'Mereka (pr 2)' },
  { key: 'hunna', ar: 'هُنَّ', id: 'Mereka (pr 3+)' },
  { key: 'anta', ar: 'أَنْتَ', id: 'Kamu (lk 1)' },
  { key: 'antuma-m', ar: 'أَنْتُمَا (م)', id: 'Kalian (lk 2)' },
  { key: 'antum', ar: 'أَنْتُمْ', id: 'Kalian (lk 3+)' },
  { key: 'anti', ar: 'أَنْتِ', id: 'Kamu (pr 1)' },
  { key: 'antuma-f', ar: 'أَنْتُمَا (ث)', id: 'Kalian (pr 2)' },
  { key: 'antunna', ar: 'أَنْتُنَّ', id: 'Kalian (pr 3+)' },
  { key: 'ana', ar: 'أَنَا', id: 'Aku' },
  { key: 'nahnu', ar: 'نَحْنُ', id: 'Kami / Kita' },
];

export type MazidBabId = 'bab1-u' | 'bab2-i' | 'bab3-a' | 'bab4-ia' | 'afala' | 'faala' | 'faaala' | 'tafaala' | 'tafaaala' | 'infala' | 'iftala' | 'istafala';

export function generateCustomShahih(f: string, a: string, l: string, bab: MazidBabId): VerbPreset {
  const F = f.trim() || 'ف';
  const A = a.trim() || 'ع';
  const L = l.trim() || 'ل';

  const makeMadhi14 = (stem: string, sukunStem = stem) => [
    `${stem}َ`, `${stem}َا`, `${stem}ُوا`,
    `${stem}َتْ`, `${stem}َتَا`, `${sukunStem}ْنَ`,
    `${sukunStem}ْتَ`, `${sukunStem}ْتُمَا`, `${sukunStem}ْتُمْ`,
    `${sukunStem}ْتِ`, `${sukunStem}ْتُمَا`, `${sukunStem}ْتُنَّ`,
    `${sukunStem}ْتُ`, `${sukunStem}ْنَا`,
  ];

  const makeMudhari14 = (pre: string, mid: string, base: string, baseSukun?: string) => {
    const p = pre === 'يُ'
      ? { y: 'يُ', t: 'تُ', a: 'أُ', n: 'نُ' }
      : { y: 'يَ', t: 'تَ', a: 'أَ', n: 'نَ' };
    const bS = baseSukun ?? base;
    return [
      `${p.y}${mid}${base}ُ`, `${p.y}${mid}${base}َانِ`, `${p.y}${mid}${base}ُونَ`,
      `${p.t}${mid}${base}ُ`, `${p.t}${mid}${base}َانِ`, `${p.y}${mid}${bS}ْنَ`,
      `${p.t}${mid}${base}ُ`, `${p.t}${mid}${base}َانِ`, `${p.t}${mid}${base}ُونَ`,
      `${p.t}${mid}${base}ِينَ`, `${p.t}${mid}${base}َانِ`, `${p.t}${mid}${bS}ْنَ`,
      `${p.a}${mid}${base}ُ`, `${p.n}${mid}${base}ُ`,
    ];
  };

  if (bab === 'afala') {
    const m = `أَ${F}ْ${A}${L}`;
    const mu = `${F}ْ${A}ِ`;
    return {
      id: `custom-${bab}`, label: m + 'َ', babLabel: 'أَفْعَلَ - يُفْعِلُ (Bab IV)', category: 'mazid',
      meaningId: `Akar kustom (${F}-${A}-${L}) pola Af’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يُ${mu}${L}ُ`, madhiMajhul: `أُ${F}ْ${A}ِ${L}َ`, mudhariMajhul: `يُ${F}ْ${A}َ${L}ُ`,
        mashdar: `إِ${F}ْ${A}َا${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}ْ${A}َ${L}ٌ`,
        amr: `${m}ْ`, nahyi: `لَا تُ${mu}${L}ْ`, isimMakan: `مُ${F}ْ${A}َ${L}ٌ`,
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يُ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${m}ْ` }, { dhamir: 'أَنْتُمَا', form: `${m}َا` }, { dhamir: 'أَنْتُمْ', form: `${m}ُوا` },
        { dhamir: 'أَنْتِ', form: `${m}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${m}َا` }, { dhamir: 'أَنْتُنَّ', form: `${m}ْنَ` },
      ],
    };
  }

  if (bab === 'faala') {
    const m = `${F}َ${A}َّ${L}`;
    const mu = `${F}َ${A}ِّ`;
    return {
      id: `custom-${bab}`, label: m + 'َ', babLabel: 'فَعَّلَ - يُفَعِّلُ (Bab II)', category: 'mazid',
      meaningId: `Akar kustom (${F}-${A}-${L}) pola Fa’’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يُ${mu}${L}ُ`, madhiMajhul: `${F}ُ${A}ِّ${L}َ`, mudhariMajhul: `يُ${F}َ${A}َّ${L}ُ`,
        mashdar: `تَ${F}ْ${A}ِي${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}َ${A}َّ${L}ٌ`,
        amr: `${mu}${L}ْ`, nahyi: `لَا تُ${mu}${L}ْ`, isimMakan: `مُ${F}َ${A}َّ${L}ٌ`,
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يُ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${mu}${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُمْ', form: `${mu}${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `${mu}${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `${mu}${L}ْنَ` },
      ],
    };
  }

  if (bab === 'faaala') {
    const m = `${F}َا${A}َ${L}`;
    const mu = `${F}َا${A}ِ`;
    return {
      id: `custom-${bab}`, label: m + 'َ', babLabel: 'فَاعَلَ - يُفَاعِلُ (Bab III)', category: 'mazid',
      meaningId: `Akar kustom (${F}-${A}-${L}) pola Fā’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يُ${mu}${L}ُ`, madhiMajhul: `${F}ُو${A}ِ${L}َ`, mudhariMajhul: `يُ${F}َا${A}َ${L}ُ`,
        mashdar: `مُ${F}َا${A}َ${L}َةً`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}َا${A}َ${L}ٌ`,
        amr: `${mu}${L}ْ`, nahyi: `لَا تُ${mu}${L}ْ`, isimMakan: `مُ${F}َا${A}َ${L}ٌ`,
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يُ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${mu}${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُمْ', form: `${mu}${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `${mu}${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `${mu}${L}ْنَ` },
      ],
    };
  }

  if (bab === 'istafala') {
    const m = `اِسْتَ${F}ْ${A}َ${L}`;
    const mu = `سْتَ${F}ْ${A}ِ`;
    return {
      id: `custom-${bab}`, label: m + 'َ', babLabel: 'اِسْتَفْعَلَ - يَسْتَفْعِلُ (Bab X)', category: 'mazid',
      meaningId: `Akar kustom (${F}-${A}-${L}) pola Istaf’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: `اُسْتُ${F}ْ${A}ِ${L}َ`, mudhariMajhul: `يُسْتَ${F}ْ${A}َ${L}ُ`,
        mashdar: `اِسْتِ${F}ْ${A}َا${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُسْتَ${F}ْ${A}َ${L}ٌ`,
        amr: `اِسْتَ${F}ْ${A}ِ${L}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مُسْتَ${F}ْ${A}َ${L}ٌ`,
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يَ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `اِسْتَ${F}ْ${A}ِ${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `اِسْتَ${F}ْ${A}ِ${L}َا` }, { dhamir: 'أَنْتُمْ', form: `اِسْتَ${F}ْ${A}ِ${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `اِسْتَ${F}ْ${A}ِ${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `اِسْتَ${F}ْ${A}ِ${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `اِسْتَ${F}ْ${A}ِ${L}ْنَ` },
      ],
    };
  }

  // Tsulatsi Mujarrad default
  const aynMadhi = bab === 'bab4-ia' ? 'ِ' : 'َ';
  const aynMudhari = bab === 'bab1-u' ? 'ُ' : bab === 'bab2-i' ? 'ِ' : 'َ';
  const amrHamzah = bab === 'bab1-u' ? 'اُ' : 'اِ';
  const m = `${F}َ${A}${aynMadhi}${L}`;
  const mu = `${F}ْ${A}${aynMudhari}`;
  return {
    id: `custom-${bab}`,
    label: `${m}َ`,
    babLabel: bab === 'bab1-u' ? 'فَعَلَ - يَفْعُلُ' : bab === 'bab2-i' ? 'فَعَلَ - يَفْعِلُ' : bab === 'bab3-a' ? 'فَعَلَ - يَفْعَلُ' : 'فَعِلَ - يَفْعَلُ',
    category: 'shahih',
    meaningId: `Akar kustom (${F}-${A}-${L}) Tsulatsi Mujarrad`,
    rootAr: `${F} ${A} ${L}`,
    istilahi: {
      madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: `${F}ُ${A}ِ${L}َ`, mudhariMajhul: `يُ${F}ْ${A}َ${L}ُ`,
      mashdar: `${F}َ${A}ْ${L}ًا`, isimFail: `${F}َا${A}ِ${L}ٌ`, isimMaful: `مَ${F}ْ${A}ُو${L}ٌ`,
      amr: `${amrHamzah}${mu}${L}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مَ${F}ْ${A}َ${L}ٌ`,
    },
    madhi14: makeMadhi14(m),
    mudhari14: makeMudhari14('يَ', mu, L),
    amr6: [
      { dhamir: 'أَنْتَ', form: `${amrHamzah}${mu}${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `${amrHamzah}${mu}${L}َا` },
      { dhamir: 'أَنْتُمْ', form: `${amrHamzah}${mu}${L}ُوا` }, { dhamir: 'أَنْتِ', form: `${amrHamzah}${mu}${L}ِي` },
      { dhamir: 'أَنْتُمَا (ث)', form: `${amrHamzah}${mu}${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `${amrHamzah}${mu}${L}ْنَ` },
    ],
  };
}

export const VERB_PRESETS: VerbPreset[] = [
  {
    ...generateCustomShahih('ن', 'ص', 'ر', 'bab1-u'),
    id: 'nasara', label: 'نَصَرَ', meaningId: 'Menolong', babLabel: 'Shahih Bab 1: فَعَلَ - يَفْعُلُ',
  },
  {
    ...generateCustomShahih('ك', 'ت', 'ب', 'bab1-u'),
    id: 'kataba', label: 'كَتَبَ', meaningId: 'Menulis', babLabel: 'Shahih Bab 1: فَعَلَ - يَفْعُلُ',
    istilahi: {
      madhiMaruf: 'كَتَبَ', mudhariMaruf: 'يَكْتُبُ', madhiMajhul: 'كُتِبَ', mudhariMajhul: 'يُكْتَبُ',
      mashdar: 'كِتَابَةً / كَتْبًا', isimFail: 'كَاتِبٌ', isimMaful: 'مَكْتُوبٌ',
      amr: 'اُكْتُبْ', nahyi: 'لَا تَكْتُبْ', isimMakan: 'مَكْتَبٌ',
    },
  },
  {
    ...generateCustomShahih('ض', 'ر', 'ب', 'bab2-i'),
    id: 'daraba', label: 'ضَرَبَ', meaningId: 'Memukul / Memberi contoh', babLabel: 'Shahih Bab 2: فَعَلَ - يَفْعِلُ',
  },
  {
    ...generateCustomShahih('ع', 'ل', 'م', 'bab4-ia'),
    id: 'alima', label: 'عَلِمَ', meaningId: 'Mengetahui', babLabel: 'Shahih Bab 4: فَعِلَ - يَفْعَلُ',
    istilahi: {
      madhiMaruf: 'عَلِمَ', mudhariMaruf: 'يَعْلَمُ', madhiMajhul: 'عُلِمَ', mudhariMajhul: 'يُعْلَمُ',
      mashdar: 'عِلْمًا', isimFail: 'عَالِمٌ', isimMaful: 'مَعْلُومٌ',
      amr: 'اِعْلَمْ', nahyi: 'لَا تَعْلَمْ', isimMakan: 'مَعْلَمٌ',
    },
  },
  {
    id: 'madda', label: 'مَدَّ', babLabel: 'Mudha’af (مُضَاعَف): فَعَّ - يَفُعُّ', category: 'mutal',
    meaningId: 'Memanjangkan / Membentangkan', rootAr: 'م د د',
    istilahi: {
      madhiMaruf: 'مَدَّ', mudhariMaruf: 'يَمُدُّ', madhiMajhul: 'مُدَّ', mudhariMajhul: 'يُمَدُّ',
      mashdar: 'مَدًّا', isimFail: 'مَادٌّ', isimMaful: 'مَمْدُودٌ',
      amr: 'مُدَّ / اُمْدُدْ', nahyi: 'لَا تَمُدَّ / لَا تَمْدُدْ', isimMakan: 'مَمَدٌّ',
    },
    madhi14: ['مَدَّ','مَدَّا','مَدُّوا','مَدَّتْ','مَدَّتَا','مَدَدْنَ','مَدَدْتَ','مَدَدْتُمَا','مَدَدْتُمْ','مَدَدْتِ','مَدَدْتُمَا','مَدَدْتُنَّ','مَدَدْتُ','مَدَدْنَا'],
    mudhari14: ['يَمُدُّ','يَمُدَّانِ','يَمُدُّونَ','تَمُدُّ','تَمُدَّانِ','يَمْدُدْنَ','تَمُدُّ','تَمُدَّانِ','تَمُدُّونَ','تَمُدِّينَ','تَمُدَّانِ','تَمْدُدْنَ','أَمُدُّ','نَمُدُّ'],
    amr6: [{dhamir:'أَنْتَ',form:'مُدَّ'},{dhamir:'أَنْتُمَا',form:'مُدَّا'},{dhamir:'أَنْتُمْ',form:'مُدُّوا'},{dhamir:'أَنْتِ',form:'مُدِّي'},{dhamir:'أَنْتُمَا (ث)',form:'مُدَّا'},{dhamir:'أَنْتُنَّ',form:'اُمْدُدْنَ'}],
  },
  {
    id: 'waada', label: 'وَعَدَ', babLabel: 'Mitsal Wawi (مِثَال): وَعَدَ - يَعِدُ', category: 'mutal',
    meaningId: 'Berjanji', rootAr: 'و ع د',
    istilahi: {
      madhiMaruf: 'وَعَدَ', mudhariMaruf: 'يَعِدُ', madhiMajhul: 'وُعِدَ', mudhariMajhul: 'يُوعَدُ',
      mashdar: 'وَعْدًا / عِدَةً', isimFail: 'وَاعِدٌ', isimMaful: 'مَوْعُودٌ',
      amr: 'عِدْ', nahyi: 'لَا تَعِدْ', isimMakan: 'مَوْعِدٌ',
    },
    madhi14: ['وَعَدَ','وَعَدَا','وَعَدُوا','وَعَدَتْ','وَعَدَتَا','وَعَدْنَ','وَعَدْتَ','وَعَدْتُمَا','وَعَدْتُمْ','وَعَدْتِ','وَعَدْتُمَا','وَعَدْتُنَّ','وَعَدْتُ','وَعَدْنَا'],
    mudhari14: ['يَعِدُ','يَعِدَانِ','يَعِدُونَ','تَعِدُ','تَعِدَانِ','يَعِدْنَ','تَعِدُ','تَعِدَانِ','تَعِدُونَ','تَعِدِينَ','تَعِدَانِ','تَعِدْنَ','أَعِدُ','نَعِدُ'],
    amr6: [{dhamir:'أَنْتَ',form:'عِدْ'},{dhamir:'أَنْتُمَا',form:'عِدَا'},{dhamir:'أَنْتُمْ',form:'عِدُوا'},{dhamir:'أَنْتِ',form:'عِدِي'},{dhamir:'أَنْتُمَا (ث)',form:'عِدَا'},{dhamir:'أَنْتُنَّ',form:'عِدْنَ'}],
  },
  {
    id: 'qala', label: 'قَالَ', babLabel: 'Ajwaf Wawi (أَجْوَف): قَالَ - يَقُولُ', category: 'mutal',
    meaningId: 'Berkata', rootAr: 'ق و ل',
    istilahi: {
      madhiMaruf: 'قَالَ', mudhariMaruf: 'يَقُولُ', madhiMajhul: 'قِيلَ', mudhariMajhul: 'يُقَالُ',
      mashdar: 'قَوْلًا', isimFail: 'قَائِلٌ', isimMaful: 'مَقُولٌ',
      amr: 'قُلْ', nahyi: 'لَا تَقُلْ', isimMakan: 'مَقَالٌ',
    },
    madhi14: ['قَالَ','قَالَا','قَالُوا','قَالَتْ','قَالَتَا','قُلْنَ','قُلْتَ','قُلْتُمَا','قُلْتُمْ','قُلْتِ','قُلْتُمَا','قُلْتُنَّ','قُلْتُ','قُلْنَا'],
    mudhari14: ['يَقُولُ','يَقُولَانِ','يَقُولُونَ','تَقُولُ','تَقُولَانِ','يَقُلْنَ','تَقُولُ','تَقُولَانِ','تَقُولُونَ','تَقُولِينَ','تَقُولَانِ','تَقُلْنَ','أَقُولُ','نَقُولُ'],
    amr6: [{dhamir:'أَنْتَ',form:'قُلْ'},{dhamir:'أَنْتُمَا',form:'قُولَا'},{dhamir:'أَنْتُمْ',form:'قُولُوا'},{dhamir:'أَنْتِ',form:'قُولِي'},{dhamir:'أَنْتُمَا (ث)',form:'قُولَا'},{dhamir:'أَنْتُنَّ',form:'قُلْنَ'}],
  },
  {
    id: 'daa', label: 'دَعَا', babLabel: 'Naqish Wawi (نَاقِص): دَعَا - يَدْعُو', category: 'mutal',
    meaningId: 'Berdoa / Menyeru', rootAr: 'د ع و',
    istilahi: {
      madhiMaruf: 'دَعَا', mudhariMaruf: 'يَدْعُو', madhiMajhul: 'دُعِيَ', mudhariMajhul: 'يُدْعَى',
      mashdar: 'دُعَاءً / دَعْوَةً', isimFail: 'دَاعٍ', isimMaful: 'مَدْعُوٌّ',
      amr: 'اُدْعُ', nahyi: 'لَا تَدْعُ', isimMakan: 'مَدْعًى',
    },
    madhi14: ['دَعَا','دَعَوَا','دَعَوْا','دَعَتْ','دَعَتَا','دَعَوْنَ','دَعَوْتَ','دَعَوْتُمَا','دَعَوْتُمْ','دَعَوْتِ','دَعَوْتُمَا','دَعَوْتُنَّ','دَعَوْتُ','دَعَوْنَا'],
    mudhari14: ['يَدْعُو','يَدْعُوَانِ','يَدْعُونَ','تَدْعُو','تَدْعُوَانِ','يَدْعُونَ','تَدْعُو','تَدْعُوَانِ','تَدْعُونَ','تَدْعِينَ','تَدْعُوَانِ','تَدْعُونَ','أَدْعُو','نَدْعُو'],
    amr6: [{dhamir:'أَنْتَ',form:'اُدْعُ'},{dhamir:'أَنْتُمَا',form:'اُدْعُوَا'},{dhamir:'أَنْتُمْ',form:'اُدْعُوا'},{dhamir:'أَنْتِ',form:'اُدْعِي'},{dhamir:'أَنْتُمَا (ث)',form:'اُدْعُوَا'},{dhamir:'أَنْتُنَّ',form:'اُدْعُونَ'}],
  },
  {
    id: 'rama', label: 'رَمَى', babLabel: 'Naqish Ya’i (نَاقِص): رَمَى - يَرْمِي', category: 'mutal',
    meaningId: 'Melempar', rootAr: 'ر م ي',
    istilahi: {
      madhiMaruf: 'رَمَى', mudhariMaruf: 'يَرْمِي', madhiMajhul: 'رُمِيَ', mudhariMajhul: 'يُرْمَى',
      mashdar: 'رَمْيًا', isimFail: 'رَامٍ', isimMaful: 'مَرْمِيٌّ',
      amr: 'اِرْمِ', nahyi: 'لَا تَرْمِ', isimMakan: 'مَرْمًى',
    },
    madhi14: ['رَمَى','رَمَيَا','رَمَوْا','رَمَتْ','رَمَتَا','رَمَيْنَ','رَمَيْتَ','رَمَيْتُمَا','رَمَيْتُمْ','رَمَيْتِ','رَمَيْتُمَا','رَمَيْتُنَّ','رَمَيْتُ','رَمَيْنَا'],
    mudhari14: ['يَرْمِي','يَرْمِيَانِ','يَرْمُونَ','تَرْمِي','تَرْمِيَانِ','يَرْمِينَ','تَرْمِي','تَرْمِيَانِ','تَرْمُونَ','تَرْمِينَ','تَرْمِيَانِ','تَرْمِينَ','أَرْمِي','نَرْمِي'],
    amr6: [{dhamir:'أَنْتَ',form:'اِرْمِ'},{dhamir:'أَنْتُمَا',form:'اِرْمِيَا'},{dhamir:'أَنْتُمْ',form:'اِرْمُوا'},{dhamir:'أَنْتِ',form:'اِرْمِي'},{dhamir:'أَنْتُمَا (ث)',form:'اِرْمِيَا'},{dhamir:'أَنْتُنَّ',form:'اِرْمِينَ'}],
  },
  {
    ...generateCustomShahih('ك', 'ر', 'م', 'afala'),
    id: 'akrama', label: 'أَكْرَمَ', meaningId: 'Memuliakan', babLabel: 'Mazid Bab IV: أَفْعَلَ - يُفْعِلُ',
  },
  {
    ...generateCustomShahih('ع', 'ل', 'م', 'faala'),
    id: 'allama', label: 'عَلَّمَ', meaningId: 'Mengajarkan', babLabel: 'Mazid Bab II: فَعَّلَ - يُفَعِّلُ',
  },
  {
    ...generateCustomShahih('ج', 'ه', 'د', 'faaala'),
    id: 'jahada', label: 'جَاهَدَ', meaningId: 'Bersungguh-sungguh / Berjihad', babLabel: 'Mazid Bab III: فَاعَلَ - يُفَاعِلُ',
  },
  {
    ...generateCustomShahih('غ', 'ف', 'ر', 'istafala'),
    id: 'istaghfara', label: 'اِسْتَغْفَرَ', meaningId: 'Memohon ampun', babLabel: 'Mazid Bab X: اِسْتَفْعَلَ - يَسْتَفْعِلُ',
  },
];
