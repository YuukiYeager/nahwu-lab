export type LevelId = 1 | 2 | 3;

export type IrabCase = 'rafa' | 'nashab' | 'jar' | 'jazm' | 'mabni';

export type WordCategory = 'isim' | 'fiil' | 'harf';

export interface ShamelaCitation {
  bookId: number;
  bookTitleAr: string;
  bookTitleId: string;
  author: string;
  pageLabel: string;
  url: string;
  quoteAr?: string;
}

export interface ShamelaBook {
  bookId: number;
  titleAr: string;
  titleId: string;
  author: string;
  era: string;
  level: LevelId;
  category: 'matan' | 'syarah' | 'hasyiyah' | 'ensiklopedia' | 'khilaf' | 'ushul' | 'irab-quran';
  descriptionId: string;
  topics: string[];
  url: string;
}

export interface KhilafNote {
  topicId: string;
  bashrahView: string;
  kufahView: string;
  impactId: string;
  sourceTitle: string;
  sourceUrl: string;
}

export interface KhilafIssue {
  id: string;
  masalahNumber: string;
  category: 'pondasi' | 'marfuat' | 'nawasikh' | 'manshubat' | 'majrurat' | 'fiil';
  titleId: string;
  titleAr: string;
  exampleAr: string;
  exampleTranslationId: string;
  summaryId: string;
  verbatimQuoteAr?: string;
  bashrah: {
    imams: string;
    stanceId: string;
    dalilId: string;
    exampleFormAr?: string;
  };
  kufah: {
    imams: string;
    stanceId: string;
    dalilId: string;
    exampleFormAr?: string;
  };
  tarjihId: string;
  practicalImpactId: string;
  citations: {
    title: string;
    url: string;
  }[];
  quickCheck: {
    questionId: string;
    options: string[];
    correctIndex: number;
    explanationId: string;
  };
}

export interface IrabWord {
  id: string;
  arabic: string;
  gundul?: string;
  transliteration: string;
  meaningId: string;
  wordType: WordCategory;
  roleAr: string;
  roleId: string;
  irabCase: IrabCase;
  signAr: string;
  signId: string;
  amilId?: string;
  amilExplanation?: string;
  irabFullAr: string;
  explanationId: string;
  rootAr?: string;
}

export interface IrabSentence {
  id: string;
  titleId: string;
  sourceType: 'kitab' | 'quran' | 'syair' | 'hadits';
  sourceLabel: string;
  sourceUrl?: string;
  fullArabic: string;
  translationId: string;
  structureType: string;
  words: IrabWord[];
}

export interface HarakatChallenge {
  id: string;
  promptId: string;
  beforeArabic: string;
  targetStem: string;
  targetFullCorrect: string;
  afterArabic: string;
  options: {
    id: string;
    labelAr: string;
    harakatName: string;
    previewWord: string;
    isCorrect: boolean;
  }[];
  explanationId: string;
  ruleAr: string;
  citationUrl: string;
  citationTitle: string;
}

export interface SyntaxTreeNode {
  id: string;
  labelAr: string;
  labelId: string;
  arabicText: string;
  irabCase: IrabCase;
  roleSummary: string;
  children?: SyntaxTreeNode[];
}

export interface SyntaxTreeExample {
  id: string;
  titleId: string;
  sentenceAr: string;
  translationId: string;
  root: SyntaxTreeNode;
}

export interface QuizQuestion {
  id: string;
  questionId: string;
  arabicSnippet?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
  citationTitle: string;
  citationUrl: string;
}

export interface SentenceBuilderTask {
  id: string;
  instructionId: string;
  targetMeaningId: string;
  tokens: { id: string; arabic: string; roleHint: string }[];
  correctOrder: string[];
  explanationId: string;
}

export interface ModuleDeepStudy {
  moduleId: string;
  etymologyAndDefinitionId: string;
  crossBookDefinitions: {
    bookName: string;
    author: string;
    definitionAr: string;
    explanationId: string;
    url: string;
  }[];
  conditionsAndMatrix: {
    titleId: string;
    rows: {
      category: string;
      ruleAr: string;
      conditionId: string;
      exampleAr: string;
      noteId: string;
    }[];
  };
  exceptionsAndDialects: {
    titleId: string;
    detailId: string;
    exampleAr: string;
    tribeOrSource: string;
  }[];
  commonMistakes: {
    wrongAr: string;
    rightAr: string;
    whyId: string;
  }[];
  gundulReadingTipId: string;
  verbatimPassages: {
    bookTitle: string;
    pageLabel: string;
    url: string;
    arabicText: string;
    translationId: string;
  }[];
  extraSentences?: IrabSentence[];
  extraHarakat?: HarakatChallenge[];
  extraQuiz?: QuizQuestion[];
}

export interface MughniParticle {
  id: string;
  arabic: string;
  transliteration: string;
  category: 'harf-jar' | 'adawat-syarth' | 'nafi-istifham' | 'athaf-rabth' | 'multi-fungsi';
  shortSummaryId: string;
  mughniCitation: string;
  mughniUrl: string;
  types: {
    nameAr: string;
    nameId: string;
    effectOnWord: string;
    irabCase: IrabCase;
    exampleAr: string;
    sourceLabel: string;
    explanationId: string;
  }[];
  quickDistinctionTipId: string;
}

export interface NahwuModule {
  id: string;
  level: LevelId;
  order: number;
  audahChapterLabel?: string;
  titleId: string;
  titleAr: string;
  subtitleId: string;
  estimatedMinutes: number;
  xpReward: number;
  keyMatanAr: string;
  keyMatanTranslationId: string;
  keyMatanSource: ShamelaCitation;
  concepts: {
    titleId: string;
    titleAr: string;
    summaryId: string;
    bullets: {
      termAr: string;
      termId: string;
      detailId: string;
      exampleAr: string;
    }[];
  }[];
  khilafNote?: KhilafNote;
  citations: ShamelaCitation[];
  sentences: IrabSentence[];
  harakatChallenges: HarakatChallenge[];
  syntaxTree: SyntaxTreeExample;
  builderTask: SentenceBuilderTask;
  quiz: QuizQuestion[];
}

export interface LevelInfo {
  id: LevelId;
  code: string;
  nameAr: string;
  nameId: string;
  taglineId: string;
  descriptionId: string;
  mainBooks: string[];
  accentColor: 'emerald' | 'indigo' | 'amber';
}
