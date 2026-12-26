import { findLocalIrab, sanitizeIrabResult } from "../src/lib/irab/localEngine.ts";

const ARABIC_REGEX = /[\u0600-\u06FF]/;
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/interactions";
const DEFAULT_MODEL = "gemini-helium";

const SYSTEM_INSTRUCTION = [
  "Anda adalah pakar Ilmu Nahwu & Sharaf klasik (rujukan Al-Ajurrumiyyah & Audah al-Masalik).",
  "Beri harakat lengkap pada kalimat Arab input, pisahkan per kata secara berurutan (id mulai 1).",
  "Aturan ketat:",
  "- sentenceType wajib 'jumlah_filiyyah' atau 'jumlah_ismiyyah'.",
  "- pos wajib 'fiil', 'isim', atau 'harf'.",
  "- irabCase wajib 'marfu', 'manshub', 'majrur', 'majzum', atau 'mabni'.",
  "- amilId wajib berupa integer id kata 'amil yang memengaruhi kata tersebut dalam kalimat yang sama, atau null jika tidak ada 'amil lafzhi (mis. mubtada', fi'il madhi, huruf awal). Jangan pernah menunjuk id diri sendiri.",
  "- root dan wazan diisi singkat untuk isim/fi'il mutasharrif jika relevan.",
  "- role, irabSign, dan explanation ditulis dalam Bahasa Indonesia yang ringkas dan akurat secara Nahwu.",
  "- Kembalikan JSON valid sesuai skema tanpa markdown.",
].join("\n");

const IRAB_JSON_SCHEMA = {
  type: "object",
  properties: {
    sentence: { type: "string" },
    sentenceType: { type: "string", enum: ["jumlah_filiyyah", "jumlah_ismiyyah"] },
    tokens: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "integer" },
          word: { type: "string" },
          wordNoHarakat: { type: "string" },
          pos: { type: "string", enum: ["fiil", "isim", "harf"] },
          root: { type: "string" },
          wazan: { type: "string" },
          role: { type: "string" },
          irabCase: {
            type: "string",
            enum: ["marfu", "manshub", "majrur", "majzum", "mabni"],
          },
          irabSign: { type: "string" },
          amilId: { type: ["integer", "null"] },
          explanation: { type: "string" },
        },
        required: [
          "id",
          "word",
          "wordNoHarakat",
          "pos",
          "role",
          "irabCase",
          "irabSign",
          "amilId",
          "explanation",
        ],
      },
    },
    source: { type: "string", enum: ["ai"] },
  },
  required: ["sentence", "sentenceType", "tokens", "source"],
};

function getEnv(key: string): string | undefined {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.[key];
}

interface InteractionResponse {
  steps?: {
    type?: string;
    content?: { type?: string; text?: string }[];
  }[];
}

function extractJsonText(data: InteractionResponse): string | null {
  const steps = data.steps;
  if (!Array.isArray(steps)) return null;
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type !== "model_output" || !Array.isArray(step.content)) continue;
    const text = step.content
      .filter((c) => c?.type === "text" && typeof c.text === "string")
      .map((c) => c.text ?? "")
      .join("")
      .trim();
    if (text) return text;
  }
  return null;
}

export async function POST(request: Request): Promise<Response> {
  let body: { sentence?: unknown };
  try {
    body = (await request.json()) as { sentence?: unknown };
  } catch {
    return Response.json(
      { error: "Body JSON tidak valid. Kirimkan { sentence: string }." },
      { status: 400 }
    );
  }

  const rawSentence = typeof body?.sentence === "string" ? body.sentence : "";
  const sentence = rawSentence.trim().replace(/\s+/g, " ");

  if (sentence.length < 3 || sentence.length > 180) {
    return Response.json(
      { error: "Panjang kalimat harus antara 3 sampai 180 karakter." },
      { status: 400 }
    );
  }

  if (!ARABIC_REGEX.test(sentence)) {
    return Response.json(
      { error: "Kalimat harus mengandung huruf Arab." },
      { status: 400 }
    );
  }

  const localHit = findLocalIrab(sentence);
  if (localHit) {
    return Response.json(localHit, { status: 200 });
  }

  const apiKey = getEnv("GEMINI_API_KEY")?.trim();
  if (!apiKey) {
    return Response.json(
      {
        error:
          "GEMINI_API_KEY belum disetel di environment server. Untuk pengujian lokal tanpa API key, gunakan salah satu dari 10 kalimat dataset lokal.",
      },
      { status: 503 }
    );
  }

  const model = getEnv("GEMINI_MODEL")?.trim() || DEFAULT_MODEL;

  try {
    const upstream = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
        "Api-Revision": "2026-05-20",
      },
      body: JSON.stringify({
        model,
        store: false,
        system_instruction: SYSTEM_INSTRUCTION,
        input: sentence,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: IRAB_JSON_SCHEMA,
        },
      }),
      signal: AbortSignal.timeout(25000),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      console.error("Gemini API error:", upstream.status, errText.slice(0, 300));
      return Response.json(
        { error: "Layanan analisis AI sedang gagal merespons. Coba beberapa saat lagi." },
        { status: 502 }
      );
    }

    const data = (await upstream.json()) as InteractionResponse;
    const rawJsonText = extractJsonText(data);
    if (!rawJsonText) {
      console.error("Gemini API returned empty model_output steps");
      return Response.json(
        { error: "Model AI tidak mengembalikan hasil analisis I'rab." },
        { status: 502 }
      );
    }

    const parsed: unknown = JSON.parse(rawJsonText);
    const sanitized = sanitizeIrabResult(parsed, sentence, "ai");
    if (!sanitized) {
      console.error("Gemini API returned invalid IrabResult schema");
      return Response.json(
        { error: "Format hasil I'rab dari AI tidak valid setelah sanitasi." },
        { status: 502 }
      );
    }

    return Response.json(sanitized, { status: 200 });
  } catch (err) {
    console.error("Analyze handler error:", err);
    return Response.json(
      { error: "Terjadi kesalahan saat menghubungi layanan AI." },
      { status: 502 }
    );
  }
}
