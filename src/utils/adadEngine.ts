export type AdadCase = 'rafa' | 'nashab' | 'jar';

export interface AdadNoun {
  id: string;
  labelId: string;
  gender: 'm' | 'f';
  singular: { rafa: string; nashab: string; jar: string };
  dual: { rafa: string; nashab: string; jar: string };
  pluralJar: string;
}

export const ADAD_NOUNS: AdadNoun[] = [
  {
    id: 'kitab', labelId: 'Buku (Mudzakkar)', gender: 'm',
    singular: { rafa: 'كِتَابٌ', nashab: 'كِتَابًا', jar: 'كِتَابٍ' },
    dual: { rafa: 'كِتَابَانِ', nashab: 'كِتَابَيْنِ', jar: 'كِتَابَيْنِ' },
    pluralJar: 'كُتُبٍ',
  },
  {
    id: 'thalib', labelId: 'Santri/Siswa (Mudzakkar)', gender: 'm',
    singular: { rafa: 'طَالِبٌ', nashab: 'طَالِبًا', jar: 'طَالِبٍ' },
    dual: { rafa: 'طَالِبَانِ', nashab: 'طَالِبَيْنِ', jar: 'طَالِبَيْنِ' },
    pluralJar: 'طُلَّابٍ',
  },
  {
    id: 'yawm', labelId: 'Hari (Mudzakkar)', gender: 'm',
    singular: { rafa: 'يَوْمٌ', nashab: 'يَوْمًا', jar: 'يَوْمٍ' },
    dual: { rafa: 'يَوْمَانِ', nashab: 'يَوْمَيْنِ', jar: 'يَوْمَيْنِ' },
    pluralJar: 'أَيَّامٍ',
  },
  {
    id: 'majallah', labelId: 'Majalah (Mu’annats)', gender: 'f',
    singular: { rafa: 'مَجَلَّةٌ', nashab: 'مَجَلَّةً', jar: 'مَجَلَّةٍ' },
    dual: { rafa: 'مَجَلَّتَانِ', nashab: 'مَجَلَّتَيْنِ', jar: 'مَجَلَّتَيْنِ' },
    pluralJar: 'مَجَلَّاتٍ',
  },
  {
    id: 'thalibah', labelId: 'Santriwati (Mu’annats)', gender: 'f',
    singular: { rafa: 'طَالِبَةٌ', nashab: 'طَالِبَةً', jar: 'طَالِبَةٍ' },
    dual: { rafa: 'طَالِبَتَانِ', nashab: 'طَالِبَتَيْنِ', jar: 'طَالِبَتَيْنِ' },
    pluralJar: 'طَالِبَاتٍ',
  },
  {
    id: 'sanah', labelId: 'Tahun (Mu’annats)', gender: 'f',
    singular: { rafa: 'سَنَةٌ', nashab: 'سَنَةً', jar: 'سَنَةٍ' },
    dual: { rafa: 'سَنَتَانِ', nashab: 'سَنَتَيْنِ', jar: 'سَنَتَيْنِ' },
    pluralJar: 'سَنَوَاتٍ',
  },
];

const ENDING = { rafa: 'ُ', nashab: 'َ', jar: 'ِ' };

const ONES_OPPOSITE_TO_M = ['', 'وَاحِد', 'اِثْنَ', 'ثَلَاثَة', 'أَرْبَعَة', 'خَمْسَة', 'سِتَّة', 'سَبْعَة', 'ثَمَانِيَة', 'تِسْعَة'];
const ONES_OPPOSITE_TO_F = ['', 'وَاحِدَة', 'اِثْنَتَ', 'ثَلَاث', 'أَرْبَع', 'خَمْس', 'سِتّ', 'سَبْع', 'ثَمَانِ', 'تِسْع'];
const TENS = ['', 'عَشَر', 'عِشْر', 'ثَلَاث', 'أَرْبَع', 'خَمْس', 'سِتّ', 'سَبْع', 'ثَمَان', 'تِسْع'];

function formatHundreds(h: number, c: AdadCase): string {
  const e = ENDING[c];
  switch (h) {
    case 1: return `مِائَة${e}`;
    case 2: return c === 'rafa' ? 'مِائَتَا' : 'مِائَتَيْ';
    case 3: return `ثَلَاثُمِائَة${e}`;
    case 4: return `أَرْبَعُمِائَة${e}`;
    case 5: return `خَمْسُمِائَة${e}`;
    case 6: return `سِتُّمِائَة${e}`;
    case 7: return `سَبْعُمِائَة${e}`;
    case 8: return `ثَمَانُمِائَة${e}`;
    case 9: return `تِسْعُمِائَة${e}`;
    default: return '';
  }
}

function formatThousands(th: number, c: AdadCase, hasRemainder: boolean): string {
  const e = ENDING[c];
  const tan = c === 'rafa' ? 'ٌ' : c === 'nashab' ? 'ًا' : 'ٍ';
  if (th === 1) return hasRemainder ? `أَلْف${e}` : `أَلْف${e}`;
  if (th === 2) {
    if (hasRemainder) return c === 'rafa' ? 'أَلْفَانِ' : 'أَلْفَيْنِ';
    return c === 'rafa' ? 'أَلْفَا' : 'أَلْفَيْ';
  }
  const stem = ONES_OPPOSITE_TO_M[th];
  return `${stem}${e} آلَاف${hasRemainder ? tan : 'ٍ'}`;
}

