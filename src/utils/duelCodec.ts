import { ALL_MODULES } from '../data/curriculum';
import { KHILAF_ISSUES } from '../data/khilafIssues';

export type DuelTopic = 'mix' | 'l1' | 'l2' | 'l3' | 'khilaf';

export interface DuelPayload {
  v: 1;
  challenger: string;
  topic: DuelTopic;
  seed: number;
  challengerScore: number;
  total: number;
}

export interface DuelQuestion {
  id: string;
  badge: string;
  promptId: string;
  arabicSnippet?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function encodeDuelPayload(payload: DuelPayload): string {
  const json = JSON.stringify(payload);
  return bytesToBase64Url(new TextEncoder().encode(json));
}

export function decodeDuelPayload(encoded: string): DuelPayload | null {
  try {
    const json = new TextDecoder().decode(base64UrlToBytes(encoded));
    const parsed = JSON.parse(json) as Partial<DuelPayload>;
    if (
      parsed.v !== 1 ||
      typeof parsed.challenger !== 'string' ||
      typeof parsed.seed !== 'number' ||
      typeof parsed.challengerScore !== 'number' ||
      typeof parsed.total !== 'number'
    ) {
      return null;
    }
    const topic: DuelTopic =
      parsed.topic === 'l1' ||
      parsed.topic === 'l2' ||
      parsed.topic === 'l3' ||
      parsed.topic === 'khilaf'
        ? parsed.topic
        : 'mix';
    return {
      v: 1,
      challenger: parsed.challenger.slice(0, 24),
      topic,
      seed: parsed.seed,
      challengerScore: parsed.challengerScore,
      total: parsed.total,
    };
  } catch {
    return null;
  }
}

function seededRand(seed: number): () => number {
  let s = (seed >>> 0) || 123456;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function generateDuelQuestions(topic: DuelTopic, seed: number, count = 5): DuelQuestion[] {
  const pool: DuelQuestion[] = [];

  if (topic === 'khilaf' || topic === 'mix') {
    for (const kh of KHILAF_ISSUES) {
      pool.push({
        id: `duel-kh-${kh.id}`,
        badge: `Khilaf • ${kh.masalahNumber}`,
        promptId: kh.quickCheck.questionId,
        arabicSnippet: kh.exampleAr,
        options: kh.quickCheck.options,
        correctIndex: kh.quickCheck.correctIndex,
        explanationId: kh.quickCheck.explanationId,
      });
    }
  }

  if (topic !== 'khilaf') {
    const mods =
      topic === 'mix'
        ? ALL_MODULES
        : ALL_MODULES.filter((m) =>
            topic === 'l1' ? m.level === 1 : topic === 'l2' ? m.level === 2 : m.level === 3
          );
    for (const m of mods) {
      for (const q of m.quiz) {
        pool.push({
          id: `duel-m-${m.id}-${q.id}`,
          badge: `L${m.level} • ${m.titleId}`,
          promptId: q.questionId,
          arabicSnippet: q.arabicSnippet,
          options: q.options,
          correctIndex: q.correctIndex,
          explanationId: q.explanationId,
        });
      }
    }
  }

  const rng = seededRand(seed);
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}
