export type PosTag = "fiil" | "isim" | "harf";

export type IrabCase = "marfu" | "manshub" | "majrur" | "majzum" | "mabni";

export type SentenceType = "jumlah_filiyyah" | "jumlah_ismiyyah";

export interface TokenAnalysis {
  id: number;
  word: string;
  wordNoHarakat: string;
  pos: PosTag;
  root?: string;
  wazan?: string;
  role: string;
  irabCase: IrabCase;
  irabSign: string;
  amilId: number | null;
  explanation: string;
}

export interface IrabResult {
  sentence: string;
  sentenceType: SentenceType;
  tokens: TokenAnalysis[];
  source: "local" | "ai";
}