export interface AdadResult {
  arabicFull: string;
  categoryLabel: string;
  ruleSteps: string[];
  maDudRule: string;
}

export function generateArabicAdad(num: number, nounId: string, irabCase: AdadCase): AdadResult {
  const n = Math.max(1, Math.min(9999, Math.floor(num)));
  const noun = ADAD_NOUNS.find((x) => x.id === nounId) ?? ADAD_NOUNS[0];
  const isM = noun.gender === 'm';
  const e = ENDING[irabCase];
  const tan = irabCase === 'rafa' ? 'ٌ' : irabCase === 'nashab' ? 'ًا' : 'ٍ';

  const ruleSteps: string[] = [];

  if (n === 1) {
    const adj = isM ? `وَاحِد${tan}` : `وَاحِدَة${tan}`;
    return {
      arabicFull: `${noun.singular[irabCase]} ${adj}`,
      categoryLabel: 'Bilangan 1 (Mufrad — Na’at)',
      maDudRule: 'Tidak butuh Tamyiz; bilangan menjadi Na’at (sifat) yang selaras gender & I’rab.',
      ruleSteps: [
        `Benda «${noun.labelId}» disebut dulu sesuai kasus ${irabCase.toUpperCase()}.`,
        `Kata «${adj}» mengikuti gender (${isM ? 'Mudzakkar' : 'Mu’annats'}) dan harakatnya.`,
      ],
    };
  }

  if (n === 2) {
    const adj = isM
      ? irabCase === 'rafa' ? 'اثْنَانِ' : 'اثْنَيْنِ'
      : irabCase === 'rafa' ? 'اثْنَتَانِ' : 'اثْنَتَيْنِ';
    return {
      arabicFull: `${noun.dual[irabCase]} ${adj}`,
      categoryLabel: 'Bilangan 2 (Mutsanna — Na’at)',
      maDudRule: 'Cukup memakai bentuk Mutsanna; menambahkan اِثْنَانِ / اِثْنَتَانِ bersifat penegas (Taukid/Na’at).',
      ruleSteps: [
        `Tanda Rafa’ Mutsanna adalah Alif, dan tanda Nashab/Jar adalah Ya’.`,
        `Gender bilangan selaras dengan benda (${isM ? 'Mudzakkar' : 'Mu’annats'}).`,
      ],
    };
  }

  const th = Math.floor(n / 1000);
  const h = Math.floor((n % 1000) / 100);
  const rem = n % 100;
  const tens = Math.floor(rem / 10);
  const ones = rem % 10;

  const formatBelow100 = (val: number, standalone: boolean): { text: string; maDud: string } => {
    if (val === 0) return { text: '', maDud: noun.singular.jar };

    if (val === 1) {
      return { text: isM ? `وَاحِد${tan}` : `وَاحِدَة${tan}`, maDud: noun.singular.jar };
    }
    if (val === 2) {
      return {
        text: isM
          ? irabCase === 'rafa' ? 'اِثْنَانِ' : 'اِثْنَيْنِ'
          : irabCase === 'rafa' ? 'اِثْنَتَانِ' : 'اِثْنَتَيْنِ',
        maDud: noun.singular.jar,
      };
    }

    if (val >= 3 && val <= 9) {
      if (!isM && val === 8) {
        const form = standalone ? `ثَمَانِيَ` : irabCase === 'nashab' ? 'ثَمَانِيًا' : 'ثَمَانٍ';
        ruleSteps.push('Khusus «ثَمَانِي» untuk Mu’annats tanpa Idhafah berlaku hukum Isim Manqush (ثَمَانٍ).');
        return { text: standalone ? `ثَمَانِي${e}` : form, maDud: noun.pluralJar };
      }
      const stem = isM ? ONES_OPPOSITE_TO_M[val] : ONES_OPPOSITE_TO_F[val];
      ruleSteps.push(`Satuan ${val} berkebalikan gender dengan «${noun.labelId}» → ${isM ? 'pakai ة' : 'tanpa ة'}.`);
      return {
        text: `${stem}${standalone ? e : tan}`,
        maDud: noun.pluralJar,
      };
    }

    if (val === 10) {
      const form = isM ? `عَشَرَة${e}` : `عَشْر${e}`;
      ruleSteps.push(`Bilangan 10 tunggal berkebalikan gender dengan «${noun.labelId}» + Ma’dud Jamak Majrur.`);
      return { text: form, maDud: noun.pluralJar };
    }

    if (val === 11) {
      ruleSteps.push('11: Kedua bagian SELARAS gender dan Mabni atas Fathah kedua bagiannya (في محل ...).');
      return {
        text: isM ? 'أَحَدَ عَشَرَ' : 'إِحْدَى عَشْرَةَ',
        maDud: noun.singular.nashab,
      };
    }

    if (val === 12) {
      const first = isM
        ? irabCase === 'rafa' ? 'اِثْنَا' : 'اِثْنَيْ'
        : irabCase === 'rafa' ? 'اِثْنَتَا' : 'اِثْنَتَيْ';
      ruleSteps.push(`12: Bagian pertama Mu’rab Mutsanna (${first}), bagian kedua Mabni Fathah (selaras gender).`);
      return {
        text: `${first} ${isM ? 'عَشَرَ' : 'عَشْرَةَ'}`,
        maDud: noun.singular.nashab,
      };
    }

    if (val >= 13 && val <= 19) {
      const onesStem = isM ? ONES_OPPOSITE_TO_M[ones] : ONES_OPPOSITE_TO_F[ones] === 'ثَمَانِ' ? 'ثَمَانِيَ' : ONES_OPPOSITE_TO_F[ones];
      const tenPart = isM ? 'عَشَرَ' : 'عَشْرَةَ';
      ruleSteps.push(`13–19: Satuan (${ones}) berkebalikan gender, puluhan (عشر) SELARAS gender, dan Mabni Fathah kedua bagiannya!`);
      return {
        text: `${onesStem === 'ثَمَانِيَ' ? 'ثَمَانِيَ' : onesStem + 'َ'} ${tenPart}`,
        maDud: noun.singular.nashab,
      };
    }

    // 20–99
    const uqudSuffix = irabCase === 'rafa' ? 'ُونَ' : 'ِينَ';
    const uqud = `${TENS[tens]}${uqudSuffix}`;
    if (ones === 0) {
      ruleSteps.push(`Alfadz al-‘Uqud (${val}) tidak berubah gender; di-i’rab seperti Jamak Mudzakkar (${irabCase === 'rafa' ? 'و' : 'ي'}).`);
      return { text: uqud, maDud: noun.singular.nashab };
    }
    let onesPart = '';
    if (ones === 1) onesPart = isM ? `وَاحِد${tan}` : `وَاحِدَة${tan}`;
    else if (ones === 2) onesPart = isM ? (irabCase === 'rafa' ? 'اِثْنَانِ' : 'اِثْنَيْنِ') : (irabCase === 'rafa' ? 'اِثْنَتَانِ' : 'اِثْنَتَيْنِ');
    else if (!isM && ones === 8) onesPart = irabCase === 'nashab' ? 'ثَمَانِيًا' : 'ثَمَانٍ';
    else onesPart = `${isM ? ONES_OPPOSITE_TO_M[ones] : ONES_OPPOSITE_TO_F[ones]}${tan}`;

    ruleSteps.push(`Satuan (${ones}) ${ones <= 2 ? 'selaras' : 'berkebalikan'} gender, lalu di-‘athafkan ke ‘Uqud (${tens * 10}).`);
    return {
      text: `${onesPart} وَ${uqud}`,
      maDud: noun.singular.nashab,
    };
  };

  const parts: string[] = [];
  if (th > 0) {
    parts.push(formatThousands(th, irabCase, h > 0 || rem > 0));
    ruleSteps.push(`Ribuan (${th * 1000}): ${th === 1 ? 'أَلْف' : th === 2 ? 'Mutsanna أَلْفَا/أَلْفَيْ' : 'pola 3–9 + آلَاف'}.`);
  }
  if (h > 0) {
    parts.push(formatHundreds(h, irabCase));
    ruleSteps.push(`Ratusan (${h * 100}): bentuk tetap tanpa dipengaruhi gender Ma’dud.`);
  }

  let maDudFinal = noun.singular.jar;
  if (rem > 0) {
    const sub = formatBelow100(rem, th === 0 && h === 0);
    parts.push(sub.text);
    maDudFinal = sub.maDud;
  } else {
    ruleSteps.push('Karena berujung 100/1000 tanpa sisa, Ma’dud/Tamyiz WAJIB Mufrad Majrur!');
  }

  // Handle 200 without remainder stripping nun -> already handled as مِائَتَا / مِائَتَيْ
  const categoryLabel =
    n <= 10 ? 'Bilangan 3–10 (Mukhalafah + Jamak Majrur)' :
    n <= 19 ? 'Bilangan Murakkab 11–19 (Mufrad Manshub)' :
    n <= 99 ? '‘Uqud / Ma’thuf 20–99 (Mufrad Manshub)' :
    n < 1000 ? 'Ratusan 100–999' : 'Ribuan 1000–9999';

  const maDudRule =
    rem >= 3 && rem <= 10
      ? `Tamyiz mengikuti bilangan terakhir (${rem}): Jamak Majrur (${maDudFinal}).`
      : rem >= 11 && rem <= 99
        ? `Tamyiz mengikuti bilangan terakhir (${rem}): Mufrad Manshub (${maDudFinal}).`
        : `Tamyiz mengikuti 100/1000: Mufrad Majrur (${maDudFinal}).`;

  return {
    arabicFull: `${parts.join(' وَ')} ${maDudFinal}`,
    categoryLabel,
    ruleSteps,
    maDudRule,
  };
}
